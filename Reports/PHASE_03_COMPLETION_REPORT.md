# Phase 03 completion report

Initial verification completed 2026-11-28. The Android follow-up completed 2026-11-29. Both dates use Asia/Karachi. This report covers **Project Foundation, Phase 3 of 29**. [Assignment](../phase3.md)

## Assessment

**COMPLETED.** The Web foundation builds, FastAPI starts and serves its health endpoint, and the Android foundation compiles and passes the requested debug verification. PostgreSQL configuration and failure handling were verified. Authenticated PostgreSQL and pgvector checks remain unverified at the user's direction. The optional Docker runtime and Android device instrumentation were not run. [Open issues](PHASE_03_OPEN_ISSUES.md)

## Work delivered

| Location | Foundation delivered |
| --- | --- |
| `apps/web` | Next.js App Router with two informational pages, TypeScript, Tailwind, local environment validation, error boundaries and responsive styling with an Urdu text sample. |
| `apps/android` | Native Kotlin and Compose project with two navigation destinations, English and Urdu resources, theme, debug/release settings and test scaffolding. |
| `backend` | FastAPI modular monolith with configuration, lifecycle, versioned health and readiness endpoints, local API docs and sanitized errors. SQLAlchemy sessions, Alembic tooling and a read-only pgvector probe form the database integration. |
| `contracts` | Generated OpenAPI describing `/v1/health` and `/v1/ready`. |
| `deploy/local` | Optional loopback-only PostgreSQL 18 and pgvector Compose configuration with a local secret placeholder. |
| `scripts`, `tests` | Windows check script, contract export and documented test organization. Component tests live beside their components. |
| `Documentation`, `Development-Planning`, `Reports` | Implementation notes, local setup, updated index and this handoff. |

The existing project documentation, requirements, Phase 2 decision register and historical reports remain in place. Current authorization comes from `phase3.md`, separately from the six broad product plans. The five existing project files listed below received additions for current scope, setup navigation or generated-file handling. [Implementation notes](../Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md) · [Local development](../Development-Planning/LOCAL_DEVELOPMENT.md)

## Versions and implementation choices

| Area | Resolved versions or declared settings |
| --- | --- |
| Web runtime | Node 24.14.0, npm 11.9.0, Next.js 16.4.6, React and React DOM 19.3.1, TypeScript 5.9.3, Tailwind and Tailwind PostCSS 4.3.5. |
| Web checks | ESLint 10.15.0, Next rules 16.4.6, typescript-eslint 8.74.0, React Hooks rules 7.1.1, Playwright 1.65.1, installed Chrome 158.0.8127.37. |
| Backend host and runtime | CPython 3.11.9 and uv 0.13.0. FastAPI 0.165.0, Starlette 1.10.0, Uvicorn 0.54.0, Pydantic 2.14.4 and Pydantic Settings 2.16.3. |
| Database libraries | SQLAlchemy 2.1.9, Alembic 1.20.1, Psycopg 3.3.9 and pgvector Python 0.5.1. PostgreSQL client 18.3 was observed. The listener's authenticated server version and extensions were not verified. |
| Backend checks | pytest 9.2.0, Ruff 0.17.6, mypy 1.20.2 and httpx 0.29.0. |
| Android build | Gradle 8.13, AGP 8.13.2, Kotlin and Compose compiler 2.2.21, Compose BOM 2025.12.01, Activity Compose 1.11.0 and Navigation Compose 2.9.5. Development compile and target SDK 36 and min SDK 26. |
| Android local tools | Temurin JDK 17.0.21.1+2, Android SDK Platform 36 revision 2, Build Tools 35.0.0, Command-line Tools 23.0 and Platform Tools 37.0.3. |

The installed Python 3.11 runtime was used for foundation verification while the earlier Python 3.14 evaluation remains open. Android pins were selected as a reversible candidate within documented AGP bounds. The foundation did not resolve commercial, legal, retention, provider or supported-device decisions. The initial ESLint preset had dependencies that did not declare support for ESLint 10. The final lint setup uses compatible Next, TypeScript and React Hooks rules directly. [AGP compatibility](https://developer.android.com/build/releases/agp-8-13-0-release-notes) · [ESLint version support](https://eslint.org/version-support/)

## Verification performed

The Android follow-up uses a project-local toolchain in `local-data/android-toolchain`, with the SDK location in the ignored `apps/android/local.properties`. Temurin JDK 17.0.21.1+2, Gradle 8.13, Android SDK Platform 36 revision 2 and Build Tools 35.0.0 were downloaded from their official sources and checked against the published checksums. The Android SDK Command-line Tools 23.0 repository library recorded and verified `android-sdk-license` from Google's package metadata for the two requested SDK packages. `java`, `javac` and the Gradle wrapper reported JDK 17.0.21.1. The toolchain uses shell-scoped environment variables. [Adoptium downloads](https://adoptium.net/temurin/releases/?version=17) · [Android SDK tools and licenses](https://developer.android.com/tools/sdkmanager)

| Check | Command or method | Observed result |
| --- | --- | --- |
| Web dependency installation | In `apps/web`, `npm.cmd ci --no-fund --no-audit` | Passed. The npm lock file reproduced the installed tree. npm listed optional Sharp-related packages as extraneous on Windows. |
| Web static checks and build | `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` | Passed. Route types generated, lint exited cleanly, 2 environment tests passed and production build generated the two informational routes and a not-found page. |
| Browser and development startup | `$env:PLAYWRIGHT_CHANNEL='chrome'`, then `npm.cmd run test:e2e` | Passed, 2 tests. The runner started its own loopback dev server. Tested navigation, 404 recovery, mobile overflow and Urdu direction. Reviewed desktop and mobile screenshots. |
| Backend dependency installation | `uv pip sync --offline --python .venv\Scripts\python.exe --require-hashes requirements-dev.lock`, `uv pip install --offline --python .venv\Scripts\python.exe --no-deps --editable .`, `uv pip check --python .venv\Scripts\python.exe` | Passed with cached packages and 40 installed packages checked for compatibility. uv copied files across drives after its hardlink attempt. |
| Backend quality and migration inventory | `.venv\Scripts\python.exe -m ruff check .`, `-m ruff format --check .`, `-m mypy`, `-m pytest`, `-m alembic heads` | Passed. 10 tests passed with the Starlette test-client deprecation warning. Alembic reported an empty revision graph. |
| FastAPI start, live responses and shutdown | In `backend`, `.venv\Scripts\python.exe -m companion_api`, followed by loopback HTTP requests | `/v1/health` 200, `/v1/ready` 503 with database unconfigured, `/docs` 200, `/openapi.json` 200 and an unknown route 404. Verified request IDs, no-store headers and both OpenAPI paths. Ctrl+C produced the application shutdown log. |
| Authenticated database probe | `pg_isready -h 127.0.0.1 -p 5432`, `psql --no-password -h 127.0.0.1 -U postgres -d postgres -c 'SELECT version();'`, `.venv\Scripts\python.exe -m companion_api.db.check` | Listener accepted connections, psql required a password, and the project probe exited 2 with `not_configured`. Authenticated reads and extension status are unverified. No DDL was run. |
| Android wrapper and initial source checks | Official wrapper JAR SHA-256 comparison, XML parsing and resource key comparison | Wrapper digest matched Gradle's published checksum. The four original XML files parsed, 10 English/Urdu keys matched and the manifest requested no feature permissions. |
| Android compilation and debug tasks | In `apps/android`, `.\gradlew.bat --version`, then `.\gradlew.bat --offline --console=plain --max-workers=4 testDebugUnitTest lintDebug assembleDebug` | Passed. The final run exited 0 in 13 seconds with 26 tasks executed and 29 up to date. The JVM test task ran with 1 passed, 0 failures and 0 skipped. Lint reported 0 errors and 2 dependency-update advisories. `assembleDebug` produced the debug APK. |
| Android APK verification | Build Tools 35.0.0 `apksigner.bat verify --verbose app-debug.apk` and `aapt2.exe dump badging app-debug.apk` | Signature Scheme v2 verified with one signer. Package `com.ailearningcompanion.foundation.debug`, version `0.1.0`, compile and target SDK 36. |
| Android device instrumentation | `connectedDebugAndroidTest` | Not run. The follow-up covered Gradle JVM tests, lint and debug APK assembly. |
| Docker configuration | `docker compose -f deploy/local/compose.yaml config --quiet` with a temporary validation-only value, then `docker version --format '{{json .Server}}'` | Compose configuration parsed. Docker returned a null server and an unavailable engine named pipe. Container execution was not attempted. |
| Combined check | `$env:PLAYWRIGHT_CHANNEL='chrome'` then `powershell -NoProfile -File scripts/check.ps1 -Build -Browser` | Exited 0 with backend and Web checks. The Android command was exercised separately as shown above. |

The initial Android run was blocked by missing Java and SDK tooling. After setup, lint flagged the Windows SDK path in `local.properties`, the missing launcher icon and missing version-specific backup rules. The follow-up corrected the path escaping and added the launcher and backup resources within the existing disabled-backup policy. Lint's two remaining advisories are for Activity Compose 1.11.0 and Navigation Compose 2.9.5. Their tested pins were retained. A prior full debug run packaged the AndroidX graphics path library without stripping its debug symbols.

Local Android evidence is available in `local-data/android-toolchain/gradle-verification-confirmed.log`, `apps/android/app/build/reports/lint-results-debug.html` and `apps/android/app/build/test-results/testDebugUnitTest/`. The APK at `apps/android/app/build/outputs/apk/debug/app-debug.apk` is 12,453,903 bytes with SHA-256 `0BEA12F55785AE97A20069D7200D15040DC2A6A5AA1500814C970482C5A8CF47`. The toolchain, generated results and APK are Git-ignored.

The initial repository review checked 1,752 local Markdown file targets with zero missing targets. The public templates remained visible to Git and local environment files and generated outputs were ignored. A targeted scan found no private key or common credential signatures in the reviewed text files. Git remains on an unborn `main`, with no staged files or remotes. The file list below identifies this phase's deliverables and modifications directly.

## Scope and handoff

The routes and interfaces are limited to the foundation. Product workflows, business tables and revisions, production services and Phase 4 were outside the assigned scope and were not started. Phase 3 is ready for user review. [Local development](../Development-Planning/LOCAL_DEVELOPMENT.md)

## Created and modified files

Existing files amended: `AGENTS.md`, `README.md`, `DOCUMENTATION_INDEX.md`, `Development-Planning/PROJECT_ORGANIZATION_RULES.md` and `.gitignore`. The README, project instructions, index and organization rules received scope and setup additions. Git ignore now excludes Next's generated route declarations.

The following 72 files are phase deliverables. The Android follow-up changed the manifest, both Phase 3 reports and the local setup and implementation notes. It added the three Android resources listed below. Local SDK configuration, toolchain, dependency caches, builds, browser screenshots and generated Next declarations are ignored.

- [Development-Planning/LOCAL_DEVELOPMENT.md](../Development-Planning/LOCAL_DEVELOPMENT.md)
- [Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md](../Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md)
- [Reports/PHASE_03_COMPLETION_REPORT.md](../Reports/PHASE_03_COMPLETION_REPORT.md)
- [Reports/PHASE_03_OPEN_ISSUES.md](../Reports/PHASE_03_OPEN_ISSUES.md)
- [apps/android/app/build.gradle.kts](../apps/android/app/build.gradle.kts)
- [apps/android/app/src/androidTest/java/com/ailearningcompanion/foundation/FoundationNavigationTest.kt](../apps/android/app/src/androidTest/java/com/ailearningcompanion/foundation/FoundationNavigationTest.kt)
- [apps/android/app/src/main/AndroidManifest.xml](../apps/android/app/src/main/AndroidManifest.xml)
- [apps/android/app/src/main/java/com/ailearningcompanion/foundation/CompanionApplication.kt](../apps/android/app/src/main/java/com/ailearningcompanion/foundation/CompanionApplication.kt)
- [apps/android/app/src/main/java/com/ailearningcompanion/foundation/CompanionTheme.kt](../apps/android/app/src/main/java/com/ailearningcompanion/foundation/CompanionTheme.kt)
- [apps/android/app/src/main/java/com/ailearningcompanion/foundation/MainActivity.kt](../apps/android/app/src/main/java/com/ailearningcompanion/foundation/MainActivity.kt)
- [apps/android/app/src/main/res/drawable/ic_foundation_launcher.xml](../apps/android/app/src/main/res/drawable/ic_foundation_launcher.xml)
- [apps/android/app/src/main/res/values-ur/strings.xml](../apps/android/app/src/main/res/values-ur/strings.xml)
- [apps/android/app/src/main/res/values/strings.xml](../apps/android/app/src/main/res/values/strings.xml)
- [apps/android/app/src/main/res/values/styles.xml](../apps/android/app/src/main/res/values/styles.xml)
- [apps/android/app/src/main/res/xml/backup_rules.xml](../apps/android/app/src/main/res/xml/backup_rules.xml)
- [apps/android/app/src/main/res/xml/data_extraction_rules.xml](../apps/android/app/src/main/res/xml/data_extraction_rules.xml)
- [apps/android/app/src/test/java/com/ailearningcompanion/foundation/FoundationRouteTest.kt](../apps/android/app/src/test/java/com/ailearningcompanion/foundation/FoundationRouteTest.kt)
- [apps/android/build.gradle.kts](../apps/android/build.gradle.kts)
- [apps/android/gradle.properties](../apps/android/gradle.properties)
- [apps/android/gradle/wrapper/gradle-wrapper.jar](../apps/android/gradle/wrapper/gradle-wrapper.jar)
- [apps/android/gradle/wrapper/gradle-wrapper.properties](../apps/android/gradle/wrapper/gradle-wrapper.properties)
- [apps/android/gradlew](../apps/android/gradlew)
- [apps/android/gradlew.bat](../apps/android/gradlew.bat)
- [apps/android/settings.gradle.kts](../apps/android/settings.gradle.kts)
- [apps/web/.env.example](../apps/web/.env.example)
- [apps/web/AGENTS.md](../apps/web/AGENTS.md)
- [apps/web/eslint.config.mjs](../apps/web/eslint.config.mjs)
- [apps/web/next.config.ts](../apps/web/next.config.ts)
- [apps/web/package-lock.json](../apps/web/package-lock.json)
- [apps/web/package.json](../apps/web/package.json)
- [apps/web/playwright.config.ts](../apps/web/playwright.config.ts)
- [apps/web/postcss.config.mjs](../apps/web/postcss.config.mjs)
- [apps/web/src/app/error.tsx](../apps/web/src/app/error.tsx)
- [apps/web/src/app/foundation/page.tsx](../apps/web/src/app/foundation/page.tsx)
- [apps/web/src/app/global-error.tsx](../apps/web/src/app/global-error.tsx)
- [apps/web/src/app/globals.css](../apps/web/src/app/globals.css)
- [apps/web/src/app/layout.tsx](../apps/web/src/app/layout.tsx)
- [apps/web/src/app/not-found.tsx](../apps/web/src/app/not-found.tsx)
- [apps/web/src/app/page.tsx](../apps/web/src/app/page.tsx)
- [apps/web/src/lib/environment.ts](../apps/web/src/lib/environment.ts)
- [apps/web/tests/browser/foundation.spec.ts](../apps/web/tests/browser/foundation.spec.ts)
- [apps/web/tests/env.test.ts](../apps/web/tests/env.test.ts)
- [apps/web/tsconfig.json](../apps/web/tsconfig.json)
- [backend/.env.example](../backend/.env.example)
- [backend/alembic.ini](../backend/alembic.ini)
- [backend/migrations/env.py](../backend/migrations/env.py)
- [backend/migrations/script.py.mako](../backend/migrations/script.py.mako)
- [backend/migrations/versions/README.md](../backend/migrations/versions/README.md)
- [backend/pyproject.toml](../backend/pyproject.toml)
- [backend/requirements-dev.lock](../backend/requirements-dev.lock)
- [backend/src/companion_api/__init__.py](../backend/src/companion_api/__init__.py)
- [backend/src/companion_api/__main__.py](../backend/src/companion_api/__main__.py)
- [backend/src/companion_api/api/__init__.py](../backend/src/companion_api/api/__init__.py)
- [backend/src/companion_api/api/v1/__init__.py](../backend/src/companion_api/api/v1/__init__.py)
- [backend/src/companion_api/api/v1/health.py](../backend/src/companion_api/api/v1/health.py)
- [backend/src/companion_api/core/__init__.py](../backend/src/companion_api/core/__init__.py)
- [backend/src/companion_api/core/config.py](../backend/src/companion_api/core/config.py)
- [backend/src/companion_api/core/logging.py](../backend/src/companion_api/core/logging.py)
- [backend/src/companion_api/db/__init__.py](../backend/src/companion_api/db/__init__.py)
- [backend/src/companion_api/db/base.py](../backend/src/companion_api/db/base.py)
- [backend/src/companion_api/db/check.py](../backend/src/companion_api/db/check.py)
- [backend/src/companion_api/db/session.py](../backend/src/companion_api/db/session.py)
- [backend/src/companion_api/main.py](../backend/src/companion_api/main.py)
- [backend/src/companion_api/modules/README.md](../backend/src/companion_api/modules/README.md)
- [backend/tests/test_foundation.py](../backend/tests/test_foundation.py)
- [contracts/README.md](../contracts/README.md)
- [contracts/openapi.foundation.json](../contracts/openapi.foundation.json)
- [deploy/local/.env.example](../deploy/local/.env.example)
- [deploy/local/compose.yaml](../deploy/local/compose.yaml)
- [scripts/check.ps1](../scripts/check.ps1)
- [scripts/export_openapi.py](../scripts/export_openapi.py)
- [tests/README.md](../tests/README.md)
