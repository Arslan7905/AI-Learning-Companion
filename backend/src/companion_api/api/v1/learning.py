from datetime import UTC, datetime
from typing import Annotated, Literal
from uuid import UUID

from fastapi import APIRouter, Header, Query, Response
from sqlalchemy import select

from companion_api.api.v1.accounts import CurrentUser, Db, require_workspace
from companion_api.core.problems import ApiProblem
from companion_api.modules.accounts.models import User
from companion_api.modules.learning.models import Course, Lecture
from companion_api.modules.learning.schemas import (
    CourseEdit,
    CourseInput,
    CourseList,
    CourseView,
    LectureInput,
    LectureList,
    LectureView,
)
from companion_api.modules.learning.service import (
    check_confirmation,
    check_revision,
    course_views,
    create_item,
    lecture_views,
    lectures_of,
    mark_deleted,
    page,
    require_course,
    require_lecture,
    update_entry,
)

router = APIRouter(prefix="/workspaces/{workspace_id}/courses", tags=["courses and lectures"])
Key = Annotated[UUID, Header(alias="Idempotency-Key")]
Revision = Annotated[str | None, Header(alias="If-Match")]
Confirmation = Annotated[str | None, Header(alias="X-Confirm-Delete")]
Limit = Annotated[int, Query(ge=1, le=100)]
Cursor = Annotated[str | None, Query(min_length=22, max_length=22)]
Search = Annotated[str, Query(max_length=120)]


@router.get("")
async def courses(
    workspace_id: UUID,
    account: CurrentUser,
    db: Db,
    q: Search = "",
    archived: bool = False,
    sort: Literal["title", "recent"] = "title",
    limit: Limit = 25,
    cursor: Cursor = None,
) -> CourseList:
    await require_workspace(db, account, workspace_id)
    query = select(Course).where(Course.workspace_id == workspace_id, Course.deleted_at.is_(None))
    query = query.where(
        Course.archived_at.is_not(None) if archived else Course.archived_at.is_(None)
    )
    if q.strip():
        query = query.where(Course.title.icontains(q.strip(), autoescape=True))
    sort_field = Course.title if sort == "title" else Course.updated_at
    rows, next_cursor = await page(
        db, query, Course, sort_field, cursor, limit, descending=sort == "recent"
    )
    return CourseList(items=await course_views(db, rows), next_cursor=next_cursor)


@router.post("", status_code=201)
async def add_course(
    workspace_id: UUID,
    body: CourseInput,
    account: CurrentUser,
    db: Db,
    key: Key,
) -> CourseView:
    async with db.begin():
        await require_workspace(db, account, workspace_id)
        active = await db.scalar(
            select(User.active_workspace_id).where(User.id == account.id).with_for_update()
        )
        if active != workspace_id:
            raise ApiProblem(
                409, "workspace_changed", "Select this workspace before creating a course"
            )
        course, _ = await create_item(
            db,
            Course,
            select(Course).where(Course.workspace_id == workspace_id),
            body,
            key,
            "uq_courses_creation",
            workspace_id=workspace_id,
        )
        result = (await course_views(db, [course]))[0]
    return result


@router.get("/{course_id}")
async def course_detail(
    workspace_id: UUID,
    course_id: UUID,
    account: CurrentUser,
    db: Db,
    response: Response,
) -> CourseView:
    course = await require_course(db, account.id, workspace_id, course_id)
    response.headers["ETag"] = f'"{course.revision}"'
    return (await course_views(db, [course]))[0]


@router.patch("/{course_id}")
async def edit_course(
    workspace_id: UUID,
    course_id: UUID,
    body: CourseEdit,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
) -> CourseView:
    async with db.begin():
        course = await require_course(db, account.id, workspace_id, course_id, lock=True)
        check_revision(revision, course.revision)
        values = body.model_dump(exclude={"archived"})
        if body.archived is not None:
            values["archived_at"] = (
                (course.archived_at or datetime.now(UTC)) if body.archived else None
            )
        await update_entry(db, course, values)
        result = (await course_views(db, [course]))[0]
    return result


@router.delete("/{course_id}", status_code=204)
async def delete_course(
    workspace_id: UUID,
    course_id: UUID,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
    confirmed: Confirmation = None,
) -> Response:
    async with db.begin():
        course = await require_course(db, account.id, workspace_id, course_id, lock=True)
        check_revision(revision, course.revision)
        check_confirmation(confirmed)
        mark_deleted(course)
    return Response(status_code=204)


@router.get("/{course_id}/lectures")
async def lectures(
    workspace_id: UUID,
    course_id: UUID,
    account: CurrentUser,
    db: Db,
    q: Search = "",
    limit: Limit = 25,
    cursor: Cursor = None,
) -> LectureList:
    course = await require_course(db, account.id, workspace_id, course_id)
    query = lectures_of(course)
    if q.strip():
        query = query.where(Lecture.title.icontains(q.strip(), autoescape=True))
    rows, next_cursor = await page(db, query, Lecture, Lecture.display_number, cursor, limit)
    return LectureList(
        items=await lecture_views(db, course, rows, account.output_language),
        next_cursor=next_cursor,
    )


@router.post("/{course_id}/lectures", status_code=201)
async def add_lecture(
    workspace_id: UUID,
    course_id: UUID,
    body: LectureInput,
    account: CurrentUser,
    db: Db,
    key: Key,
) -> LectureView:
    async with db.begin():
        course = await require_course(db, account.id, workspace_id, course_id, lock=True)
        lecture, created = await create_item(
            db,
            Lecture,
            select(Lecture).where(Lecture.course_id == course.id),
            body,
            key,
            "uq_lectures_creation",
            workspace_id=workspace_id,
            course_id=course.id,
        )
        if created:
            course.revision += 1
        result = (await lecture_views(db, course, [lecture], account.output_language))[0]
    return result


@router.get("/{course_id}/lectures/{lecture_id}")
async def lecture_detail(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    account: CurrentUser,
    db: Db,
    response: Response,
) -> LectureView:
    course = await require_course(db, account.id, workspace_id, course_id)
    lecture = await require_lecture(db, course, lecture_id)
    response.headers["ETag"] = f'"{lecture.revision}"'
    return (await lecture_views(db, course, [lecture], account.output_language))[0]


@router.patch("/{course_id}/lectures/{lecture_id}")
async def edit_lecture(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    body: LectureInput,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
) -> LectureView:
    async with db.begin():
        course = await require_course(db, account.id, workspace_id, course_id, lock=True)
        lecture = await require_lecture(db, course, lecture_id)
        check_revision(revision, lecture.revision)
        await update_entry(db, lecture, body.model_dump())
        result = (await lecture_views(db, course, [lecture], account.output_language))[0]
    return result


@router.delete("/{course_id}/lectures/{lecture_id}", status_code=204)
async def delete_lecture(
    workspace_id: UUID,
    course_id: UUID,
    lecture_id: UUID,
    account: CurrentUser,
    db: Db,
    revision: Revision = None,
    confirmed: Confirmation = None,
) -> Response:
    async with db.begin():
        course = await require_course(db, account.id, workspace_id, course_id, lock=True)
        lecture = await require_lecture(db, course, lecture_id)
        check_revision(revision, lecture.revision)
        check_confirmation(confirmed)
        mark_deleted(lecture)
        course.revision += 1
    return Response(status_code=204)
