"""Export implemented API contracts using the backend interpreter."""

import argparse
import json
from pathlib import Path

from fastapi import FastAPI

from companion_api.api.v1.accounts import router as accounts_router
from companion_api.api.v1.health import router as foundation_router
from companion_api.api.v1.learning import router as learning_router
from companion_api.core.config import Settings
from companion_api.main import create_app

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--phase4", action="store_true", help="Export account and workspace routes")
    scope.add_argument("--phase5", action="store_true", help="Include course and lecture routes")
    scope.add_argument("--phase6", action="store_true", help="Include recording metadata routes")
    args = parser.parse_args()
    phase = "phase6" if args.phase6 else "phase5" if args.phase5 else "phase4" if args.phase4 else "foundation"
    name = f"openapi.{phase}.json"
    target = Path(__file__).resolve().parents[1] / "contracts" / name
    if args.phase6:
        app = create_app(Settings(_env_file=None, app_env="test"))
    else:
        app = FastAPI(title="AI Learning Companion — foundation", version="0.1.0")
        app.include_router(foundation_router, prefix="/v1")
        if args.phase4 or args.phase5:
            app.include_router(accounts_router, prefix="/v1")
        if args.phase5:
            app.include_router(learning_router, prefix="/v1")
    target.write_text(json.dumps(app.openapi(), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Exported {name}")
