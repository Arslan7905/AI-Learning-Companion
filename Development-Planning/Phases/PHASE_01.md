# Phase 1 — Foundation and Recording

Status: planned; user approval required before execution. PR-01–04,09–14,16 foundations. Read [roadmap](../DEVELOPMENT_ROADMAP.md), [architecture](../../Documentation/Architecture/SYSTEM_ARCHITECTURE.md), [sync](../../Documentation/Architecture/OFFLINE_AND_SYNC.md) and [quality](../Testing-Strategy/TESTING_AND_QUALITY.md).

## 1. Objective

Deliver a private recording alpha that captures and recovers local Android audio, synchronizes safely, and establishes the Web/account/course foundation without building later AI features.

## 2. Scope

Three independently reviewable milestones, executed sequentially after phase authorization. Keep the alpha narrow: private ownership and English/Urdu UI/settings; collaborative grants have interfaces but no invitation feature yet.

## 3. Features to implement

**A — Foundation:** freeze supported runtime/library matrix and minimum SDK; establish identity/session flow, private workspace, course/lecture metadata and mandatory course languages. Implement universal mode-aware dashboard shell, sidebar/bottom navigation, error/status conventions and local schema/outbox foundation. Define grant predicates, deletion/export and job ledger contracts. No actual professional intelligence or chat yet; inactive features must not imply availability.

**B — Local Android recording:** prominent setup, consent/permission preflight, independently recoverable segment capture, pause/stop/interruption handling, review/playback/export/discard and crash scanning. Add temporary guest buffer/account claim, secure local storage and capability-probed offline ASR interface; display unsupported/pending states instead of implementing an unvalidated multilingual engine. Complete local device fault matrix before cloud integration masks capture failures.

**C — Cloud sync and Web foundation:** authenticated metadata sync, checksum-resumable audio upload, durable outbox/job reconciliation, safe conflict UI, deletion tombstones/export and account deletion foundation. Web supports account/course/library and reviewed browser capture with explicit durability limitations; do not claim native background parity. Exercise guest conversion and account switching without data mixing.

## 4. Technical requirements

Kotlin/Room/private files; Next.js/TypeScript/IndexedDB boundary; FastAPI modular monolith; PostgreSQL; restricted S3 objects; Redis/Celery only where background work is needed. Milestone A compatibility proof includes clean build, database/local migration smoke test and dependency/security/license review; exact pins go in architecture. Implement SQL-backed job/outbox state rather than Redis-only truth. Use UUID/revision/idempotency contracts from [API](../../Documentation/Architecture/API_SPECIFICATION.md); no early AI provider keys in clients.

## 5. Dependencies

Approval of documentation and Phase 1; identity choice, cloud test environment/region, guest temporary retention, minimum SDK and local encryption approach resolved in A before dependent implementation. Age/legal notices approved before real-user signup; local synthetic capture testing can precede launch decisions. No production provisioning or spend is implied by phase planning.

## 6. Expected deliverables

Reviewed A/B/C increments, API contract, versioned schemas/migrations, Android private alpha and Web shell/capture capability matrix, recovery/sync test evidence, deployment/runbook drafts and known limits. Provide per-milestone demo instructions and rollback/data-preservation plan.

## 7. Testing requirements

Run phase-relevant unit, SQL/object integration, API/auth, Web navigation, RTL/accessibility, physical Android long-session/interruption tests, sync replay/drop/conflicts and delete/export checksum tests. Inject Redis loss and verify jobs reconcile. Test local keys/account separation and guest expiration/claim replay. See quality gates 1–3,7–8.

## 8. Security requirements

Private-by-default scope, OIDC PKCE/session revocation, encrypted transport/storage, protected local keys, secret-free clients/logs, signed object URLs and secure upload validation. Recording acknowledgement is not legal consent certification. No model-training integration or cloud speech dispatch in this phase.

## 9. Acceptance criteria

- A: create account/private workspace/course with required language; cross-user ID requests denied; English/Urdu navigation works.
- B: all committed segments recover checksum-identically across required failures; review appears before any cloud processing; unsupported ASR is explicit; guest cannot persist to cloud without account claim.
- C: interrupted transfer resumes verified parts; duplicate pushes produce one entity; conflicts retain drafts; stale device cannot resurrect deletion; export/delete and secure logout work; browser limits documented.
- No unsupported assertion that recording survives every OS/hardware event. All mandatory tests run and evidence linked; blockers remain open rather than declared passed.

## 10. Definition of done

A/B/C reviewed, acceptance met on named devices/browsers, migrations/restore and privacy checks passed, required documentation updated, incomplete items disclosed, and user reviews phase report. Stop for Phase 2 approval.

## 11. Explicitly outside phase

Cloud transcription/generation, PDF pipeline, editable AI notes, RAG/chat, study tools, professional outputs, multi-user invitations, payments, advanced vision and iOS.

## 12. Documentation to update

System architecture compatibility/decisions, API, schema, sync, lifecycle, security, design/screens, quality evidence, roadmap and central decision register in [report](../../PRE_DEVELOPMENT_REPORT.md). Preserve original master instructions.
