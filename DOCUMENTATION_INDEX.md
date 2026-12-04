# Documentation index

Prepared 2026-11-24 for review. Implementation is not authorized. Read [pre-development report](PRE_DEVELOPMENT_REPORT.md) for validation, risks and decisions, then approve a phase explicitly before development.

## Authority and reading order

The [master instructions](PRE_DEVELOPMENT_INSTRUCTIONS.md) are the preserved user source. Approved decisions there outrank recommendations in this package. All new documents are review drafts; “required” preserves source scope, while “proposed/recommended” identifies a design/default awaiting review. Missing external decisions are gates, not implied approval. Do not resolve contradictions silently; update the owning document and cross-references after approval.

Read product → flows/features → architecture/AI/sync → API/schema/lifecycle/security → design/screens → business/quality → roadmap/selected phase. Canonical ownership prevents repetition: product owns PR IDs; feature specification owns behavior; API owns transport; schema owns integrity; lifecycle owns numeric retention/media limits; security owns access/privacy; quality owns numeric test targets; report owns unresolved decisions. A phase references these rather than substituting different policies.

## Product and experience

| Document | Purpose |
| --- | --- |
| [PRODUCT_REQUIREMENTS](Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md) | Vision, audience, confirmed scope, PR-01–18 traceability and release boundaries |
| [FEATURE_SPECIFICATION](Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md) | Recording/review, languages, outputs, immutable notes, chat, sharing, lifecycle and billing behavior |
| [USER_FLOWS](Documentation/Product-Blueprint/USER_FLOWS.md) | Sequential onboarding, guest claim, capture/recovery, notes, study, professional, sharing and deletion journeys |
| [DESIGN_SYSTEM](Documentation/UI-UX/DESIGN_SYSTEM.md) | Proposed visual tokens, navigation, components, RTL, responsive and accessible interaction |
| [SCREEN_SPECIFICATIONS](Documentation/UI-UX/SCREEN_SPECIFICATIONS.md) | Android/Web screen inventory, states, controls and phase ownership |

## Architecture, data and business

| Document | Purpose |
| --- | --- |
| [SYSTEM_ARCHITECTURE](Documentation/Architecture/SYSTEM_ARCHITECTURE.md) | Component boundaries, stack tradeoffs, official version research, freeze gates and operations |
| [AI_ARCHITECTURE](Documentation/Architecture/AI_ARCHITECTURE.md) | Modular ASR/extraction/generation/RAG, provider selection, provenance and AI reliability |
| [OFFLINE_AND_SYNC](Documentation/Architecture/OFFLINE_AND_SYNC.md) | Durable capture, local stores, capability limits, resumable transfers and conflict resolution |
| [API_SPECIFICATION](Documentation/Architecture/API_SPECIFICATION.md) | Proposed endpoint catalog, authentication, revisions/idempotency, async jobs and errors |
| [DATABASE_SCHEMA](Documentation/Database-Design/DATABASE_SCHEMA.md) | Logical entities/relations, constraints, indexes, tenant scope and migration discipline |
| [DATA_LIFECYCLE](Documentation/Database-Design/DATA_LIFECYCLE.md) | Retention policy register, versions/derivatives, independent deletion, export and backup restoration |
| [SECURITY_AND_PRIVACY](Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md) | Threat/control mapping, permission matrix, encryption, consent, legal/vendor and incident gates |
| [BUSINESS_MODEL](Documentation/Business-Model/BUSINESS_MODEL.md) | Five proposed tiers, measured cost/credit model and international payment decisions; no final prices |

## Execution and validation

| Document | Purpose |
| --- | --- |
| [DEVELOPMENT_ROADMAP](Development-Planning/DEVELOPMENT_ROADMAP.md) | Six phases, dependencies, milestone/releases and sequencing rationale |
| [PHASE_01](Development-Planning/Phases/PHASE_01.md) | Foundation, authentication, local recording/recovery, sync and Web alpha in three milestones |
| [PHASE_02](Development-Planning/Phases/PHASE_02.md) | PDFs, ASR, grounded notes, transcript policy and editable versions |
| [PHASE_03](Development-Planning/Phases/PHASE_03.md) | Course memory/RAG/search/chat, assistant, flashcards/quizzes |
| [PHASE_04](Development-Planning/Phases/PHASE_04.md) | Professional intelligence, collaboration, subscriptions/credits/payments/admin |
| [PHASE_05](Development-Planning/Phases/PHASE_05.md) | Visual slides/whiteboards/handwriting/diagrams/equations and multilingual improvement |
| [PHASE_06](Development-Planning/Phases/PHASE_06.md) | iOS, institutions, connectors, analytics and market expansion |
| [Permanent Codex instructions](Development-Planning/Instructions/instructions.md) | Mandatory future execution, approval, security, migration and evidence rules |
| [TESTING_AND_QUALITY](Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md) | Test layers, recording/privacy/data gates, bilingual AI evaluations and release evidence |
| [PRE_DEVELOPMENT_REPORT](PRE_DEVELOPMENT_REPORT.md) | Inventory/preservation, recommendation, open decisions, risks and preparation validation |

Every phase contains objective, scope, features, technical requirements, dependencies, deliverables, testing, security, acceptance, definition of done, exclusions and documentation updates. Requirement coverage is in the product register and phase PR IDs; cross-cutting privacy/deletion/quality applies even when a phase introduces no new related screen.

## Existing folders

`Project-Assets/Branding`, `Project-Assets/Design-References`, `Research/AI-Models`, `Research/Competitors`, `Research/Technologies` and `Reports` remain available and unchanged. No speculative assets, duplicate research files or implementation scaffolding were added. Official research links are recorded where decisions are discussed in architecture/security rather than copied into separate documents.


## Phase 2 — Final Development Specifications (2026-11-27)

The latest explicit assignment [phase2.md](phase2.md) authorizes specifications only after approved environment preparation. Historical Phase 1 stage text above/in existing README and AGENTS remains preserved; it does not override the current user assignment. This detailed Phase 2 is distinct from the preserved broad product Phase 2 AI Learning Engine plan. New specifications preserve approved decisions and retain open proposals for review; no implementation or later phase is authorized.

| Deliverable | Responsibility |
| --- | --- |
| [FINAL_PRODUCT_REQUIREMENTS](Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md) | 101 stable requirements across 21 areas, priorities, behavior, platforms, dependencies and review gates |
| [FEATURE_SPECIFICATIONS](Documentation/Product-Blueprint/FEATURE_SPECIFICATIONS.md) | Detailed roles, choices, states, output/version lifecycles and platform behavior; original singular feature document preserved |
| [USER_JOURNEYS_AND_WORKFLOWS](Documentation/Product-Blueprint/USER_JOURNEYS_AND_WORKFLOWS.md) | 25 sequential journeys with starting conditions, actions/responses, success, error and recovery |
| [REQUIREMENTS_TRACEABILITY_MATRIX](Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md) | Sources/legacy PR coverage, priorities, acceptance, features/journeys, broad delivery stages and dependencies |
| [PHASE_02_ACCEPTANCE_CRITERIA](Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) | 101 future acceptance groups, including every P0/P1; no implementation results implied |
| [INITIAL_RELEASE_SCOPE](Documentation/Product-Blueprint/INITIAL_RELEASE_SCOPE.md) | Review proposal for first usable release versus complete initial platform and preserved later expansion |
| [PHASE_02_OPEN_DECISIONS_AND_RISKS](Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md) | Twenty unresolved product/policy/target decisions, resolved instruction conflicts and ten product risks |
| [PHASE_02_COMPLETION_REPORT](Reports/PHASE_02_COMPLETION_REPORT.md) | Actual document validation, preservation evidence, counts, limits and approval handoff |

The Phase 2 main register owns the new detailed IDs, acceptance file owns scenarios, matrix owns cross-document mapping and the open register owns their gates. Original PR-01–18, source instructions, architecture/schema/API/design documents and historical reports remain intact; numerical proposals are not silently approved. Review this package and its open decisions before authorizing dependent design or implementation.


## Phase 03 — Project Foundation (2026-11-27)

[phase3.md](phase3.md) authorizes the actual technical foundation, separate from historical preparation restrictions and the six broad product plans. Existing approved product/architecture specifications remain preserved. Foundations do not implement the product features they will eventually support.

| Document / artifact | Purpose |
| --- | --- |
| [LOCAL_DEVELOPMENT](Development-Planning/LOCAL_DEVELOPMENT.md) | Component setup, environment variables, startup/check commands, optional database and environment limits |
| [FOUNDATION_IMPLEMENTATION](Documentation/Architecture/FOUNDATION_IMPLEMENTATION.md) | Actual structure, foundation boundaries, dependency/Android candidate decisions and deviations from unverified earlier proposals |
| [Implemented contracts](contracts/README.md) | Generated health/readiness OpenAPI only; future proposed APIs remain unimplemented |
| [PHASE_03_COMPLETION_REPORT](Reports/PHASE_03_COMPLETION_REPORT.md) | Actual versions, created/modified inventory, verification results, blockers and phase assessment |
| [PHASE_03_OPEN_ISSUES](Reports/PHASE_03_OPEN_ISSUES.md) | Android/database/Docker verification limits and unresolved foundation decisions |

Component source locations: apps/web, apps/android, backend. Checks: scripts/check.ps1 and component tests; optional isolated local service configuration: deploy/local. No Phase 4 or product workflow is authorized by the foundation. Earlier document contents and historical reports remain intact.

## Phase 04 — User Accounts and Workspace Management

[Phase assignment](phase4.md) · [Phase 04 completion report](Reports/PHASE_04_COMPLETION_REPORT.md)

| Document / artifact | Purpose |
| --- | --- |
| [PHASE_04_LOCAL_IDENTITY](Development-Planning/PHASE_04_LOCAL_IDENTITY.md) | Local-only Keycloak decision, clients, PostgreSQL setup, verification and unresolved identity policy |
| [Phase 04 OpenAPI](contracts/openapi.phase4.json) | Implemented development account, session and private-workspace endpoints |

## Phase 05 — Course and Lecture Management

[Phase assignment](phase5.md) · [Phase 05 completion report](Reports/PHASE_05_COMPLETION_REPORT.md)

| Document / artifact | Purpose |
| --- | --- |
| [PHASE_05_LOCAL_LIBRARY](Development-Planning/PHASE_05_LOCAL_LIBRARY.md) | Local setup, course and lecture behavior, and retention decisions |
| [Phase 05 OpenAPI](contracts/openapi.phase5.json) | Implemented course and lecture endpoints with the existing account and workspace routes |

## Phase 06 — Recording System

[Phase assignment](phase6.md) · [Recording architecture and setup](Documentation/Architecture/PHASE_06_RECORDING.md) · [Phase 06 completion report](Reports/PHASE_06_COMPLETION_REPORT.md)

[Phase 06 OpenAPI](contracts/openapi.phase6.json) describes the recording metadata endpoints.
