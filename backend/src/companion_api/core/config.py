"""Validated, fail-closed foundation settings; no provider or product policy defaults."""

import re
from typing import Literal, Self
from urllib.parse import urlsplit

from cryptography.fernet import Fernet
from pydantic import SecretStr, field_validator, model_validator
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy.engine import make_url
from sqlalchemy.exc import ArgumentError


class Settings(BaseSettings):
    model_config = SettingsConfigDict(
        env_file=".env", env_ignore_empty=True, extra="forbid", hide_input_in_errors=True
    )

    app_env: Literal["local", "test", "staging", "production"] = "local"
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR"] = "INFO"
    database_url: SecretStr | None = None
    oidc_issuer: str = ""
    oidc_web_origin: str = ""
    oidc_web_client_id: str = ""
    oidc_web_client_secret: SecretStr | None = None
    oidc_android_client_id: str = ""
    oidc_api_client_id: str = ""
    oidc_api_client_secret: SecretStr | None = None
    oidc_web_gateway_secret: SecretStr | None = None
    oidc_session_key: SecretStr | None = None

    @model_validator(mode="after")
    def validate_local_identity(self) -> Self:
        credentials = (
            self.oidc_web_client_secret,
            self.oidc_api_client_secret,
            self.oidc_web_gateway_secret,
            self.oidc_session_key,
        )
        client_ids = (self.oidc_web_client_id, self.oidc_android_client_id, self.oidc_api_client_id)
        fields = (self.oidc_issuer, self.oidc_web_origin, *client_ids, *credentials)
        if not any(fields):
            return self
        if self.app_env not in ("local", "test") or not all(fields) or self.database_url is None:
            raise ValueError("OIDC requires complete local or test settings and PostgreSQL")
        for endpoint, is_issuer in ((self.oidc_issuer, True), (self.oidc_web_origin, False)):
            url = urlsplit(endpoint)
            if (
                url.scheme not in ("http", "https")
                or url.hostname not in ("localhost", "127.0.0.1")
                or url.username is not None
                or url.query
                or url.fragment
                or endpoint.endswith("/")
                or (
                    not re.fullmatch(r"/realms/[A-Za-z0-9_-]+", url.path) if is_issuer else url.path
                )
            ):
                raise ValueError("OIDC requires a loopback realm issuer and Web origin")
        if len(set(client_ids)) != 3 or not all(
            re.fullmatch(r"[A-Za-z0-9._-]{1,100}", client_id) for client_id in client_ids
        ):
            raise ValueError("OIDC requires three distinct client identifiers")
        if self.oidc_session_key is not None:
            try:
                Fernet(self.oidc_session_key.get_secret_value().encode())
            except ValueError:
                raise ValueError("OIDC_SESSION_KEY must be an encoded Fernet key") from None
        return self

    @field_validator("database_url", mode="before")
    @classmethod
    def validate_database_url(cls, value: object) -> object:
        if value is None or value == "":
            return None
        raw = value.get_secret_value() if isinstance(value, SecretStr) else str(value)
        try:
            url = make_url(raw)
            if url.drivername != "postgresql+psycopg" or not url.host or not url.database:
                raise ValueError
            if url.query.get("sslmode") == "disable" and url.host not in (
                "localhost",
                "127.0.0.1",
                "::1",
                "postgres",
            ):
                raise ValueError
        except (ArgumentError, ValueError):
            raise ValueError("Use a valid development PostgreSQL psycopg URL") from None
        return raw

    @property
    def docs_enabled(self) -> bool:
        return self.app_env in ("local", "test")
