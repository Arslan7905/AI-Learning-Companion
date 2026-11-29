"""Export implemented API contracts using the backend interpreter."""

import argparse
import json
from pathlib import Path

from fastapi import FastAPI

from companion_api.api.v1.health import router as foundation_router
from companion_api.core.config import Settings
from companion_api.main import create_app

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--phase4", action="store_true", help="Include local account and workspace routes")
    args = parser.parse_args()
    name = "openapi.phase4.json" if args.phase4 else "openapi.foundation.json"
    target = Path(__file__).resolve().parents[1] / "contracts" / name
    if args.phase4:
        app = create_app(Settings(_env_file=None, app_env="test"))
    else:
        app = FastAPI(title="AI Learning Companion — foundation", version="0.1.0")
        app.include_router(foundation_router, prefix="/v1")
    target.write_text(json.dumps(app.openapi(), ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Exported {name}")
