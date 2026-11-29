import asyncio

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sqlalchemy.exc import SQLAlchemyError

router = APIRouter(tags=["foundation"])


class Health(BaseModel):
    status: str


@router.get("/health", response_model=Health)
async def health() -> Health:
    """Process liveness; does not claim external services are connected."""
    return Health(status="ok")


@router.get("/ready", response_model=Health, responses={503: {"model": Health}})
async def readiness(request: Request) -> JSONResponse:
    try:
        ready = await asyncio.wait_for(request.app.state.database.check(), timeout=5)
    except (SQLAlchemyError, OSError, TimeoutError):
        ready = False
    return JSONResponse(
        {"status": "ready" if ready else "not_ready"}, status_code=200 if ready else 503
    )
