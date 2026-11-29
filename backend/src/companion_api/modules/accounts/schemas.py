from datetime import datetime
from typing import Annotated, Literal
from uuid import UUID
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from pydantic import BaseModel, ConfigDict, StringConstraints, field_validator


class Input(BaseModel):
    model_config = ConfigDict(extra="forbid", hide_input_in_errors=True)


class Preferences(Input):
    locale: Literal["en", "ur"]
    output_language: Literal["en", "ur"]
    timezone: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=63)]

    @field_validator("timezone")
    @classmethod
    def real_timezone(cls, value: str) -> str:
        try:
            ZoneInfo(value)
        except (ZoneInfoNotFoundError, ValueError):
            raise ValueError("Use an IANA timezone") from None
        return value


class Profile(Preferences):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    active_workspace_id: UUID
    created_at: datetime


class WorkspaceInput(Input):
    name: Annotated[str, StringConstraints(strip_whitespace=True, min_length=1, max_length=100)]

    @field_validator("name")
    @classmethod
    def visible_name(cls, value: str) -> str:
        if any(ord(char) < 32 or ord(char) == 127 for char in value):
            raise ValueError("Workspace names cannot contain control characters")
        return value


class WorkspaceView(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: UUID
    name: str
    kind: Literal["private"]
    created_at: datetime
    updated_at: datetime


class WorkspaceList(BaseModel):
    items: list[WorkspaceView]
    next_cursor: str | None = None


class CodeExchange(Input):
    code: Annotated[str, StringConstraints(min_length=1, max_length=2048)]
    verifier: Annotated[str, StringConstraints(pattern=r"^[A-Za-z0-9_-]{43,128}$")]
    nonce: Annotated[str, StringConstraints(pattern=r"^[A-Za-z0-9_-]{43,128}$")]


class SessionCreated(BaseModel):
    session: str
    max_age: int


class SessionEnded(BaseModel):
    provider_signed_out: bool
