"""Local entry point; binds loopback and keeps access URLs out of logs."""

import sys

import uvicorn


def main() -> None:
    # Psycopg async connections require a selector loop on Windows.
    loop = "asyncio:SelectorEventLoop" if sys.platform == "win32" else "asyncio"
    uvicorn.run("companion_api.main:app", host="127.0.0.1", port=8000, access_log=False, loop=loop)


if __name__ == "__main__":
    main()
