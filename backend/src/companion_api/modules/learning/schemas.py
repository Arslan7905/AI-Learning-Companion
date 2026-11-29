from datetime import date, datetime
from typing import Annotated, Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, StringConstraints, field_validator

Language = Literal["en", "ur"]
Icon = Literal["book", "bookmark", "school"]
Color = Literal["indigo", "emerald", "amber"]
Title = Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=120)]


class EntryInput(BaseModel):
    model_config = ConfigDict(extra="forbid", hide_input_in_errors=True)
    title: Title
    description: Annotated[str, StringConstraints(strip_whitespace=True, max_length=2000)] = ""
    output_language: Language | None = None

    @field_validator("title", "description")
    @classmethod
    def validate_text(cls, value: str) -> str:
        if any(ord(char) < 32 and char not in "\n\r\t" or ord(char) == 127 for char in value):
            raise ValueError("Unsupported control character")
        return value


class CourseInput(EntryInput):
    language_tags: Annotated[list[Language], Field(min_length=1, max_length=2)]
    icon: Icon = "book"
    color: Color = "indigo"

    @field_validator("language_tags")
    @classmethod
    def distinct_languages(cls, values: list[Language]) -> list[Language]:
        if len(set(values)) != len(values):
            raise ValueError("Choose different languages")
        return values


class CourseEdit(CourseInput):
    archived: bool = False


class LectureInput(EntryInput):
    display_number: Annotated[int, Field(ge=1, le=99999, strict=True)]
    lecture_date: date | None = None
    language_tags: Annotated[list[Language], Field(max_length=2)] = Field(default_factory=list)

    _distinct = field_validator("language_tags")(CourseInput.distinct_languages.__func__)


class EntryView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    workspace_id: UUID
    title: str
    description: str
    language_tags: list[Language]
    output_language: Language | None
    revision: int
    created_at: datetime
    updated_at: datetime


class CourseView(EntryView):
    icon: Icon
    color: Color
    archived_at: datetime | None
    lecture_count: int


class LectureView(EntryView):
    course_id: UUID
    display_number: int
    lecture_date: date | None
    duplicate_number: bool
    effective_language_tags: list[Language]
    effective_output_language: Language


class CourseList(BaseModel):
    items: list[CourseView]
    next_cursor: str | None = None


class LectureList(BaseModel):
    items: list[LectureView]
    next_cursor: str | None = None
