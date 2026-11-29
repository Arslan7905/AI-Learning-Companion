# Phase 03 foundation implementation notes

Date: 2026-11-27. Current authority: [phase3.md](../../phase3.md), Project Foundation, detailed phase 3 of 29. The old six broad product phases remain planning context. This implementation note records reversible foundation choices, not product functionality or approval of Phase 2's open policy decisions. [Local development](../../Development-Planning/LOCAL_DEVELOPMENT.md) supplies exact setup/check commands; [completion report](../../Reports/PHASE_03_COMPLETION_REPORT.md) supplies actual evidence.

## Boundaries preserved

One local repository, separated `apps/web`, `apps/android`, `backend`, `contracts`, `deploy/local`, `scripts` and component tests follows the existing organization recommendation. No workspace orchestrator, microservices, new database family, AI provider, authentication vendor or storage strategy introduced. Tailwind and Compose are explicitly permitted by phase3.md. SQLAlchemy/Alembic/Psycopg provide the requested database/session/migration foundation and do not create business models. No Room entities/DAO, recorders, source uploads, cloud synchronization, object storage/Redis/Celery clients, LLM adapters or subscription components are implemented early.

## Web and design

Next.js App Router, React, TypeScript, Tailwind/PostCSS and explicit public-environment parsing. Routes `/` and `/foundation` are foundation pages with truthful availability, proper links, a skip link, English document language and explicitly marked Urdu text; they are not dashboard/auth flows. Page/global error boundaries avoid raw exception content; not-found gives a real return route. Shared visual direction uses existing proposed indigo #4338CA, slate text/surface, simple spacing and system fonts as reversible theme tokens. No new visual system/product decisions are frozen. No external font/image calls, data collection, analytics, uploads or provider requests.

The foundation denies camera/microphone/geolocation in response policy because none is used now. Later authorized recording work must deliberately review that policy. Security headers and no indexing are foundation defaults, not production hardening/access control. There is no authentication: keep the local server bound to loopback.

## Backend lifecycle and errors

FastAPI application factory, lifespan startup/disposal, versioned foundation router, validated component-specific settings and separate liveness/readiness. `/v1/health` reports process live only. `/v1/ready` checks configured PostgreSQL with bounded time and reports 503 for unconfigured/unreachable cases without database names/credentials. Local/test docs expose the two implemented routes only; staging/production docs are disabled. HTTP/validation/unhandled failures produce minimal problem JSON and generated request IDs; request logs omit URLs, bodies, query values, raw exception/provider content. Access URL logging is disabled in the documented entry point. This is not tenant authorization and is not marketed as secure account access.

Async SQLAlchemy engine/session factory is configured without immediate connection, rollback on failing session work and disposal on shutdown. No implicit commit or DDL. Psycopg uses a selector-loop entry point on Windows; the read-only DB probe uses it too. Alembic has an empty revision directory and empty model metadata; no upgrade/revision/extension command is run. pgvector Python package prepares compatibility; read-only availability and enabled checks are separate from enabling the extension. No embedding dimension or product schema is chosen.

## Android scaffold and reversible choices

Kotlin/Compose, Material3 theme, two informational navigation destinations, Application/Activity entry points, English/Urdu resources and a safe retry-view component. No user data/permission prompt/network/storage/recording/database background service is implemented. Manifest disables backup/cleartext and requests no feature permissions. Native font scaling/layout direction are inherited from Compose/platform; no complete localization/accessibility certification is claimed without device tests.

The Android build uses AGP 8.13.2, Gradle 8.13, Kotlin/Compose compiler 2.2.21, Compose BOM 2025.12.01, Activity Compose 1.11.0 and Navigation Compose 2.9.5. The follow-up verified the debug build with project-local JDK 17, SDK 36 and Build Tools 35.0.0. This verifies the selected development combination. Public device support and release testing remain separate decisions. [Android verification results](../../Reports/PHASE_03_COMPLETION_REPORT.md)

Development namespace `com.ailearningcompanion.foundation`, min SDK 26, target/compile 36 and the blank debug endpoint are reversible scaffold settings. Final distribution identity, release signing and store policy remain open. The follow-up installed the authorized toolchain under ignored `local-data` and configured it through shell-scoped variables. The launcher icon and backup rules are part of the Android scaffold. [Local development](../../Development-Planning/LOCAL_DEVELOPMENT.md)

## Versions and decision status

Web package-lock and backend requirements-dev.lock record resolved versions. The completion report lists the tested Android versions and the unverified container runtime. Backend verification used the existing Python 3.11.9, and Web verification used Node 24.14.0. Commercial, legal, retention, age, guest, sharing, app-lock and AI-quality decisions remain open.

Optional local database Compose uses a separate loopback port/named volume; Docker's unavailable engine prevents runtime verification. Existing Windows PostgreSQL is untouched. No production resources/deployment, remote repository, Git commit or secret-bearing local config is created.

## References consulted

[Next.js installation](https://nextjs.org/docs/app/getting-started/installation), [Tailwind PostCSS](https://tailwindcss.com/docs/installation/using-postcss), [AGP 8.13 compatibility](https://developer.android.com/build/releases/agp-8-13-0-release-notes), [Compose compiler/BOM](https://developer.android.com/develop/ui/compose/bom), [SQLAlchemy async](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html) and [Alembic asyncio](https://alembic.sqlalchemy.org/en/latest/cookbook.html#using-asyncio-with-alembic). Registry metadata/dependency resolution supplied actual package versions. Documentation research does not certify host runtime, Android compilation, legal compliance or production fitness. [Open issues](../../Reports/PHASE_03_OPEN_ISSUES.md) identify remaining checks.
