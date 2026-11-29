from base64 import urlsafe_b64decode, urlsafe_b64encode
from binascii import Error as Base64Error
from collections.abc import AsyncIterator
from hashlib import sha256
from typing import Annotated, cast
from uuid import UUID

from fastapi import APIRouter, Depends, Header, Query, Request
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession

from companion_api.core.problems import ApiProblem
from companion_api.db.session import Database
from companion_api.modules.accounts.identity import (
    IdentityProvider,
    provider_unavailable,
    unauthorized,
)
from companion_api.modules.accounts.models import User, Workspace
from companion_api.modules.accounts.schemas import (
    CodeExchange,
    Preferences,
    Profile,
    SessionCreated,
    SessionEnded,
    WorkspaceInput,
    WorkspaceList,
    WorkspaceView,
)
from companion_api.modules.accounts.service import (
    WEB_SESSION_SECONDS,
    account_for,
    create_web_session,
    end_web_session,
    owned_workspace,
    web_account,
)

router = APIRouter(tags=["local accounts"])
bearer = HTTPBearer(auto_error=False)


def identity(request: Request) -> IdentityProvider:
    provider = cast(IdentityProvider | None, request.app.state.identity)
    if provider is None:
        raise provider_unavailable()
    return provider


async def database_session(request: Request) -> AsyncIterator[AsyncSession]:
    database = cast(Database, request.app.state.database)
    if database.sessions is None:
        raise ApiProblem(503, "database_unavailable", "Account storage is temporarily unavailable")
    async with database.session() as session:
        yield session


Db = Annotated[AsyncSession, Depends(database_session)]
Provider = Annotated[IdentityProvider, Depends(identity)]
Gateway = Annotated[str | None, Header(alias="X-Web-Gateway")]
Handle = Annotated[str | None, Header(alias="X-Web-Session")]


async def current_user(
    provider: Provider,
    db: Db,
    auth: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer)],
    gateway: Gateway = None,
    handle: Handle = None,
) -> User:
    if handle is not None:
        provider.require_web_gateway(gateway)
        async with db.begin():
            return await web_account(db, provider, handle)
    if auth is None:
        raise unauthorized()
    subject, _ = await provider.principal(auth.credentials, provider.android_id)
    async with db.begin():
        existing = await db.scalar(
            select(User).where(User.issuer == provider.issuer, User.subject == subject)
        )
        return existing if existing is not None else await account_for(db, provider.issuer, subject)


CurrentUser = Annotated[User, Depends(current_user)]


@router.post("/auth/web/session", status_code=201)
async def start_web_session(
    body: CodeExchange, provider: Provider, db: Db, gateway: Gateway = None, handle: Handle = None
) -> SessionCreated:
    provider.require_web_gateway(gateway)
    async with db.begin():
        handle = await create_web_session(db, provider, body, handle)
    return SessionCreated(session=handle, max_age=WEB_SESSION_SECONDS)


@router.delete("/auth/web/session")
async def logout_web_session(
    provider: Provider, db: Db, gateway: Gateway = None, handle: Handle = None
) -> SessionEnded:
    provider.require_web_gateway(gateway)
    if handle is None:
        raise unauthorized()
    async with db.begin():
        ended = await end_web_session(db, provider, handle)
    return SessionEnded(provider_signed_out=ended)


@router.get("/me", response_model=Profile)
async def profile(account: CurrentUser) -> User:
    return account


@router.patch("/me", response_model=Profile)
async def edit_profile(body: Preferences, account: CurrentUser, db: Db) -> User:
    async with db.begin():
        account.locale = body.locale
        account.output_language = body.output_language
        account.timezone = body.timezone
    return account


def decode_cursor(cursor: str) -> UUID:
    try:
        raw = urlsafe_b64decode(cursor + "==")
        if urlsafe_b64encode(raw).decode().rstrip("=") != cursor:
            raise ValueError
        return UUID(bytes=raw)
    except (Base64Error, ValueError):
        raise ApiProblem(422, "invalid_cursor", "Workspace page is invalid") from None


@router.get("/workspaces")
async def list_workspaces(
    account: CurrentUser,
    db: Db,
    limit: Annotated[int, Query(ge=1, le=100)] = 25,
    cursor: Annotated[str | None, Query(min_length=22, max_length=22)] = None,
) -> WorkspaceList:
    query = select(Workspace).where(Workspace.owner_id == account.id)
    if cursor is not None:
        query = query.where(Workspace.id > decode_cursor(cursor))
    rows = (await db.scalars(query.order_by(Workspace.id).limit(limit + 1))).all()
    next_cursor = (
        urlsafe_b64encode(rows[limit - 1].id.bytes).decode().rstrip("=")
        if len(rows) > limit
        else None
    )
    return WorkspaceList(
        items=[WorkspaceView.model_validate(row) for row in rows[:limit]],
        next_cursor=next_cursor,
    )


@router.post("/workspaces", response_model=WorkspaceView, status_code=201)
async def create_workspace(
    body: WorkspaceInput,
    account: CurrentUser,
    db: Db,
    creation_key: Annotated[UUID, Header(alias="Idempotency-Key")],
) -> Workspace:
    name_hash = sha256(body.name.encode()).hexdigest()
    async with db.begin():
        await db.execute(
            insert(Workspace)
            .values(
                owner_id=account.id,
                name=body.name,
                creation_key=creation_key,
                creation_name_hash=name_hash,
            )
            .on_conflict_do_nothing(constraint="uq_workspaces_creation_key")
        )
        workspace = (
            await db.execute(
                select(Workspace).where(
                    Workspace.owner_id == account.id, Workspace.creation_key == creation_key
                )
            )
        ).scalar_one()
        if workspace.creation_name_hash != name_hash:
            raise ApiProblem(409, "idempotency_conflict", "This request was already used")
    return workspace


async def require_workspace(db: Db, account: CurrentUser, workspace_id: UUID) -> Workspace:
    workspace = await owned_workspace(db, account.id, workspace_id)
    if workspace is None:
        raise ApiProblem(404, "workspace_not_found", "Workspace could not be found")
    return workspace


@router.get("/workspaces/{workspace_id}", response_model=WorkspaceView)
async def get_workspace(workspace_id: UUID, account: CurrentUser, db: Db) -> Workspace:
    return await require_workspace(db, account, workspace_id)


@router.patch("/workspaces/{workspace_id}", response_model=WorkspaceView)
async def edit_workspace(
    workspace_id: UUID, body: WorkspaceInput, account: CurrentUser, db: Db
) -> Workspace:
    async with db.begin():
        workspace = await require_workspace(db, account, workspace_id)
        workspace.name = body.name
        await db.flush()
        await db.refresh(workspace)
    return workspace


@router.put("/workspaces/{workspace_id}/active", response_model=Profile)
async def select_workspace(workspace_id: UUID, account: CurrentUser, db: Db) -> User:
    async with db.begin():
        await require_workspace(db, account, workspace_id)
        account.active_workspace_id = workspace_id
    return account
