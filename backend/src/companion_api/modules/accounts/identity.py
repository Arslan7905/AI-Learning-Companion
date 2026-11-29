from dataclasses import dataclass
from hmac import compare_digest
from time import time
from typing import Any

import httpx
import jwt
from cryptography.fernet import Fernet

from companion_api.core.config import Settings
from companion_api.core.problems import ApiProblem


def unauthorized() -> ApiProblem:
    return ApiProblem(401, "authentication_required", "Sign in to continue")


def provider_unavailable() -> ApiProblem:
    return ApiProblem(503, "identity_unavailable", "Sign-in service is temporarily unavailable")


@dataclass(frozen=True)
class TokenPair:
    access: str
    refresh: str
    identity: str = ""


class IdentityProvider:
    def __init__(self, settings: Settings) -> None:
        web_secret = settings.oidc_web_client_secret
        api_secret = settings.oidc_api_client_secret
        session_key = settings.oidc_session_key
        gateway_secret = settings.oidc_web_gateway_secret
        assert web_secret and api_secret and session_key and gateway_secret
        self.issuer = settings.oidc_issuer
        self.web_origin = settings.oidc_web_origin
        self.web_id = settings.oidc_web_client_id
        self.android_id = settings.oidc_android_client_id
        self.api_id = settings.oidc_api_client_id
        self.web_auth = httpx.BasicAuth(self.web_id, web_secret.get_secret_value())
        self.api_auth = httpx.BasicAuth(self.api_id, api_secret.get_secret_value())
        self.cipher = Fernet(session_key.get_secret_value().encode())
        self.gateway_secret = gateway_secret.get_secret_value()
        self.http = httpx.AsyncClient(timeout=5, trust_env=False)

    def require_web_gateway(self, supplied: str | None) -> None:
        if not supplied or not compare_digest(supplied.encode(), self.gateway_secret.encode()):
            raise unauthorized()

    async def _json(
        self,
        endpoint: str,
        fields: dict[str, str] | None = None,
        auth: httpx.BasicAuth | None = None,
    ) -> dict[str, Any]:
        url = f"{self.issuer}/protocol/openid-connect/{endpoint}"
        try:
            response = (
                await self.http.get(url)
                if fields is None
                else await self.http.post(url, data=fields, auth=auth or self.api_auth)
            )
            if response.status_code == 400 and endpoint == "token":
                raise unauthorized()
            response.raise_for_status()
            payload = response.json()
            if not isinstance(payload, dict):
                raise ValueError
        except (httpx.HTTPError, ValueError):
            raise provider_unavailable() from None
        return payload

    async def principal(self, token: str, client: str) -> tuple[str, int]:
        if not token or len(token) > 16384:
            raise unauthorized()
        claims = await self._json(
            "token/introspect", {"token": token, "token_type_hint": "access_token"}, self.api_auth
        )
        aud = claims.get("aud")
        audience_matches = aud == self.api_id or (isinstance(aud, list) and self.api_id in aud)
        exp = claims.get("exp")
        sub = claims.get("sub")
        roles = claims.get("realm_access")
        scope = claims.get("scope")
        if (
            claims.get("active") is not True
            or claims.get("iss") != self.issuer
            or claims.get("azp") != client
            or claims.get("typ") != "Bearer"
            or not audience_matches
            or not isinstance(exp, int)
            or exp <= time()
            or not isinstance(sub, str)
            or not 0 < len(sub) <= 255
            or not isinstance(scope, str)
            or "openid" not in scope.split()
            or not isinstance(roles, dict)
            or not isinstance(roles.get("roles"), list)
            or "phase4-tester" not in roles["roles"]
        ):
            raise unauthorized()
        return sub, exp

    async def _tokens(self, fields: dict[str, str]) -> TokenPair:
        data = await self._json("token", fields, self.web_auth)
        access = data.get("access_token")
        refresh = data.get("refresh_token")
        identity = data.get("id_token", "")
        if not all(isinstance(value, str) and value for value in (access, refresh)):
            raise provider_unavailable()
        assert isinstance(access, str) and isinstance(refresh, str)
        return TokenPair(access, refresh, identity if isinstance(identity, str) else "")

    async def exchange(self, code: str, verifier: str, nonce: str) -> tuple[TokenPair, str, int]:
        tokens = await self._tokens(
            {
                "grant_type": "authorization_code",
                "code": code,
                "code_verifier": verifier,
                "redirect_uri": f"{self.web_origin}/auth/callback",
            }
        )
        sub, expires = await self.principal(tokens.access, self.web_id)
        try:
            kid = jwt.get_unverified_header(tokens.identity).get("kid")
            keys = (await self._json("certs")).get("keys", [])
            key = next(item for item in keys if item.get("kid") == kid and item.get("use") == "sig")
            claims = jwt.decode(
                tokens.identity,
                jwt.PyJWK.from_dict(key, algorithm="RS256").key,
                algorithms=["RS256"],
                audience=self.web_id,
                issuer=self.issuer,
                options={"require": ["iss", "aud", "exp", "iat", "sub", "nonce"]},
            )
            if claims["nonce"] != nonce or claims["sub"] != sub or claims.get("azp") != self.web_id:
                raise unauthorized()
        except (jwt.PyJWTError, TypeError, ValueError, AttributeError, StopIteration):
            raise unauthorized() from None
        return tokens, sub, expires

    async def refresh(self, refresh_token: str) -> TokenPair:
        return await self._tokens({"grant_type": "refresh_token", "refresh_token": refresh_token})

    async def logout(self, refresh_token: str) -> bool:
        try:
            response = await self.http.post(
                f"{self.issuer}/protocol/openid-connect/logout",
                data={"refresh_token": refresh_token},
                auth=self.web_auth,
            )
            return response.status_code == 204
        except httpx.HTTPError:
            return False
