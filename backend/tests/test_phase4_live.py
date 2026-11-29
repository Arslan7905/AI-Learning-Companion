"""Opt-in tests against the isolated PostgreSQL and approved Keycloak test realm."""

import os
from hashlib import sha256
from html.parser import HTMLParser
from secrets import token_urlsafe
from time import time
from urllib.parse import parse_qs, urlparse
from uuid import uuid4

import httpx
import psycopg
import pytest
from psycopg.errors import ForeignKeyViolation, UniqueViolation
from sqlalchemy.engine import make_url

from companion_api.core.config import Settings

pytestmark = pytest.mark.skipif(
    os.getenv("PHASE4_LIVE") != "1", reason="requires local Phase 4 services and test fixtures"
)
API = "http://127.0.0.1:8000"
ANDROID_CALLBACK = "com.ailearningcompanion.foundation.debug://oauth/callback"


class LoginForm(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.action = ""

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attributes = dict(attrs)
        if tag == "form" and attributes.get("id") == "kc-form-login":
            self.action = attributes.get("action") or ""


def browser_code(
    settings: Settings, client: str, redirect: str, username: str, password: str
) -> tuple[str | None, str, str]:
    from base64 import urlsafe_b64encode

    verifier, state, nonce = (token_urlsafe(32) for _ in range(3))
    challenge = urlsafe_b64encode(sha256(verifier.encode()).digest()).decode().rstrip("=")
    with httpx.Client(timeout=12, trust_env=False) as browser:
        page = browser.get(
            settings.oidc_issuer + "/protocol/openid-connect/auth",
            params={
                "client_id": client,
                "redirect_uri": redirect,
                "response_type": "code",
                "scope": "openid",
                "state": state,
                "nonce": nonce,
                "prompt": "login",
                "code_challenge": challenge,
                "code_challenge_method": "S256",
            },
        )
        assert page.status_code == 200
        assert "kc-registration" not in page.text
        parser = LoginForm()
        parser.feed(page.text)
        assert parser.action.startswith(settings.oidc_issuer + "/")
        # HTTPX lacks the browser's loopback Secure-cookie exception.
        if settings.oidc_issuer.startswith("http://"):
            assert urlparse(settings.oidc_issuer).hostname in ("127.0.0.1", "localhost")
            for cookie in browser.cookies.jar:
                cookie.secure = False
        result = browser.post(
            parser.action,
            data={
                "username": username,
                "password": password,
                "credentialId": "",
            },
        )
        if result.status_code == 200:
            return None, verifier, nonce
        assert result.status_code in (302, 303)
        callback = result.headers["location"]
        assert callback.startswith(redirect + "?")
        params = parse_qs(urlparse(callback).query)
        assert params["state"] == [state]
        assert params["iss"] == [settings.oidc_issuer]
        code = params.get("code", [None])[0]
        if not code:
            raise AssertionError("Provisioned test login did not return a code")
    return code, verifier, nonce


def developer_native_tokens(settings: Settings, username: str, password: str) -> dict[str, str]:
    code, verifier, _ = browser_code(
        settings, settings.oidc_android_client_id, ANDROID_CALLBACK, username, password
    )
    if code is None:
        raise AssertionError("Provisioned native test account could not sign in")
    response = httpx.post(
        settings.oidc_issuer + "/protocol/openid-connect/token",
        data={
            "client_id": settings.oidc_android_client_id,
            "grant_type": "authorization_code",
            "redirect_uri": ANDROID_CALLBACK,
            "code": code,
            "code_verifier": verifier,
        },
        timeout=12,
        trust_env=False,
    )
    assert response.status_code == 200
    return response.json()


def fixtures(kind: str) -> tuple[str, str]:
    return os.environ[f"PHASE4_{kind}_USERNAME"], os.environ[f"PHASE4_{kind}_PASSWORD"]


def auth(token: str) -> dict[str, str]:
    return {"Authorization": f"Bearer {token}"}


def test_native_identity_workspace_isolation_and_logout() -> None:
    settings = Settings()
    first = developer_native_tokens(settings, *fixtures("TEST"))
    other = developer_native_tokens(settings, *fixtures("OTHER"))
    denied = developer_native_tokens(settings, *fixtures("DENIED"))
    with httpx.Client(base_url=API, timeout=10, trust_env=False) as client:
        assert client.get("/v1/ready").status_code == 200
        assert client.get("/v1/me").status_code == 401
        assert client.get("/v1/me", headers=auth("invalid")).status_code == 401
        assert client.get("/v1/me", headers=auth(first["refresh_token"])).status_code == 401
        assert client.get("/v1/me", headers=auth(denied["access_token"])).status_code == 401
        first_headers, other_headers = auth(first["access_token"]), auth(other["access_token"])
        me = client.get("/v1/me", headers=first_headers)
        assert me.status_code == 200
        assert set(me.json()) == {
            "id",
            "active_workspace_id",
            "locale",
            "output_language",
            "timezone",
            "created_at",
        }
        assert client.get("/v1/me", headers=first_headers).json()["id"] == me.json()["id"]
        other_me = client.get("/v1/me", headers=other_headers).json()
        assert me.json()["id"] != other_me["id"]
        initial = me.json()["active_workspace_id"]
        assert client.get("/v1/workspaces/" + initial, headers=first_headers).status_code == 200
        assert (
            client.post("/v1/workspaces", headers=first_headers, json={"name": " "}).status_code
            == 422
        )
        creation_headers = {**first_headers, "Idempotency-Key": str(uuid4())}
        payload = {"name": f"Urdu اردو {int(time())}"}
        created = client.post("/v1/workspaces", headers=creation_headers, json=payload)
        assert created.status_code == 201
        workspace_id = created.json()["id"]
        repeated = client.post("/v1/workspaces", headers=creation_headers, json=payload)
        assert repeated.status_code == 201 and repeated.json()["id"] == workspace_id
        assert (
            client.post(
                "/v1/workspaces", headers=creation_headers, json={"name": "Different"}
            ).status_code
            == 409
        )
        path = "/v1/workspaces/" + workspace_id
        assert (
            client.patch(path, headers=first_headers, json={"name": "Renamed"}).json()["name"]
            == "Renamed"
        )
        assert (
            client.put(path + "/active", headers=first_headers).json()["active_workspace_id"]
            == workspace_id
        )
        assert client.get(path, headers=other_headers).status_code == 404
        assert client.patch(path, headers=other_headers, json={"name": "Other"}).status_code == 404
        assert client.put(path + "/active", headers=other_headers).status_code == 404
        assert workspace_id not in {
            row["id"] for row in client.get("/v1/workspaces", headers=other_headers).json()["items"]
        }
        page = client.get("/v1/workspaces?limit=1", headers=first_headers).json()
        assert len(page["items"]) == 1 and page["next_cursor"]
        next_page = client.get(
            "/v1/workspaces", headers=first_headers, params={"cursor": page["next_cursor"]}
        ).json()
        assert page["items"][0]["id"] not in {row["id"] for row in next_page["items"]}
        update = {"locale": "en", "output_language": "ur", "timezone": "Asia/Karachi"}
        saved = client.patch("/v1/me", headers=first_headers, json=update).json()
        assert all(saved[key] == value for key, value in update.items())
        assert (
            client.patch(
                "/v1/me", headers=first_headers, json={**update, "timezone": "Invalid/Place"}
            ).status_code
            == 422
        )

        provider = settings.oidc_issuer + "/protocol/openid-connect"
        rotated = client.post(
            provider + "/token",
            data={
                "client_id": settings.oidc_android_client_id,
                "grant_type": "refresh_token",
                "refresh_token": first["refresh_token"],
            },
        )
        assert rotated.status_code == 200
        tokens = rotated.json()
        assert tokens["refresh_token"] != first["refresh_token"]
        assert client.get("/v1/me", headers=auth(tokens["access_token"])).status_code == 200
        signed_out = client.post(
            provider + "/logout",
            data={
                "client_id": settings.oidc_android_client_id,
                "refresh_token": tokens["refresh_token"],
            },
        )
        assert signed_out.status_code == 204
        assert client.get("/v1/me", headers=auth(tokens["access_token"])).status_code == 401


def test_web_code_exchange_gated_rotation_and_session_invalidation() -> None:
    settings = Settings()
    web_client = settings.oidc_web_client_id
    redirect = settings.oidc_web_origin + "/auth/callback"
    username, password = fixtures("TEST")
    wrong, _, _ = browser_code(settings, web_client, redirect, username, "invalid-local-fixture")
    assert wrong is None
    code, verifier, nonce = browser_code(settings, web_client, redirect, username, password)
    if code is None:
        raise AssertionError("Provisioned Web test account could not sign in")
    assert settings.oidc_web_gateway_secret is not None
    gateway = {"X-Web-Gateway": settings.oidc_web_gateway_secret.get_secret_value()}
    with httpx.Client(base_url=API, timeout=10, trust_env=False) as client:
        exchange = {"code": code, "nonce": nonce, "verifier": verifier}
        assert client.post("/v1/auth/web/session", json=exchange).status_code == 401
        created = client.post("/v1/auth/web/session", headers=gateway, json=exchange)
        assert created.status_code == 201
        handle = created.json()["session"]
        session = {"X-Web-Session": handle, **gateway}
        assert client.get("/v1/me", headers={"X-Web-Session": handle}).status_code == 401
        assert client.get("/v1/me", headers=session).status_code == 200
        with db_connection(settings) as connection:
            digest = sha256(handle.encode()).hexdigest()
            record = connection.execute(
                "SELECT access_ciphertext, refresh_ciphertext FROM web_sessions WHERE digest=%s",
                (digest,),
            ).fetchone()
            assert record is not None and all(value.startswith("gAAAA") for value in record)
            connection.execute(
                "UPDATE web_sessions SET access_expires_at=now() WHERE digest=%s", (digest,)
            )
        assert client.get("/v1/me", headers=session).status_code == 200
        with db_connection(settings) as connection:
            after = connection.execute(
                "SELECT refresh_ciphertext FROM web_sessions WHERE digest=%s", (digest,)
            ).fetchone()
            assert after is not None and after[0] != record[1]
            connection.execute(
                "UPDATE web_sessions SET expires_at=now() WHERE digest=%s", (digest,)
            )
        assert client.get("/v1/me", headers=session).status_code == 401
        assert client.delete("/v1/auth/web/session", headers=session).json() == {
            "provider_signed_out": True
        }
        assert client.get("/v1/me", headers=session).status_code == 401
        assert (
            client.post("/v1/auth/web/session", headers=gateway, json=exchange).status_code == 401
        )


def db_connection(settings: Settings):
    assert settings.database_url is not None
    url = make_url(settings.database_url.get_secret_value())
    return psycopg.connect(
        host=url.host, port=url.port, dbname=url.database, user=url.username, password=url.password
    )


def test_postgres_rejects_duplicate_identity_and_cross_owner_active_pointer() -> None:
    settings = Settings()
    tokens = [developer_native_tokens(settings, *fixtures(kind)) for kind in ("TEST", "OTHER")]
    profiles = [
        httpx.get(
            API + "/v1/me", headers=auth(token["access_token"]), timeout=10, trust_env=False
        ).json()
        for token in tokens
    ]
    with db_connection(settings) as connection:
        with pytest.raises(UniqueViolation), connection.transaction():
            connection.execute(
                "INSERT INTO users(id, issuer, subject) "
                "SELECT gen_random_uuid(),issuer,subject FROM users WHERE id=%s",
                (profiles[0]["id"],),
            )
        with pytest.raises(ForeignKeyViolation), connection.transaction():
            connection.execute(
                "UPDATE users SET active_workspace_id=%s WHERE id=%s",
                (profiles[1]["active_workspace_id"], profiles[0]["id"]),
            )
