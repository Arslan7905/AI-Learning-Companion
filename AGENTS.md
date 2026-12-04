# Project-wide Codex instructions

## Project understanding and authority

AI Learning Companion is a complete SaaS for international users, with Student and Professional Modes. Initial platforms: Android and Web. Initial languages: English and Urdu, including RTL/mixed-language handling. iOS comes later. Read actual specifications before work: [index](DOCUMENTATION_INDEX.md), [master product instructions](PRE_DEVELOPMENT_INSTRUCTIONS.md), [pre-development report](PRE_DEVELOPMENT_REPORT.md) and [permanent development instructions](Development-Planning/Instructions/instructions.md).

The current user assignment is [phase1.md](phase1.md), **Phase 1 of 29: Codex Development Environment**. Only preparation is authorized. Do not implement application functionality or source-code modules, authentication, database schemas/migrations, APIs, recording, transcription, AI, payments or screens. Stop after the completion report for user review. Do not start Phase 2.

The preserved six-phase product roadmap has a different Phase 1 (Foundation and Recording). It is not authorized by this environment assignment. Preserve both documents, identify scope by exact title/file and do not invent the missing 29-phase mapping. The latest explicit user instruction determines authorized work; historical stage statements do not authorize a broader phase. Report material conflicts before dependent work.

## Approved architecture

Follow [system architecture](Documentation/Architecture/SYSTEM_ARCHITECTURE.md), [AI architecture](Documentation/Architecture/AI_ARCHITECTURE.md), [offline/sync](Documentation/Architecture/OFFLINE_AND_SYNC.md), [schema](Documentation/Database-Design/DATABASE_SCHEMA.md) and [security](Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md). Do not independently replace languages, frameworks, databases, AI, storage or authentication strategy. Recommendations and unselected vendors are not frozen implementation decisions. Ask for approval for major architecture changes; document rationale and consequences.

## Development discipline

- Work only on the explicitly approved phase; never implement future-phase features early or advance without review and approval.
- Inspect existing code, documentation, Git status and applicable nested instructions before editing. Preserve functionality and user changes. Never discard, delete or rename files without authorization.
- Do not invent requirements. Seek clarification for undocumented decisions materially affecting architecture, cost, privacy, security or user experience; continue independent authorized work where possible. Do not make irreversible decisions without approval.
- Avoid unnecessary dependencies and duplicated functionality; keep code modular, maintainable and clearly named. Use organization/workflow rules linked below. Proposed folder names are not permission to scaffold them now.
- Do not install/upgrade software, change global configuration, provision paid/cloud services, publish repositories or transfer private files merely to satisfy a checklist. Respect task-specific authorization and document gaps.
- Never invent Git identity. Inspect changes before staging; do not automatically commit all files or commit unrelated user changes. No initial commit was authorized in the current assignment.

## Quality and data integrity

Handle errors explicitly and log only safe operational metadata. Write appropriate tests and run relevant checks before reporting completion. Preserve recordings, independent source-retention controls, immutable note history and conflict copies. Follow migration discipline and preserve existing data. Record architectural decisions and update technical documentation when behavior changes. Required tests cannot be skipped to save time; unexecuted checks are unverified, never passed. Use [quality workflow](Development-Planning/QUALITY_AND_TESTING_WORKFLOW.md) and its canonical testing strategy.

## Privacy and security

Never commit secrets, expose API keys or log passwords/tokens/sensitive user content. Recordings and learning materials are private by default. Do not enable model training without explicit informed user consent and approved provider controls. Follow encryption, authorization, tenant/lecture isolation, deletion/export, consent and privacy-minimized logging requirements. Secrets belong in ignored local configuration or managed secret storage, never tracked templates. Do not send project or user materials to external services without applicable authorization.

## Reporting and approval

At every phase handoff report completed tasks; every created/modified file; introduced technologies/dependencies; checks actually performed and results; known problems; unresolved decisions; postponed work; and confirmation no future phase began. Link evidence without exposing secrets. A phase is not complete just because files/code were written. If important requirements remain unverified, use PARTIALLY COMPLETED or BLOCKED as appropriate.

User review and approval are required before the next phase. Stop after the assigned phase. For this environment assignment use [completion report](Reports/PHASE_01_COMPLETION_REPORT.md).

## Working references

[Organization rules](Development-Planning/PROJECT_ORGANIZATION_RULES.md), [development workflow](Development-Planning/DEVELOPMENT_WORKFLOW.md), [environment strategy](Development-Planning/ENVIRONMENT_STRATEGY.md), [environment audit](Reports/PHASE_01_ENVIRONMENT_AUDIT.md). These operational supplements do not replace the preserved product documents or broaden current authorization.


## Phase 03 — Current authorized assignment (2026-11-27)

The user explicitly assigned [phase3.md](phase3.md), Project Foundation, detailed phase 3 of 29. Its foundation implementation authorization supersedes historical Phase 1/2 preparation-only stage restrictions above for this task. Product requirements, privacy/security, preservation, testing/reporting and phase-approval rules still apply.

Authorized scope: Next.js/React/TypeScript/Tailwind foundation; Kotlin/Compose Android scaffold; FastAPI configuration/lifecycle/error/health foundation; PostgreSQL session/migration integration without business tables; local config/tests/setup documentation. Follow [local development](Development-Planning/LOCAL_DEVELOPMENT.md) and [implementation notes](Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md). No authentication, workspace/course/lecture functions, recording/transcription/PDF/AI/study/chat/sync/collaboration/billing, production deployment or Phase 4 is authorized. Do not treat dependency pins, local ports or development namespace as approval of unresolved product policy. Do not install/upgrade system software; record missing Android/Docker tooling accurately.

The user chose to leave authenticated PostgreSQL verification unverified. Do not guess credentials, reconfigure existing Windows databases or create business schemas/extensions. Report actual checks and blockers in [Phase 03 completion](Reports/PHASE_03_COMPLETION_REPORT.md) and [open issues](Reports/PHASE_03_OPEN_ISSUES.md). Stop after this phase for explicit user review/approval; no staging/commit/publishing was requested.

## Phase 04 — Current authorized assignment (2026-11-29)

The user assigned [phase4.md](phase4.md) and approved development-only Keycloak OIDC with test accounts. The approval covers account sessions, approved preferences, private workspace management, and isolated local verification on the Phase 3 stack. It supersedes earlier phase scope restrictions for this assignment. Use separate Web and Android clients, Secure HTTP-only Web cookies, Android Authorization Code with PKCE and protected storage, and server-owned authorization. Keep all local provider values and secrets in ignored files. [Phase 04 setup and decision](Development-Planning/PHASE_04_LOCAL_IDENTITY.md)

Production identity, public registration, verification, recovery, lost-factor handling, editable identity fields and temporary guest capture remain unresolved. Preserve existing databases and use isolated development data. Explain any system-wide dependency changes before proceeding with them. Stop after the [Phase 04 completion review](Reports/PHASE_04_COMPLETION_REPORT.md) and await approval. Phase 5 is outside this assignment.

## Phase 05 — Current authorized assignment (2026-11-29)

The user assigned [phase5.md](phase5.md), Course and Lecture Management. Reuse the existing Phase 4 account, workspace, and private Keycloak development setup. Implement and verify course and lecture metadata and organization in Web, Android and FastAPI with an additive PostgreSQL migration. OD-07 remains open for recovery, purge and retention timing. Keep test data isolated and stop at the [Phase 05 completion report](Reports/PHASE_05_COMPLETION_REPORT.md) for review. Phase 6 is outside this assignment.
