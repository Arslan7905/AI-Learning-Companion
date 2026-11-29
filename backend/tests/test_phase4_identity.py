import asyncio
from datetime import UTC, datetime, timedelta
from typing import Any

import httpx
import pytest
from cryptography.fernet import Fernet
from fastapi.testclient import TestClient
from pydantic import ValidationError

from companion_api.core.config import Settings
from companion_api.core.problems import ApiProblem
from companion_api.main import create_app
from companion_api.modules.accounts.identity import IdentityProvider


def configuration() -> Settings:
    return Settings(
        _env_file=None,
        app_env="test",
        database_url="postgresql+psycopg://example:fake@127.0.0.1/isolated",
        oidc_issuer="http://127.0.0.1:8088/realms/test",
        oidc_web_origin="http://localhost:3010",
        oidc_web_client_id="test-web",
        oidc_web_client_secret="synthetic-web-secret",
        oidc_android_client_id="test-android",
        oidc_api_client_id="test-api",
        oidc_api_client_secret="synthetic-api-secret",
        oidc_web_gateway_secret="synthetic-gateway-secret",
        oidc_session_key=Fernet.generate_key().decode(),
    )


def test_local_identity_is_disabled_without_configuration_and_in_production() -> None:
    with pytest.raises(ValidationError):
        Settings(_env_file=None, app_env="production", oidc_issuer="http://localhost/realms/test")
    with TestClient(create_app(Settings(_env_file=None, app_env="test"))) as client:
        response = client.get("/v1/me")
        assert response.status_code == 503
        assert response.json()["code"] == "identity_unavailable"


@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("active", False),
        ("iss", "https://example.invalid/realms/other"),
        ("aud", ["other"]),
        ("azp", "test-web"),
        ("typ", "Refresh"),
        ("exp", 0),
        ("scope", "profile"),
        ("realm_access", {"roles": []}),
    ],
)
def test_token_claims_require_current_test_scope(field: str, value: Any) -> None:
    async def check() -> None:
        provider = IdentityProvider(configuration())
        await provider.http.aclose()
        expires = int((datetime.now(UTC) + timedelta(minutes=1)).timestamp())
        claims = {
            "active": True,
            "iss": provider.issuer,
            "aud": provider.api_id,
            "azp": provider.android_id,
            "typ": "Bearer",
            "exp": expires,
            "sub": "synthetic-test-subject",
            "scope": "openid",
            "realm_access": {"roles": ["phase4-tester"]},
        }

        def respond(_request: httpx.Request) -> httpx.Response:
            return httpx.Response(200, json=claims)

        async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as client:
            provider.http = client
            assert await provider.principal("synthetic-token", provider.android_id) == (
                "synthetic-test-subject",
                expires,
            )
            claims[field] = value
            with pytest.raises(ApiProblem) as failure:
                await provider.principal("synthetic-token", provider.android_id)
            assert failure.value.status == 401

    asyncio.run(check())
