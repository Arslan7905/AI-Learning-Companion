from collections.abc import AsyncIterator
from contextlib import asynccontextmanager

from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

from companion_api.core.config import Settings


class Database:
    def __init__(self, settings: Settings) -> None:
        self.engine = (
            create_async_engine(
                settings.database_url.get_secret_value(),
                echo=False,
                hide_parameters=True,
                pool_pre_ping=True,
                connect_args={"connect_timeout": 3},
            )
            if settings.database_url is not None
            else None
        )
        self.sessions = (
            async_sessionmaker(self.engine, expire_on_commit=False) if self.engine else None
        )

    @asynccontextmanager
    async def session(self) -> AsyncIterator[AsyncSession]:
        if self.sessions is None:
            raise RuntimeError("Database is not configured")
        async with self.sessions() as session:
            try:
                yield session
            except BaseException:
                await session.rollback()
                raise

    async def check(self) -> bool:
        if self.engine is None:
            return False
        async with self.engine.connect() as connection:
            await connection.execute(text("SELECT 1"))
        return True

    async def dispose(self) -> None:
        if self.engine is not None:
            await self.engine.dispose()
