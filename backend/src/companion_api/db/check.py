"""Opt-in read-only connectivity/pgvector probe; never creates tables/extensions."""

import asyncio
import json
import sys

from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from companion_api.core.config import Settings
from companion_api.db.session import Database


async def check_database() -> int:
    database = Database(Settings())
    try:
        if database.engine is None:
            print(json.dumps({"database": "not_configured"}))
            return 2
        async with database.engine.connect() as connection:
            await connection.execute(text("SELECT 1"))
            available = await connection.scalar(
                text("SELECT EXISTS(SELECT 1 FROM pg_available_extensions WHERE name='vector')")
            )
            enabled = await connection.scalar(
                text("SELECT EXISTS(SELECT 1 FROM pg_extension WHERE extname='vector')")
            )
        print(
            json.dumps(
                {"database": "ok", "pgvector_available": available, "pgvector_enabled": enabled}
            )
        )
        return 0
    except (SQLAlchemyError, OSError):
        print(json.dumps({"database": "unavailable"}))
        return 1
    finally:
        await database.dispose()


def main() -> None:
    if sys.platform == "win32":
        asyncio.set_event_loop_policy(asyncio.WindowsSelectorEventLoopPolicy())
    raise SystemExit(asyncio.run(check_database()))


if __name__ == "__main__":
    main()
