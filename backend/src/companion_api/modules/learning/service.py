from base64 import urlsafe_b64encode
from datetime import UTC, datetime
from hashlib import sha256
from typing import Any, TypeVar
from uuid import UUID

from sqlalchemy import Select, func, select, tuple_
from sqlalchemy.dialects.postgresql import insert
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import InstrumentedAttribute

from companion_api.api.v1.accounts import decode_cursor
from companion_api.core.problems import ApiProblem
from companion_api.modules.accounts.models import Workspace
from companion_api.modules.learning.models import Course, Lecture
from companion_api.modules.learning.schemas import CourseView, EntryInput, LectureView

Item = TypeVar("Item", Course, Lecture)


def missing(kind: str) -> ApiProblem:
    return ApiProblem(404, f"{kind}_not_found", f"{kind.title()} could not be found")


async def require_course(
    db: AsyncSession, owner: UUID, workspace: UUID, course_id: UUID, *, lock: bool = False
) -> Course:
    query = (
        select(Course)
        .join(Workspace, Course.workspace_id == Workspace.id)
        .where(
            Course.id == course_id,
            Course.workspace_id == workspace,
            Course.deleted_at.is_(None),
            Workspace.owner_id == owner,
        )
    )
    course = await db.scalar(query.with_for_update(of=Course) if lock else query)
    if course is None:
        raise missing("course")
    return course


def lectures_of(course: Course) -> Select[Lecture]:
    return select(Lecture).where(
        Lecture.course_id == course.id,
        Lecture.workspace_id == course.workspace_id,
        Lecture.deleted_at.is_(None),
    )


async def require_lecture(db: AsyncSession, course: Course, lecture_id: UUID) -> Lecture:
    lecture = await db.scalar(lectures_of(course).where(Lecture.id == lecture_id))
    if lecture is None:
        raise missing("lecture")
    return lecture


def check_revision(value: str | None, current: int) -> None:
    if value is None:
        raise ApiProblem(428, "revision_required", "A current revision is required")
    if value != f'"{current}"':
        raise ApiProblem(412, "stale_revision", "This item changed. Reload it before saving")


def check_confirmation(value: str | None) -> None:
    if value != "yes":
        raise ApiProblem(400, "confirmation_required", "Confirm before deleting this item")


async def page(
    db: AsyncSession,
    query: Select[Item],
    model: type[Item],
    sort: InstrumentedAttribute[Any],
    cursor: str | None,
    limit: int,
    *,
    descending: bool = False,
) -> tuple[list[Item], str | None]:
    if cursor:
        anchor = await db.scalar(query.where(model.id == decode_cursor(cursor)))
        if anchor is None:
            raise ApiProblem(422, "invalid_cursor", "This page changed. Return to the first page")
        key = tuple_(sort, model.id)
        anchor_key = (getattr(anchor, sort.key), anchor.id)
        query = query.where(key < anchor_key if descending else key > anchor_key)
    order = (sort.desc(), model.id.desc()) if descending else (sort.asc(), model.id.asc())
    rows = list((await db.scalars(query.order_by(*order).limit(limit + 1))).all())
    if len(rows) <= limit:
        return rows, None
    return rows[:limit], urlsafe_b64encode(rows[limit - 1].id.bytes).decode().rstrip("=")


async def create_item(
    db: AsyncSession,
    model: type[Item],
    query: Select[Item],
    data: EntryInput,
    key: UUID,
    constraint: str,
    **ancestry: UUID,
) -> tuple[Item, bool]:
    fingerprint = sha256(data.model_dump_json().encode()).hexdigest()
    created = await db.scalar(
        insert(model)
        .values(**data.model_dump(), **ancestry, creation_key=key, creation_hash=fingerprint)
        .on_conflict_do_nothing(constraint=constraint)
        .returning(model.id)
    )
    row = (await db.scalars(query.where(model.creation_key == key))).one()
    if row.deleted_at is not None or row.creation_hash != fingerprint:
        raise ApiProblem(409, "idempotency_conflict", "This request was already used")
    return row, created is not None


async def course_views(db: AsyncSession, courses: list[Course]) -> list[CourseView]:
    if not courses:
        return []
    counts = dict(
        (
            await db.execute(
                select(Lecture.course_id, func.count())
                .where(
                    Lecture.course_id.in_([course.id for course in courses]),
                    Lecture.deleted_at.is_(None),
                )
                .group_by(Lecture.course_id)
            )
        )
        .tuples()
        .all()
    )
    return [
        CourseView.model_validate(
            {
                **attributes(course, CourseView),
                "lecture_count": 0 if course.deleted_at else counts.get(course.id, 0),
            }
        )
        for course in courses
    ]


def attributes(
    model: Course | Lecture, schema: type[CourseView] | type[LectureView]
) -> dict[str, Any]:
    return {key: getattr(model, key) for key in schema.model_fields if hasattr(model, key)}


async def lecture_views(
    db: AsyncSession,
    course: Course,
    lectures: list[Lecture],
    default_output: str,
) -> list[LectureView]:
    if not lectures:
        return []
    duplicates = set(
        (
            await db.scalars(
                select(Lecture.display_number)
                .where(
                    Lecture.course_id == course.id,
                    Lecture.deleted_at.is_(None),
                    Lecture.display_number.in_({lecture.display_number for lecture in lectures}),
                )
                .group_by(Lecture.display_number)
                .having(func.count() > 1)
            )
        ).all()
    )
    return [
        LectureView.model_validate(
            {
                **attributes(lecture, LectureView),
                "duplicate_number": lecture.display_number in duplicates,
                "effective_language_tags": lecture.language_tags or course.language_tags,
                "effective_output_language": lecture.output_language
                or course.output_language
                or default_output,
            }
        )
        for lecture in lectures
    ]


async def update_entry(db: AsyncSession, entry: Course | Lecture, values: dict[str, Any]) -> None:
    for field, value in values.items():
        setattr(entry, field, value)
    entry.revision += 1
    await db.flush()
    await db.refresh(entry)


def mark_deleted(entry: Course | Lecture) -> None:
    entry.deleted_at = datetime.now(UTC)
    entry.revision += 1
