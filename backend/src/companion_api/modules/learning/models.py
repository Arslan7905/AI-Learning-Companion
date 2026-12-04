from datetime import date, datetime
from uuid import UUID, uuid4

from sqlalchemy import (
    CheckConstraint,
    Date,
    DateTime,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    String,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.postgresql import ARRAY
from sqlalchemy.orm import Mapped, mapped_column

from companion_api.db.base import Base


class Entry:
    id: Mapped[UUID] = mapped_column(primary_key=True, default=uuid4)
    title: Mapped[str] = mapped_column(String(120))
    description: Mapped[str] = mapped_column(String(2000), server_default="")
    language_tags: Mapped[list[str]] = mapped_column(ARRAY(String(35)))
    output_language: Mapped[str | None] = mapped_column(String(35))
    revision: Mapped[int] = mapped_column(server_default="1")
    creation_key: Mapped[UUID] = mapped_column()
    creation_hash: Mapped[str] = mapped_column(String(64))
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )


class Course(Entry, Base):
    __tablename__ = "courses"
    __table_args__ = (
        UniqueConstraint("workspace_id", "id", name="uq_courses_workspace_id"),
        UniqueConstraint("workspace_id", "creation_key", name="uq_courses_creation"),
        CheckConstraint("cardinality(language_tags) >= 1", name="ck_courses_languages"),
        CheckConstraint("length(btrim(title)) > 0", name="ck_courses_title"),
        CheckConstraint("revision >= 1", name="ck_courses_revision"),
        Index("ix_courses_workspace_title", "workspace_id", "title", "id"),
    )

    workspace_id: Mapped[UUID] = mapped_column(ForeignKey("workspaces.id", ondelete="RESTRICT"))
    icon: Mapped[str] = mapped_column(String(20), server_default="book")
    color: Mapped[str] = mapped_column(String(20), server_default="indigo")
    archived_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


class Lecture(Entry, Base):
    __tablename__ = "lectures"
    __table_args__ = (
        ForeignKeyConstraint(
            ["workspace_id", "course_id"],
            ["courses.workspace_id", "courses.id"],
            name="fk_lectures_workspace_course",
            ondelete="RESTRICT",
        ),
        UniqueConstraint("course_id", "creation_key", name="uq_lectures_creation"),
        UniqueConstraint("workspace_id", "course_id", "id", name="uq_lectures_ancestry"),
        CheckConstraint("length(btrim(title)) > 0", name="ck_lectures_title"),
        CheckConstraint("display_number BETWEEN 1 AND 99999", name="ck_lectures_number"),
        CheckConstraint("revision >= 1", name="ck_lectures_revision"),
        Index("ix_lectures_course_number", "course_id", "display_number", "id"),
    )

    workspace_id: Mapped[UUID] = mapped_column()
    course_id: Mapped[UUID] = mapped_column()
    display_number: Mapped[int] = mapped_column()
    lecture_date: Mapped[date | None] = mapped_column(Date)
