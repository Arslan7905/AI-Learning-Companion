# Project organization rules

Scope: [environment-preparation assignment](../phase1.md), 2026-11-24. This supplement defines future locations without creating source folders or changing architecture. Existing documentation is preserved. See [architecture](../Documentation/Architecture/SYSTEM_ARCHITECTURE.md) and [workflow](DEVELOPMENT_WORKFLOW.md).

## Existing organization and structural decision

The project is currently one local directory with one newly initialized repository. Product documents define client/backend components but do not approve exact source paths, a package workspace manager or a multi-repository split. Recommend retaining the current single repository with clearly separated client/backend folders, subject to approval when implementation starts. No npm workspace, monorepo orchestration tool, separate repositories, services or scaffolds are introduced now. Do not treat “modular monolith” as a requirement that Android/Web be part of the Python package; it describes backend boundaries.

| Responsibility | Recommended future location; not created now | Rules |
| --- | --- | --- |
| Native Android | `apps/android/` | Kotlin project; reviewed Gradle wrapper, app modules and Room migrations only when authorized |
| Web | `apps/web/` | Next.js/React/TypeScript; client-only IndexedDB boundaries; its own manifests/lockfile when implemented |
| Backend | `backend/` | FastAPI domain modules with shared worker package; no unnecessary microservices |
| Machine-readable API contracts | `contracts/` | Generated/validated OpenAPI/schema artifacts after API authorization; human specification remains in Documentation/Architecture |
| Android tests | `apps/android/` module `src/test/` and `src/androidTest/` | Unit vs device tests, including failure/recovery and RTL |
| Web tests | `apps/web/tests/` | Unit/component/browser tests; no real credentials/content in fixtures |
| Backend tests | `backend/tests/` | Unit/integration/API/database/worker authorization tests |
| Cross-platform journeys/evaluation | `tests/e2e/`, `tests/ai-evaluation/`, `tests/fixtures/` | Consented/synthetic fixtures, provenance and versioned expected outputs; distinguish real device/provider evidence |
| Deployment/operations configuration | `deploy/` | Separate local/test/staging/production values; no credentials; create only in authorized infrastructure work |
| Human technical/product documentation | Existing `Documentation/` | Preserve canonical ownership and approved requirements; update relevant spec for behavior changes |
| Execution rules/plans | Existing `Development-Planning/` and root AGENTS.md | Phase-specific scope and approval; no inferred phase advancement |
| Reports/research/assets | Existing `Reports/`, `Research/`, `Project-Assets/` | Reviewed deliverables and legitimate assets are tracked unless privacy requires otherwise |
| Runtime data and local databases | `local-data/` or component `.local-data/` | Ignored; contains recordings/uploads/SQLite/logs for local testing; never use as test-source fixtures |
| Generated build/test output | Component build directories, coverage/test-results directories | Ignored; reproducible; never mix with source or approved reports |

Exact paths are recommendations, not a major strategy decision made silently. Confirm them before creating application folders and update ignore rules if approved names differ. Future iOS location is not selected here.

## Source, generated files and contracts

Track authored source, migrations, dependency manifests/lockfiles, approved documentation, safe templates and future Gradle wrapper files. Never ignore source migrations, test definitions, canonical API specs or all of Project-Assets/Reports/Research. Generated API contracts may be tracked if reviewed for compatibility; clearly document their source and regeneration command once such tools exist. Do not check generated signed URLs, keys or private captured media into any folder.

No blanket `*.db`, `*.pdf`, `*.json`, `*.zip` or `*.md` ignore is used. Local databases belong in ignored runtime paths; legitimate PDF assets and small reviewed test fixtures remain visible to Git. If a new tool creates artifacts elsewhere, add the narrowest appropriate ignore rule with positive/negative tests. Never use ignore rules as access control or as evidence that tracked history is secret-free.

Naming: descriptive component/domain names, lowercase source directories where ecosystem conventions allow, existing uppercase document names preserved. Files are UTF-8, with future text edits following .editorconfig. Do not mass-format existing documents to normalize line endings. Keep public contracts versioned and component tests near the code they validate; cross-platform tests must name their target devices/environments.

## Current numbering boundary

`phase1.md` is environment preparation in a stated 29-phase sequence; `Development-Planning/Phases/PHASE_01.md` is a broader product implementation phase. Both remain intact. A complete 29-phase mapping is outstanding and must be supplied/approved before using its numbers to infer future scope. No future source directory is created in this assignment.


## Phase 03 — Foundation structure now established

The explicit phase3.md assignment authorizes creation of the previously recommended apps/android, apps/web, backend, contracts, tests, deploy/local and scripts locations. They are one local repository with no package-workspace orchestrator or microservices. Component tests live next to components; cross-component test placement remains described in tests/README.md. This is a reversible implementation of the existing organization recommendation, not a multi-repository strategy change. See [local setup](LOCAL_DEVELOPMENT.md) and [foundation notes](../Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md). Historical preparation-only wording above is preserved, while current scope comes from the latest user assignment.
