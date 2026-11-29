# AI Learning Companion

An international AI learning and productivity companion for Student Mode and Professional Mode. Initial platforms are native Android and Web, with English and Urdu; iOS is planned later.

Current assignment is development-only account and private workspace management. See [Phase 04 local setup](Development-Planning/PHASE_04_LOCAL_IDENTITY.md) and the [Phase 04 completion report](Reports/PHASE_04_COMPLETION_REPORT.md) for the test-account environment and verification.

## Current assignment and phase naming

The user-assigned [phase1.md](phase1.md) is **Phase 1 of 29: Codex Development Environment**. It authorizes preparation only. The preserved [six-phase roadmap](Development-Planning/DEVELOPMENT_ROADMAP.md) describes broader product delivery phases, including a different “Phase 1 — Foundation and Recording.” These are separate numbering schemes; this assignment does not authorize that implementation plan. No 29-phase mapping has been supplied beyond this assignment. Future work requires an explicit scope/file and user approval.

## Documentation and working rules

- Start with [AGENTS.md](AGENTS.md), the [documentation index](DOCUMENTATION_INDEX.md) and [pre-development report](PRE_DEVELOPMENT_REPORT.md).
- Read the [environment audit](Reports/PHASE_01_ENVIRONMENT_AUDIT.md) and [Phase 1 completion report](Reports/PHASE_01_COMPLETION_REPORT.md) for verified tools, limitations and readiness.
- Follow [development workflow](Development-Planning/DEVELOPMENT_WORKFLOW.md), [organization rules](Development-Planning/PROJECT_ORGANIZATION_RULES.md), [environment strategy](Development-Planning/ENVIRONMENT_STRATEGY.md) and [quality workflow](Development-Planning/QUALITY_AND_TESTING_WORKFLOW.md).
- Preserve existing documentation and data. Never commit secrets, upload private materials or publish this repository without authorization. Do not introduce unapproved architecture or dependencies.
- Complete only the assigned phase, execute applicable validation, report unverified work honestly and stop for review. No later phase begins automatically.

## Technology direction

The [architecture](Documentation/Architecture/SYSTEM_ARCHITECTURE.md) recommends Kotlin/Room on Android; Next.js/React/TypeScript/IndexedDB on Web; Python/FastAPI as a modular monolith; PostgreSQL/pgvector, Redis/Celery and S3-compatible storage. AI integrations use provider adapters and source-grounded retrieval. Exact dependency combinations, providers and production decisions remain review gates. Environment preparation neither freezes new versions nor provisions these services.

The root `.env.example` contains blank future setting placeholders only. `.editorconfig` guides future edits; existing documents have not been reformatted. Git is local; no remote repository, commit or publishing is part of this preparation.


## Phase 03 — Project Foundation (2026-11-27)

The latest explicit assignment [phase3.md](phase3.md) now authorizes foundations for Web, native Android and FastAPI/PostgreSQL integration. Earlier preparation-stage statements above are preserved as history and do not override this assignment. No product features, production deployment or later phase are authorized.

Source is separated into apps/web, apps/android and backend, with contracts, scripts, tests and optional deploy/local configuration. Read [local development](Development-Planning/LOCAL_DEVELOPMENT.md) for actual setup/start/test commands and [foundation implementation notes](Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md) for reversible technology choices. The [Phase 03 completion report](Reports/PHASE_03_COMPLETION_REPORT.md) and [open issues](Reports/PHASE_03_OPEN_ISSUES.md) distinguish passing checks, declared scaffolds and environment blockers. Android compilation/database runtime must not be inferred from source presence.

Web contains a truthful foundation preview and informational navigation; backend exposes only liveness/readiness and local documentation. No accounts, workspace/course functions, recording, transcription, AI, synchronization, payments or business tables exist. Local servers bind loopback, no secrets are supplied, and no remote/commit/deployment is created. Stop for Phase 3 review before any Phase 4 work.
