import logging
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from time import monotonic
from uuid import uuid4

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException
from starlette.middleware.base import RequestResponseEndpoint
from starlette.responses import Response

from companion_api.api.v1.accounts import router as accounts_router
from companion_api.api.v1.health import router
from companion_api.api.v1.learning import router as learning_router
from companion_api.api.v1.recordings import router as recordings_router
from companion_api.core.config import Settings
from companion_api.core.logging import configure_logging
from companion_api.core.problems import ApiProblem
from companion_api.db.session import Database
from companion_api.modules.accounts.identity import IdentityProvider

logger = logging.getLogger("companion_api")


def problem(request: Request, status: int, code: str, title: str) -> JSONResponse:
    return JSONResponse(
        {
            "type": "about:blank",
            "title": title,
            "status": status,
            "code": code,
            "request_id": getattr(request.state, "request_id", "unavailable"),
        },
        status_code=status,
        media_type="application/problem+json",
    )


def create_app(settings: Settings | None = None) -> FastAPI:
    config = settings if settings is not None else Settings()

    @asynccontextmanager
    async def lifespan(app: FastAPI) -> AsyncIterator[None]:
        configure_logging(config.log_level)
        database = Database(config)
        app.state.database = database
        identity = IdentityProvider(config) if config.oidc_issuer else None
        app.state.identity = identity
        logger.info("application_started")
        try:
            yield
        finally:
            if identity is not None:
                await identity.http.aclose()
            await database.dispose()
            logger.info("application_stopped")

    app = FastAPI(
        title="AI Learning Companion — foundation",
        version="0.1.0",
        lifespan=lifespan,
        docs_url="/docs" if config.docs_enabled else None,
        redoc_url=None,
        openapi_url="/openapi.json" if config.docs_enabled else None,
    )

    @app.middleware("http")
    async def request_context(request: Request, call_next: RequestResponseEndpoint) -> Response:
        request.state.request_id = str(uuid4())
        start = monotonic()
        try:
            response = await call_next(request)
        except Exception:
            logger.error("unhandled_request_error")
            response = problem(request, 500, "internal_error", "Request could not be completed")
        response.headers["X-Request-ID"] = request.state.request_id
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Cache-Control"] = "no-store"
        logger.info(
            "request_finished status=%s duration_ms=%s",
            response.status_code,
            round((monotonic() - start) * 1000),
        )
        return response

    @app.exception_handler(HTTPException)
    async def http_error(request: Request, exc: HTTPException) -> JSONResponse:
        return problem(request, exc.status_code, "http_error", "Request could not be completed")

    @app.exception_handler(RequestValidationError)
    async def validation_error(request: Request, _exc: RequestValidationError) -> JSONResponse:
        return problem(request, 422, "validation_failed", "Request validation failed")

    @app.exception_handler(ApiProblem)
    async def api_error(request: Request, exc: ApiProblem) -> JSONResponse:
        response = problem(request, exc.status, exc.code, exc.title)
        if exc.status == 401:
            response.headers["WWW-Authenticate"] = "Bearer"
        return response

    app.include_router(router, prefix="/v1")
    app.include_router(accounts_router, prefix="/v1")
    app.include_router(learning_router, prefix="/v1")
    app.include_router(recordings_router, prefix="/v1")
    return app


app = create_app()
