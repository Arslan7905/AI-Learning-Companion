# Local development — Phase 03 foundation

For current account and workspace testing, see the [Phase 04 local identity setup](PHASE_04_LOCAL_IDENTITY.md). The sections below describe the Phase 3 foundation.

Scope: [phase3.md](../phase3.md), Project Foundation, detailed phase 3 of 29. This supersedes earlier preparation-only stage text for this assignment without authorizing product features. Existing product plans/decisions remain intact. See [implementation notes](../Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md), [verification report](../Reports/PHASE_03_COMPLETION_REPORT.md) and [open issues](../Reports/PHASE_03_OPEN_ISSUES.md) for measured status; a setup command below is not a claim it was executed successfully.

## Repository structure and prerequisites

`apps/web` is Next.js/React/TypeScript/Tailwind. `apps/android` is native Kotlin/Compose with an official checked Gradle wrapper. `backend/src/companion_api` is one FastAPI modular monolith; core, api/v1 and db contain foundation infrastructure, while modules documents future domain boundaries. `backend/migrations` has tooling but no product revisions. `contracts` contains only the implemented health/readiness contract. `deploy/local` contains optional isolated PostgreSQL configuration. `scripts` runs checks/contract export; component tests live with their components and root tests explains later cross-component placement. Existing Documentation/Development-Planning/Research/Reports/Project-Assets remain intact.

Verified host tools include Node 24.14.0, npm 11.9.0, Python 3.11.9 and uv 0.13.0. Use the npm lock and Python hash lock in the workspace. Android compilation requires JDK 17, SDK 36, Build Tools 35.0.0 and the applicable SDK licenses. The scaffold's Gradle properties are development settings. Public device support remains open under OD-10.

## Web

From `D:\AI-Learning-Companion\apps\web` in PowerShell:

```powershell
$env:NEXT_TELEMETRY_DISABLED = '1'
npm.cmd ci --no-fund --no-audit
npm.cmd run dev
```

Open [local Web](http://127.0.0.1:3000). Only overview and foundation notes exist. No login, dashboard, recording, uploads, AI or data collection is implemented. For production-bundle verification (still local): `npm.cmd run build`, then `npm.cmd run start -- --port 3002`. Do not run multiple servers on the same port. Stop only the processes started for this task.

Checks: `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build`. Browser smoke: `npm.cmd run test:e2e` starts its own development server at 127.0.0.1:3010. If the matching Playwright browser is unavailable, use an existing installed channel, for example `$env:PLAYWRIGHT_CHANNEL='chrome'`, or arrange an authorized browser-runtime installation later; do not change system browsers. Tests write ignored screenshots to `apps/web/test-results`. No external fonts/images are fetched to render the foundation.

## Backend

From `D:\AI-Learning-Companion\backend`, create a local environment if absent, then install the reviewed lock (these are project dependencies, not global software):

```powershell
uv venv --python 3.11 .venv
uv pip sync --python .venv\Scripts\python.exe --require-hashes requirements-dev.lock
uv pip install --python .venv\Scripts\python.exe --no-deps --editable .
.\.venv\Scripts\python.exe -m companion_api
```

Skip creation when `.venv` already exists. The entry point binds 127.0.0.1:8000, uses the Windows selector loop needed by async Psycopg, and disables access-URL logs. Lifespan initializes/disposes the database integration without connecting or applying schema. Startup works with no database configured; that is liveness, not readiness.

- [Health](http://127.0.0.1:8000/v1/health): 200 status ok without external dependencies.
- [Readiness](http://127.0.0.1:8000/v1/ready): 503 until a configured database passes a bounded read-only SELECT; errors contain no credentials.
- [API documentation](http://127.0.0.1:8000/docs), [OpenAPI](http://127.0.0.1:8000/openapi.json): local/test only. They are disabled for staging/production. No other APIs are implemented.

Checks: `.\.venv\Scripts\python.exe -m ruff check .`, `-m ruff format --check .`, `-m mypy`, `-m pytest`, `-m alembic heads`. The last command inspects the empty migration graph without connecting. Dependency changes require recompiling/reviewing the hash lock with `uv pip compile pyproject.toml --extra dev --generate-hashes --output-file requirements-dev.lock`, then syncing/tests; do not regenerate casually to hide a failure.

## Environment variables and secrets

Use component templates, not a copy of every root placeholder. Copy a component `.env.example` to its ignored `.env` only when needed; never overwrite an existing .env or paste credentials into reports/chat/source. No actual secrets are provided.

| Component / variable | Default / meaning | Exposure |
| --- | --- | --- |
| Web NEXT_PUBLIC_APP_ENV | local; local/test/staging/production only; build-time label | Deliberately public; never put secrets here |
| Backend APP_ENV | local; same four values | Controls docs availability, not authentication |
| Backend LOG_LEVEL | INFO; DEBUG/INFO/WARNING/ERROR only | Operational metadata only |
| Backend DATABASE_URL | blank = unconfigured | Secret; must be a `postgresql+psycopg` URL for an explicitly authorized development database |
| Optional Compose POSTGRES_PASSWORD | required, blank in template | Local secret; required before starting optional service |
| Android foundationApiBaseUrl | blank Gradle property, debug only | Non-secret optional HTTPS or local emulator URL without credentials/query/fragment; release remains blank; no calls implemented |
| Android foundationMinSdk/CompileSdk/TargetSdk | 26/36/36 scaffold defaults | Reversible build properties, not finalized device/store policy |

Settings reject unknown environment values and unsupported/malformed database URLs, redact secret repr/validation output and do not log source bodies/query strings/raw exceptions. Keep each .env component-specific; backend rejects unknown dotenv keys. Root `.env.example` remains a historical future vocabulary, not a loader for unused services. There is no authentication/AI/storage provider configuration activated. Do not use production data or credentials for testing.

## Database and pgvector

Existing Windows PostgreSQL must not be reconfigured or migrated by this foundation. The local listener currently requires credentials; no password was guessed, requested in chat or bypassed. Supply an authorized development-only DATABASE_URL locally if an actual probe is desired, then run `.\.venv\Scripts\python.exe -m companion_api.db.check` from backend. It performs SELECT 1 and reports vector extension available/enabled separately; it never creates a database/table/extension. Exit 2 = unconfigured, 1 = unavailable, 0 = connected (does not imply vector is enabled).

Optional separate container, **not started in this phase**: from root, configure an ignored `deploy/local/.env` with your chosen local password, then `docker compose --env-file deploy/local/.env -f deploy/local/compose.yaml up -d`. It binds loopback port 55432 to avoid the existing 5432 listener. Data uses a named PostgreSQL 18 volume at /var/lib/postgresql. Do not use `down -v` or delete any existing data. The pgvector image tag is a local candidate, not a production digest or verified container on this host. Docker engine availability must be resolved before running it. No vector extension is automatically enabled, and no business migration exists.

Alembic is ready for later reviewed additive migrations, but do not generate product entities, call create_all, run upgrade, install extensions or touch existing databases in this phase. Connection/session infrastructure does not imply authentication, authorization or tenant isolation has been implemented.

## Android

This workspace has a project-local JDK 17 and Android SDK. From the repository root, load their paths in the current PowerShell session before running Gradle:

```powershell
. .\local-data\android-toolchain\android-env.ps1
$env:ANDROID_USER_HOME = Join-Path (Split-Path $env:ANDROID_HOME) 'android-user'
Set-Location apps/android
.\gradlew.bat testDebugUnitTest lintDebug assembleDebug
```

For a new checkout, configure JDK 17 and SDK 36 with Build Tools 35.0.0, accept the applicable SDK license, and set the SDK location in the ignored `apps/android/local.properties`. Escape the drive-letter colon as in `sdk.dir=D\:/path/to/sdk` when writing a Windows path with forward slashes. The local toolchain and its cache are ignored by Git. See the [verification report](../Reports/PHASE_03_COMPLETION_REPORT.md) for the exact results on this host.

From apps/android: `.\gradlew.bat --version`, `.\gradlew.bat testDebugUnitTest lintDebug assembleDebug`; instrumentation on a configured device: `.\gradlew.bat connectedDebugAndroidTest`. No successful compilation/device test is claimed until those commands actually pass. Official wrapper JAR/distribution checksums are recorded; dependencies are pinned in Gradle. Debug/local and release environment constants differ; no final distribution identity, signing key, microphone permission, Room database, network client or recording service is implemented. Read-only XML/resource checks are not a substitute for compilation.

## Combined checks and contracts

From root: `powershell -NoProfile -File scripts/check.ps1 -Build`; optional `-Browser` and `-Android` are explicit. The script installs nothing, fails when a component check fails and does not treat an Android skip as a pass. Run `backend\.venv\Scripts\python.exe scripts/export_openapi.py` to update the foundation contract, then review its diff. No schema/API for future product features is generated.

The next phase requires explicit review/approval. Missing product policy decisions from Phase 2 remain open; none is finalized by local flags, ports, namespace, dependency pins or sample pages here.
