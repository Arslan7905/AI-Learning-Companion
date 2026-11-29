from datetime import UTC, datetime, timedelta
from hashlib import sha256
from secrets import token_urlsafe
from uuid import UUID, uuid4

from cryptography.fernet import InvalidToken
from sqlalchemy import delete, select
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession

from companion_api.modules.accounts.identity import IdentityProvider, unauthorized
from companion_api.modules.accounts.models import User, WebSession, Workspace
from companion_api.modules.accounts.schemas import CodeExchange

WEB_SESSION_SECONDS = 28800


def session_digest(handle: str) -> str:
    if len(handle) != 43 or not handle.isascii():
        raise unauthorized()
    return sha256(handle.encode()).hexdigest()


async def account_for(db: AsyncSession, issuer: str, subject: str) -> User:
    new_id = uuid4()
    result = await db.execute(
        insert(User)
        .values(id=new_id, issuer=issuer, subject=subject)
        .on_conflict_do_nothing(constraint="uq_users_identity")
        .returning(User.id)
    )
    created = result.scalar_one_or_none() is not None
    account = (
        await db.execute(select(User).where(User.issuer == issuer, User.subject == subject))
    ).scalar_one()
    if created:
        workspace = Workspace(id=uuid4(), owner_id=account.id, name="Personal")
        db.add(workspace)
        await db.flush()
        account.active_workspace_id = workspace.id
    return account


async def create_web_session(
    db: AsyncSession, provider: IdentityProvider, exchange: CodeExchange, previous: str | None
) -> str:
    tokens, sub, exp = await provider.exchange(exchange.code, exchange.verifier, exchange.nonce)
    account = await account_for(db, provider.issuer, sub)
    handle = token_urlsafe(32)
    now = datetime.now(UTC)
    if previous and len(previous) == 43 and previous.isascii():
        await db.execute(delete(WebSession).where(WebSession.digest == session_digest(previous)))
    await db.execute(delete(WebSession).where(WebSession.expires_at <= now))
    db.add(
        WebSession(
            digest=session_digest(handle),
            user_id=account.id,
            access_ciphertext=provider.cipher.encrypt(tokens.access.encode()).decode(),
            refresh_ciphertext=provider.cipher.encrypt(tokens.refresh.encode()).decode(),
            access_expires_at=datetime.fromtimestamp(exp, UTC),
            expires_at=now + timedelta(seconds=WEB_SESSION_SECONDS),
        )
    )
    return handle


async def web_account(db: AsyncSession, provider: IdentityProvider, handle: str) -> User:
    record = await db.get(WebSession, session_digest(handle), with_for_update=True)
    now = datetime.now(UTC)
    if record is None or record.expires_at <= now:
        raise unauthorized()
    account = await db.get(User, record.user_id)
    if account is None:
        raise unauthorized()
    try:
        if record.access_expires_at <= now + timedelta(seconds=5):
            refresh = provider.cipher.decrypt(record.refresh_ciphertext.encode()).decode()
            tokens = await provider.refresh(refresh)
            access = tokens.access
            record.access_ciphertext = provider.cipher.encrypt(access.encode()).decode()
            record.refresh_ciphertext = provider.cipher.encrypt(tokens.refresh.encode()).decode()
        else:
            access = provider.cipher.decrypt(record.access_ciphertext.encode()).decode()
    except InvalidToken:
        raise unauthorized() from None
    subject, exp = await provider.principal(access, provider.web_id)
    if account.issuer != provider.issuer or account.subject != subject:
        raise unauthorized()
    record.access_expires_at = datetime.fromtimestamp(exp, UTC)
    return account


async def end_web_session(db: AsyncSession, provider: IdentityProvider, handle: str) -> bool:
    record = await db.get(WebSession, session_digest(handle), with_for_update=True)
    if record is None:
        return True
    await db.delete(record)
    try:
        refresh = provider.cipher.decrypt(record.refresh_ciphertext.encode()).decode()
    except InvalidToken:
        return False
    return await provider.logout(refresh)


async def owned_workspace(db: AsyncSession, owner: UUID, workspace: UUID) -> Workspace | None:
    return await db.scalar(
        select(Workspace).where(Workspace.id == workspace, Workspace.owner_id == owner)
    )
