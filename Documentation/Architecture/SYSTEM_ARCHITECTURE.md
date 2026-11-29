# System architecture

Status: recommended design for review; 2026-11-24. Approved stack direction is preserved. Exact dependency pins require Phase 1 compatibility evidence, not an assumption that latest versions interoperate. See [requirements](../Product-Blueprint/PRODUCT_REQUIREMENTS.md).

## Boundaries and deployment

```mermaid
flowchart LR
  A[Android: Kotlin, Room, private audio files] -->|REST and resumable objects| B[FastAPI modular monolith]
  W[Web: Next.js, React, IndexedDB] -->|REST| B
  B --> P[(PostgreSQL and pgvector)]
  B --> O[(Private S3-compatible objects)]
  B --> R[(Redis queue/cache)]
  R --> J[Background workers: same backend modules]
  J --> P
  J --> O
  J --> I[Provider adapters: ASR, generation, embeddings]
  B --> U[OIDC identity provider]
```

Clients own local capture and outboxes; server owns shared authorization, canonical revisions and metering. Backend modules: identity, workspace/access, courses/sessions, media/uploads, notes, AI orchestration/retrieval, sync, lifecycle/export, billing and administration. Modules call explicit service interfaces and own their tables logically; one transactional database initially. Workers run the same domain package as separate processes for resource isolation, not independent microservices. Next.js handles UI and a thin session proxy where useful; domain authorization remains in FastAPI.

REST is authoritative. Poll job status initially; optional authenticated WebSocket event notifications carry IDs/status only and always refetch authoritative state. Durable SQL outbox publishes work after transactions. Redis loss must not lose job truth; a reconciler republishes queued jobs and reclaims expired leases. Media goes directly to restricted signed upload targets, then server verifies it; clients cannot choose arbitrary object keys or mark verification complete.

## Architecture decisions

| Decision | Recommendation and reason | Alternative/tradeoff |
| --- | --- | --- |
| Native Android | Kotlin, Room and foreground mic capture; direct lifecycle/storage control | Cross-platform UI reduces duplication but adds capture/plugin risk |
| Web | Next.js/React/TypeScript with client-only IndexedDB boundary | Pure SPA simpler hosting; Next.js supports public/account surfaces and routing |
| Backend | FastAPI modular monolith; typed validation and async I/O | Microservices add distributed transaction/operations cost before evidence |
| Database/search | PostgreSQL with pgvector and initial full-text/lexical search | Separate vector database only after measured scale/filtering limits |
| Jobs | Celery with Redis initially, durable SQL job/outbox/lease ledger | Managed queues offer durability but add cloud coupling; Redis alone is insufficient |
| Objects | Private S3-compatible storage; checksum-verified resumable transfer | Database blobs increase backups and query-store pressure |
| Identity | Managed standards-based OIDC preferred; authorization stays local | Self-managed passwords add recovery/MFA/security burden |
| AI | One approved provider initially, separate ASR/LLM/embedding adapters | Multi-provider launch increases evaluation/cost complexity |
| Encryption | Server-readable processing under strict access; encrypted transport/storage | End-to-end encryption conflicts with default cloud processing; do not claim it |

## Stable-version and compatibility review

Official sources checked on 2026-11-24. This is a candidate register, not a lockfile. Patch selection must include current security advisories, supported runtime ranges, licensing and target-host availability.

| Component | Observed/candidate | Freeze evidence |
| --- | --- | --- |
| Kotlin/Room | Kotlin 2.4.21; Room stable 2.8.5 | Verify Kotlin/KSP/Compose/AGP/Gradle/JDK combination on chosen SDK; Android min API 26 is proposed |
| Web | Next.js 16.4 line; React 19.3 | Supported Node LTS, exact TypeScript and React peer ranges; SSR/offline build; patched release |
| Python | Current downloads include 3.15.2; recommend evaluate 3.14 supported line first for worker/native libraries | FastAPI/Pydantic/SQL driver/Celery/PDF library wheels and CI compatibility; choose supported runtime from actual matrix |
| FastAPI | Official release notes reviewed; exact stable patch intentionally unfrozen | Runtime/dependency/security checks in milestone A |
| PostgreSQL | 19.0 current; recommend supported 18 line for initial deployment unless host/extension tests favor 19 | Managed host support, pgvector, backup/restore, migrations |
| pgvector | Official installation references 0.8.7, Postgres 13+ | Exact supported extension build on selected managed PostgreSQL; dimension/index benchmark |
| Celery/Redis | Stable Celery docs report 5.7; Redis version unfrozen | Broker/worker compatibility, retries, ACL/TLS, license/host review |
| S3-compatible | Product not chosen | Multipart/checksum/lifecycle/encryption/signing conformance tests |

Sources: [Kotlin releases](https://kotlinlang.org/docs/releases.html), [Room releases](https://developer.android.com/jetpack/androidx/releases/room), [Next.js 16.4](https://nextjs.org/blog/next-16-4), [React versions](https://react.dev/versions), [Python downloads](https://www.python.org/downloads/), [FastAPI release notes](https://fastapi.tiangolo.com/release-notes/), [PostgreSQL policy](https://www.postgresql.org/support/versioning/), [pgvector](https://github.com/pgvector/pgvector), [Celery tasks](https://docs.celeryq.dev/en/stable/userguide/tasks.html). These observations do not certify joint compatibility.

## Operations and growth

Separate development, staging and production identities, buckets, keys and databases. Start in one approved region with managed PostgreSQL backups/PITR, private networking and managed object storage. Never replicate to another jurisdiction implicitly. Infrastructure implementation waits for approval. CPU-limited parsing, ASR and generation queues have separate concurrency budgets. Rate-limit per account/workspace/provider; use circuit breakers and explicit retry budgets. API success must not await long AI work.

Scale stateless API replicas, then worker pools and database indexes based on measurement. Partition large segment/change tables only when justified. Use transaction-scoped tenant context and row-level security as defense in depth. No cache may widen permissions. Observability covers correlation IDs, queue age, segment commit failures, upload verification errors, deletion lag, retrieval denials, AI cost and recovery results without raw content. Proposed operational objectives and restore drills live in [quality](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md).

Provider and cloud choice, region, age policy, licensing and budgets remain [decision gates](../../PRE_DEVELOPMENT_REPORT.md). [API](API_SPECIFICATION.md), [schema](../Database-Design/DATABASE_SCHEMA.md) and [sync](OFFLINE_AND_SYNC.md) refine the contracts.
