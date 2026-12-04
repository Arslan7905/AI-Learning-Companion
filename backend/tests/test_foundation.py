import asyncio
from unittest.mock import AsyncMock
from uuid import UUID

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy.exc import OperationalError

from companion_api.core.config import Settings
from companion_api.db.base import Base
from companion_api.db.session import Database
from companion_api.main import create_app


def settings(**values: object) -> Settings:
    return Settings(_env_file=None, app_env="test", **values)


def test_liveness_is_not_database_readiness() -> None:
    with TestClient(create_app(settings())) as client:
        live = client.get("/v1/health")
        assert live.status_code == 200
        assert live.json() == {"status": "ok"}
        UUID(live.headers["x-request-id"])
        assert live.headers["cache-control"] == "no-store"
        assert client.get("/v1/ready").status_code == 503


def test_docs_preserve_foundation_routes() -> None:
    with TestClient(create_app(settings())) as client:
        assert client.get("/docs").status_code == 200
        schema = client.get("/openapi.json").json()
        assert {"/v1/health", "/v1/ready"} <= set(schema["paths"])


def test_production_docs_disabled() -> None:
    config = Settings(_env_file=None, app_env="production")
    with TestClient(create_app(config)) as client:
        assert client.get("/docs").status_code == 404
        assert client.get("/openapi.json").status_code == 404


def test_unhandled_error_does_not_expose_sensitive_text() -> None:
    app = create_app(settings())

    @app.get("/test-failure", include_in_schema=False)
    async def failure() -> None:
        raise RuntimeError("synthetic-sensitive-transcript")

    with TestClient(app, raise_server_exceptions=False) as client:
        response = client.get("/test-failure?token=synthetic-token")
        assert response.status_code == 500
        assert response.headers["content-type"] == "application/problem+json"
        assert "synthetic" not in response.text
        assert response.json()["code"] == "internal_error"
        UUID(response.json()["request_id"])


def test_database_error_is_sanitized_and_retryable() -> None:
    app = create_app(settings())
    with TestClient(app) as client:
        app.state.database.check = AsyncMock(
            side_effect=OperationalError("secret-host", None, Exception("secret-password"))
        )
        response = client.get("/v1/ready")
        assert response.status_code == 503
        assert response.json() == {"status": "not_ready"}
        app.state.database.check = AsyncMock(return_value=True)
        assert client.get("/v1/ready").json() == {"status": "ready"}


@pytest.mark.parametrize("url", ["sqlite:///test.db", "not-a-url", "postgresql://localhost/test"])
def test_database_configuration_rejects_unsupported_urls(url: str) -> None:
    with pytest.raises(ValidationError):
        settings(database_url=url)


def test_invalid_configuration_hides_input_and_secret_repr() -> None:
    sensitive = "postgresql+psycopg://user:synthetic-secret@localhost"
    with pytest.raises(ValidationError) as error:
        settings(database_url=sensitive)
    assert "synthetic-secret" not in str(error.value)
    valid = settings(database_url="postgresql+psycopg://user:synthetic-secret@localhost/foundation")
    assert "synthetic-secret" not in repr(valid)


def test_database_lifecycle_without_connection() -> None:
    database = Database(settings())
    assert set(Base.metadata.tables) == {
        "users",
        "workspaces",
        "web_sessions",
        "courses",
        "lectures",
        "recordings",
    }
    assert asyncio.run(database.check()) is False

    async def unavailable_session() -> None:
        with pytest.raises(RuntimeError, match="not configured"):
            async with database.session():
                pytest.fail("Unconfigured session must never be yielded")
        await database.dispose()

    asyncio.run(unavailable_session())
