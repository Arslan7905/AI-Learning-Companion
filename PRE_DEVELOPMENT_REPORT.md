# Pre-development report

Prepared: 2026-11-24, Asia/Karachi. Stage: documentation preparation only. Status: ready for user review; application development has not started and is not authorized by this report.

## Inspection and preservation

Inspected the complete workspace recursively including hidden entries before writing. Found 20 directories including the project root and no files: the existing Documentation, Development-Planning, Project-Assets, Reports and Research hierarchy with their planned subfolders. No application, repository metadata, project instructions or existing user documents were present. No applicable AGENTS.md was found in the workspace or its drive-root parent. The requested PRE_DEVELOPMENT_INSTRUCTIONS.md was absent; its complete supplied attachment was read and copied byte-for-byte to that root filename. The source attachment was not modified.

All 19 existing child directories were preserved; no existing files were overwritten or removed. New content is Markdown documentation only. No Android/Web/backend/database/infrastructure implementation, dependency installation, deployment or paid provider integration was created. Official documentation was consulted for compatibility direction, platform limitations and privacy review starting points; links are in the owning architecture/security documents.

## Package created

The [central index](DOCUMENTATION_INDEX.md) links all 25 files: the preserved instruction source, 13 product/architecture/UI/data/security/business documents, roadmap, six detailed phase documents, permanent future Codex instructions, testing strategy, index and this report. Each phase has all 12 required instruction sections. No duplicate planning or research documents were introduced.

## Final architecture recommendation

Use native Kotlin Android with Room and protected app-private segmented audio; Next.js/React/TypeScript Web with IndexedDB and explicit browser recording/storage limits; Python/FastAPI modular monolith with PostgreSQL/pgvector, restricted S3-compatible objects and Redis/Celery background execution. SQL job/outbox/lease truth survives queue loss. Identity uses a reviewed OIDC provider; API authorization remains server-owned. REST first, optional real-time notifications with polling/pull recovery. No initial microservices.

Recording commits precede cloud transfer. Sync uses stable IDs, checksums, resumable verified parts, operation deduplication, server revisions and tombstones; content conflicts preserve both versions. AI adapters separate ASR, extraction, generation and embeddings. RAG retrieves bounded authorized evidence across permitted course lectures; no entire-course prompt and no hidden non-retained transcript vectors. Immutable note snapshots preserve original output while supporting intentional individual-version deletion. Independent source deletion propagates to indexes/caches and offers explicit derivative purge. Cloud processing is server-readable, not end-to-end encrypted.

Official stable-version research and candidate decisions are documented in [system architecture](Documentation/Architecture/SYSTEM_ARCHITECTURE.md). They are not jointly tested dependency pins. Phase 1 milestone A must validate/freeze compatibility, security patches, licensing, Android tooling and managed-host support before implementing against them.

## Proposed phases

| Phase | Outcome |
| --- | --- |
| 1 | Foundation/auth/course library; Android local capture/recovery; sync and Web foundation in A/B/C milestones |
| 2 | PDF/ASR pipeline, source-grounded notes, retained/ephemeral transcript handling and versioned editor |
| 3 | Course knowledge base, ACL-filtered RAG/search, lecture/course assistant and study tools |
| 4 | Professional sessions/meeting intelligence, collaboration, entitlements/credits/payments and administration |
| 5 | Visual lecture/slide/whiteboard/handwriting/diagram/equation intelligence and multilingual improvements |
| 6 | iOS, institutional pilots, integrations, analytics and further markets |

The sequencing preserves all approved scope. Ownership/permission/deletion foundations precede collaboration to prevent a later security redesign. Phase 1 introduces offline ASR capability foundations, while evaluated ASR processing belongs to Phase 2. No phase may advance without review and approval.

## Unresolved decision register

Owners below are responsibilities to assign, not named people assumed to exist. Approving this documentation must not be interpreted as silently selecting external vendors or numeric commercial policies.

| ID | Decision and recommendation | Owner / latest gate |
| --- | --- | --- |
| D-01 | Exact runtime/library pins, Android SDK/toolchain/codec/segment size; proposed min API 26 and 5-second independently decodable Android segments | Technical lead / Phase 1 A, capture evidence in B |
| D-02 | Identity vendor, verification/MFA/session settings; prefer managed OIDC | Security/product / before real authentication |
| D-03 | Cloud host/region, S3 conformance, key management, backups and operating budget | Architecture/security / Phase 1 A before real cloud data |
| D-04 | Age policy, initial launch markets, recording/workplace notices, legal bases/transfers and retention schedules for audit/financial/consent | Product/legal / before real-user signup/public launch |
| D-05 | Guest temporary buffer interpretation and 24-hour expiry; account required for durable library/sync | Product/security / Phase 1 A before guest capture |
| D-06 | Local encryption approach, Android backup policy and Web cache risk; Room alone is not encrypted | Security/mobile / Phase 1 A/B |
| D-07 | Proposed retention/media caps, trash/account/backup purge targets and operational objectives | Product/security/operations / Phase 1 A before storage contracts freeze |
| D-08 | First ASR/generation/embedding provider/models, Urdu/code-switch/on-device support, training exclusion and transient retention fit | AI/security / Phase 2 provider gate; embeddings by Phase 3 |
| D-09 | Measured ASR/retrieval/groundedness targets and representative consented datasets | AI/product / before each AI release; never adjust after failure without review |
| D-10 | Tier feature matrix, numeric quotas/prices, margins/spend caps, credit expiry/rollover/refund/grace | Product/finance / Phase 4 production checkout |
| D-11 | Payment merchant/provider coverage, currencies/tax/refunds, regional rollout and Android store billing rules | Finance/legal / Phase 4 payments |
| D-12 | Visual input/native slide conversion support, class-specific quality thresholds and cost | AI/product / Phase 5 A |
| D-13 | iOS toolchain/minimum OS, institution isolation/SSO/residency, chosen connectors and analytics privacy thresholds | Architecture/product/legal / Phase 6 discovery |
| D-14 | Whether to offer explicit model-improvement opt-in at all; do not enable until lineage/withdrawal/terms are approved | Product/privacy / before optional consent feature |

These gates do not require inventing missing requirements now. After explicit Phase 1 approval, independent local/synthetic foundation work can progress while external gates are resolved; no dependent real-user/provider action proceeds on an assumption.

## Major risks and realistic mitigations

| Risk | Mitigation / remaining limit |
| --- | --- |
| OS/OEM termination, storage failure, codec gaps | Independently recoverable segments, commit manifest, physical-device fault matrix and explicit recovered gaps; no universal recording guarantee |
| Web suspension/eviction and non-decodable fragments | MIME/quota probing, ordered header-aware reconstruction, measured capability warnings; browser capture cannot promise native background reliability |
| Urdu/code-switch/teacher-emphasis errors | Bilingual human evaluation, uncertain spans/corrections and evidence-backed labels; quality varies by input/model |
| RAG leakage via grant filters/caches | Shared effective ACL predicate, filter before rerank/snippets, recheck publication and adversarial revoke/delete tests |
| Lost/conflicting offline updates | Transactional outbox, revisions/conflict copies, verified parts, tombstones and full resync after history expiry |
| Deletion leaves hidden embeddings/provider copies | Explicit derivative graph/cleanup receipts, no persistent non-retained transcripts, contractual provider fit and backup deletion replay |
| AI/recording operating costs exceed plan | Measured cohort costs, admission reservations, versioned credit ledger, limits/circuit breakers; no invented prices |
| Minors/international consent/residency | Qualified market/audience review before launch; adult early-beta recommendation is not a silent scope change |
| Collaboration and offline exports cannot be recalled | Sharing disclosure, short-lived/proxied access, reconnect cleanup; already delivered bytes remain a stated limitation |

## Assumptions

The supplied attachment is the requested authoritative instruction source because no root file existed. New recommended policies are review proposals, not approved product changes. Initial compute/deployment is one approved region and modular monolith; commercial scale/traffic and exact budgets are unknown. PDF slide decks satisfy initial slide upload needs; native slide conversion and scanned/visual recognition require explicit capability review. No production customer data, vendor credentials or existing implementation was available to validate. Early internal testing uses synthetic/consented materials.

## Validation and consistency review

Executed documentation validation with Python filesystem/content checks on 2026-11-24. The review also covered requirements/phase mapping, technology alignment, lifecycle/permission consistency, realistic platform promises and acceptance criteria. Application tests, device recording tests, provider benchmarks and dependency builds are not applicable at this documentation-only stage and have not been executed.

| Check | Observed result |
| --- | --- |
| Required package inventory | 25 Markdown files, including preserved source and report; required paths present |
| Source preservation | Root master instructions byte-identical to supplied attachment |
| Existing hierarchy | All 19 original child directories preserved; 20 total including root |
| Application/configuration files | None created; all workspace files have `.md` extension |
| Local Markdown links | Zero unresolved local file targets |
| Phase structure | All six phases have exactly the 12 required numbered sections |
| Requirement coverage | PR-01–18 mapped to first phases and verification in product register; all approved capabilities accounted for |
| Cross-document policy review | Shared stack, phase dependencies, source retention, guest buffers, grants, note versions, recovery limits and deletion semantics aligned |

The link check validates local file targets, not semantic correctness of every external page or rendered diagram. Architecture diagrams and Markdown tables were source-reviewed; no rendered visual QA or implementation compatibility testing is claimed.

Review findings corrected during preparation: provider-independent privacy gates are distinct from untested vendor claims; non-retained transcripts cannot persist in RAG; deleting original AI versions remains possible despite preservation from overwrite; guest buffers are temporary rather than durable guest libraries; course access cannot bypass restricted lectures; Phase 2 PDF-only generation and Phase 4 session notes have explicit API paths; recovery and quotas cannot remove sole local audio; repeated operations cannot duplicate logical charges.

## Readiness and stop condition

The package is ready for review and a conditional Phase 1 start after explicit approval. Phase 1 milestone A resolves implementation-freeze decisions before dependent work. It is not ready for production launch, finalized prices or guaranteed offline AI. All later phases retain their own approval gates.

Documentation preparation ends here. No application functionality will be implemented until the user approves development.
