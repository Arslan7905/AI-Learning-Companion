"""Metadata for recordings whose audio remains in device storage."""

from datetime import datetime
from typing import Annotated, Literal, Self
from uuid import UUID

from pydantic import AwareDatetime, BaseModel, ConfigDict, Field, StringConstraints, model_validator
from sqlalchemy import (
    CheckConstraint,
    DateTime,
    ForeignKey,
    ForeignKeyConstraint,
    Index,
    String,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column

from companion_api.db.base import Base

Title = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]


class Recording(Base):
    __tablename__ = "recordings"
    __table_args__ = (
        ForeignKeyConstraint(
            ["workspace_id", "course_id", "lecture_id"],
            ["lectures.workspace_id", "lectures.course_id", "lectures.id"],
            name="fk_recordings_lecture_ancestry",
            ondelete="RESTRICT",
        ),
        CheckConstraint("duration_ms > 0", name="ck_recordings_duration"),
        CheckConstraint("ended_at >= started_at", name="ck_recordings_timestamps"),
        CheckConstraint("status IN ('saved', 'recovered')", name="ck_recordings_status"),
        CheckConstraint("origin IN ('web', 'android')", name="ck_recordings_origin"),
        CheckConstraint("sample_rate BETWEEN 8000 AND 192000", name="ck_recordings_rate"),
        Index("ix_recordings_lecture", "workspace_id", "course_id", "lecture_id", "id"),
    )

    id: Mapped[UUID] = mapped_column(primary_key=True)
    owner_id: Mapped[UUID] = mapped_column(ForeignKey("users.id", ondelete="RESTRICT"))
    workspace_id: Mapped[UUID] = mapped_column()
    course_id: Mapped[UUID] = mapped_column()
    lecture_id: Mapped[UUID] = mapped_column()
    title: Mapped[str] = mapped_column(String(120))
    started_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    ended_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    duration_ms: Mapped[int] = mapped_column()
    sample_rate: Mapped[int] = mapped_column()
    origin: Mapped[str] = mapped_column(String(8))
    status: Mapped[str] = mapped_column(String(10))
    retain_transcript: Mapped[bool | None] = mapped_column()
    fingerprint: Mapped[str] = mapped_column(String(64))
    revision: Mapped[int] = mapped_column(server_default="1")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), onupdate=func.now()
    )
    deleted_at: Mapped[datetime | None] = mapped_column(DateTime(timezone=True))


class Rename(BaseModel):
    model_config = ConfigDict(extra="forbid", hide_input_in_errors=True)
    title: Title


class RecordingInput(Rename):
    id: UUID
    started_at: AwareDatetime
    ended_at: AwareDatetime
    duration_ms: Annotated[int, Field(gt=0, le=2147483647, strict=True)]
    sample_rate: Annotated[int, Field(ge=8000, le=192000, strict=True)]
    origin: Literal["web", "android"]
    status: Literal["saved", "recovered"]
    retain_transcript: bool | None = None

    @model_validator(mode="after")
    def chronological(self) -> Self:
        if self.ended_at < self.started_at:
            raise ValueError("End time must follow start time")
        return self


class RecordingView(RecordingInput):
    model_config = ConfigDict(from_attributes=True)
    workspace_id: UUID
    course_id: UUID
    lecture_id: UUID
    revision: int
    created_at: datetime
    updated_at: datetime
    audio_format: Literal["pcm_s16le"] = "pcm_s16le"
    channels: Literal[1] = 1
    audio_storage: Literal["device_only"] = "device_only"


class RecordingList(BaseModel):
    items: list[RecordingView]
    next_cursor: str | None = None
