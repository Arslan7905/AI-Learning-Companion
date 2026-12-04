"""Load reviewed SQLAlchemy metadata and run explicit Alembic migrations."""

import asyncio
import sys

from alembic import context
from sqlalchemy.engine import Connection

from companion_api.core.config import Settings
from companion_api.db.base import Base
from companion_api.db.session import Database
from companion_api.modules.accounts import models as account_models
from companion_api.modules.learning import models as learning_models
from companion_api.modules.recordings import Recording

target_metadata = Base.metadata
assert account_models.User.metadata is target_metadata
assert learning_models.Course.metadata is target_metadata
assert Recording.metadata is target_metadata


def run_sync_migrations(connection: Connection) -> None:
    context.configure(connection=connection, target_metadata=target_metadata)
    with context.begin_transaction():
        context.run_migrations()


async def run_online() -> None:
    database = Database(Settings())
    if database.engine is None:
        raise RuntimeError("Set DATABASE_URL to an authorized development PostgreSQL database")
    try:
        async with database.engine.connect() as connection:
            await connection.run_sync(run_sync_migrations)
    finally:
        await database.dispose()


if context.is_offline_mode():
    url = Settings().database_url
    if url is None:
        raise RuntimeError("DATABASE_URL is required for migration SQL generation")
    context.configure(
        url=url.get_secret_value(),
        target_metadata=target_metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
    )
    with context.begin_transaction():
        context.run_migrations()
else:
    # The async PostgreSQL driver needs a selector event loop on Windows.
    loop_factory = asyncio.SelectorEventLoop if sys.platform == "win32" else None
    with asyncio.Runner(loop_factory=loop_factory) as runner:
        runner.run(run_online())
