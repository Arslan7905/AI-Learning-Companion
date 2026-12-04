from base64 import urlsafe_b64encode
from datetime import UTC, datetime
from hashlib import sha256
from uuid import UUID

from fastapi import APIRouter, Response
from sqlalchemy import Select, select
from sqlalchemy.dialects.postgresql import insert

from companion_api.api.v1.accounts import CurrentUser, Db, decode_cursor
from companion_api.api.v1.learning import Confirmation, Cursor, Limit, Revision
from companion_api.core.problems import ApiProblem
from companion_api.modules.learning.service import (
    check_confirmation,
    check_revision,
    require_course,
    require_lecture,
)
from companion_api.modules.recordings import (
    Recording,
    RecordingInput,
    RecordingList,
    RecordingView,
    Rename,
)

router = APIRouter(
    prefix="/workspaces/{workspace_id}/courses/{course_id}/lectures/{lecture_id}/recordings",
    tags=["recording metadata"],
)


async def scoped(
    db: Db,
    owner: UUID,
    workspace: UUID,
    course_id: UUID,
    lecture_id: UUID,
    *,
    write: bool = False,
) -> Select[Recording]:
    course = await require_course(db, owner, workspace, course_id, lock=write)
    await require_lecture(db, course, lecture_id)
    return select(Recording).where(
        Recording.owner_id == owner,
        Recording.workspace_id == workspace,
        Recording.course_id == course_id,
        Recording.lecture_id == lecture_id,
        Recording.deleted_at.is_(None),
    )


def missing() -> ApiProblem:
    return ApiProblem(404, "recording_not_found", "Recording could not be found")


@router.get("")
async def recordings(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    account: CurrentUser,
    db: Db,
    limit: Limit = 25,
    cursor: Cursor = None,
) -> RecordingList:
    query = await scoped(db, account.id, workspace_id, course_id, lecture_id)
    if cursor:
        query = query.where(Recording.id > decode_cursor(cursor))
    rows = list((await db.scalars(query.order_by(Recording.id).limit(limit + 1))).all())
    tail = (
        urlsafe_b64encode(rows[limit - 1].id.bytes).decode().rstrip("=")
        if len(rows) > limit
        else None
    )
    return RecordingList(
        items=[RecordingView.model_validate(row) for row in rows[:limit]], next_cursor=tail
    )


@router.post("", status_code=201)
async def save(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    data: RecordingInput,
    account: CurrentUser,
    db: Db,
) -> RecordingView:
    digest = sha256(data.model_dump_json().encode()).hexdigest()
    async with db.begin():
        query = await scoped(db, account.id, workspace_id, course_id, lecture_id, write=True)
        await db.execute(
            insert(Recording)
            .values(
                **data.model_dump(),
                fingerprint=digest,
                owner_id=account.id,
                workspace_id=workspace_id,
                course_id=course_id,
                lecture_id=lecture_id,
            )
            .on_conflict_do_nothing(index_elements=[Recording.id])
        )
        row = await db.scalar(query.where(Recording.id == data.id))
        if row is None or row.fingerprint != digest:
            raise ApiProblem(
                409, "recording_conflict", "This recording identifier cannot be reused"
            )
        return RecordingView.model_validate(row)


@router.get("/{recording_id}")
async def detail(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    recording_id: UUID,
    account: CurrentUser,
    db: Db,
    response: Response,
) -> RecordingView:
    query = await scoped(db, account.id, workspace_id, course_id, lecture_id)
    row = await db.scalar(query.where(Recording.id == recording_id))
    if row is None:
        raise missing()
    response.headers["ETag"] = f'"{row.revision}"'
    return RecordingView.model_validate(row)


@router.patch("/{recording_id}")
async def rename(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    recording_id: UUID,
    data: Rename,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
) -> RecordingView:
    async with db.begin():
        query = await scoped(db, account.id, workspace_id, course_id, lecture_id, write=True)
        row = await db.scalar(query.where(Recording.id == recording_id))
        if row is None:
            raise missing()
        check_revision(revision, row.revision)
        row.title = data.title
        row.revision += 1
        await db.flush()
        await db.refresh(row)
        return RecordingView.model_validate(row)


@router.delete("/{recording_id}", status_code=204)
async def discard(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    recording_id: UUID,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
    confirmed: Confirmation = None,
) -> Response:
    async with db.begin():
        query = await scoped(db, account.id, workspace_id, course_id, lecture_id, write=True)
        row = await db.scalar(query.where(Recording.id == recording_id))
        if row is None:
            raise missing()
        check_revision(revision, row.revision)
        check_confirmation(confirmed)
        row.deleted_at = datetime.now(UTC)
        row.revision += 1
    return Response(status_code=204)
