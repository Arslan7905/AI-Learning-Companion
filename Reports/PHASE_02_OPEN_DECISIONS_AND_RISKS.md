# Phase 02 open decisions and risks

Date: 2026-11-27. Status: review register, not approved defaults. [Final requirements](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md), [release scope](../Documentation/Product-Blueprint/INITIAL_RELEASE_SCOPE.md) and [acceptance](../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) reference these IDs. No unresolved item is silently decided by the word Final. Owners are responsibilities for the user to assign, not people assumed to exist.

## Decisions already settled — do not reopen

Android/Web first, English/Urdu, one account/universal dashboard and Student/Professional Modes; private/collaborative workspaces; independent retention/deletion; no default training; source traceability; editable/versioned notes without silent regeneration overwrite; local/cloud storage, resumable sync and realistic offline/recording limits remain approved. The stack/provider-independent direction and six broad product sequence are preserved. Guest account requirement for persistent saving is not in dispute; only temporary trial policy is.

## Instruction conflicts and disposition

| Conflict | Evidence and disposition |
| --- | --- |
| C-01 historical stop text | AGENTS.md/README/phase1.md name environment Phase 1 and stop before Phase 2. The latest user request explicitly authorizes phase2.md, which says Phase 1 approved. This resolves current permission for specifications only. Original files remain unchanged; none authorizes application code. |
| C-02 two phase-numbering schemes | Detailed phase2.md is Final Development Specifications; existing broad PHASE_02.md is AI Learning Engine. Names/files distinguish them. Only detailed phases 1/2 are supplied; later mapping is OD-01, never guessed. |
| C-03 approved direction versus proposed targets | Existing documents explicitly label numerical targets/retention/vendor/price policies as proposed. Approval of preparation is not evidence of approving each candidate. OD-04–14 preserve that boundary. |
| C-04 full product versus early beta | Both modes are part of the approved product; roadmap delivers complete Professional intelligence at broad phase 4. Release labels distinguish early beta and complete commercial product; first public boundary is OD-01. |
| C-05 preserve original versus user deletion | Preserve from automatic overwrite; deliberate deletion of any version remains allowed with warning. No contradiction after distinguishing the actions. |
| C-06 private-by-default versus shared workspace | Joining/sharing a workspace never exposes unrelated personal items; owner/editor/viewer apply only in granted scope. Contribution departure/item-sharing edge cases remain OD-02/03. |

No unresolved conflict is resolved by replacing architecture, deleting source files or changing requirements silently. The Phase 1 tool audit is historical evidence only, not a fresh readiness certification; no environment changes are needed for current text work.

## Open decision register

For each issue, affected requirements may also reference it indirectly through dependencies; the explicit gate list in the main register/matrix is validated. Source keys refer to its catalog. Blocks describe dependent future work, not an excuse to omit safe current specifications. All twenty entries remain **open for user review**.

### OD-01

**Initial-release name, audience and detailed-phase mapping.** Classification: Product. Status: open.

Unresolved point / why it matters: The source already separates private alpha, notes beta, student beta and complete commercial platform; the word initial can refer to first usable or full launch. Only detailed phases 1 and 2 of 29 have been supplied.

Affected features: All release scopes; VISION-001–002. Explicit requirement gates: release/phase boundary rather than an individual behavior row.

Blocking boundary: Blocks release promises and later phase assignment, not current specifications.

Recommendation/options for approval: Confirm R1 as first usable learning beta and R3 as complete initial platform, or confirm first public launch at R3; preserve six broad phases and request exact future detailed assignment instead of inventing phases 3–29.

Approver: User/product owner. Sources: [R](../Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md), [T](../Development-Planning/DEVELOPMENT_ROADMAP.md), [P](../phase2.md).

### OD-02

**Shared contribution ownership and membership departure.** Classification: Product/legal. Status: open.

Unresolved point / why it matters: Role powers and last-owner protection are defined, but rights/retention of contributions after author removal, voluntary leave or account deletion are not fully approved.

Affected features: WORK-002–003, SHARE-001–003, PRIVACY-006. Explicit requirement gates: WORK-002, WORK-003, SHARE-002, PRIVACY-006.

Blocking boundary: Blocks departure/transfer/shared-content erasure implementation; private-only independent work can proceed.

Recommendation/options for approval: Approve who retains control of workspace contributions, author rights/export, personal-versus-shared deletion effects and accepted transfer. Recommend no automatic mass deletion or implicit transfer from a membership change; show consequences first.

Approver: User/product owner with legal/privacy review. Sources: [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [L](../Documentation/Database-Design/DATA_LIFECYCLE.md), [P](../phase2.md).

### OD-03

**Selected-material live sharing versus export.** Classification: Product/security. Status: open.

Unresolved point / why it matters: The current assignment requests item/output sharing, but existing live permission model explicitly names workspace/course/lecture grants; item-level grants are not settled.

Affected features: SHARE-004, PRO-004, PRIVACY-003. Explicit requirement gates: SHARE-004.

Blocking boundary: Blocks live item-sharing design; existing scoped course/lecture sharing and authorized selected export can be specified.

Recommendation/options for approval: Choose live material-level grants or existing scoped grants plus deliberate selected export; decide editing/download rights and revocation without granting sibling material access. Do not silently add a new enterprise ACL hierarchy.

Approver: User/product owner with security lead. Sources: [P](../phase2.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md).

### OD-04

**Guest temporary capture and account-claim policy.** Classification: Product/privacy. Status: open.

Unresolved point / why it matters: Guest account requirement is confirmed; temporary crash-recovery buffers and a 24-hour maximum are proposed, with cleanup on next execution and earlier possible platform eviction.

Affected features: AUTH-001, RECORD-001, J-01. Explicit requirement gates: AUTH-001.

Blocking boundary: Blocks guest recording/expiry promise; guest exploration and registered capture remain clear.

Recommendation/options for approval: Approve whether trial capture is offered, its temporary lifecycle/export/claim limits and device warning. Existing 24-hour candidate is not newly frozen; disclose that temporary buffers are not a durable guest library.

Approver: User/product owner with privacy/mobile review. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [R](../Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [L](../Documentation/Database-Design/DATA_LIFECYCLE.md).

### OD-05

**Identity recovery, profile fields and logout during capture.** Classification: Product/security; technical provider remains separate. Status: open.

Unresolved point / why it matters: Secure identity and session controls are confirmed, but recovery methods/lost-factor path, editable identity/contact fields and handling an active sole-copy recording at logout are not final.

Affected features: AUTH-002–005, PRIVACY-006–007. Explicit requirement gates: AUTH-002, AUTH-003, AUTH-004, AUTH-005.

Blocking boundary: Blocks affected account UX and real signup/recovery; no need to select technology in this phase.

Recommendation/options for approval: Define verification/retry/expiry/help outcomes, editable fields, and safe logout interruption/unsynced-copy choices. Use the approved provider's reviewed recovery capabilities later; never promise a support bypass or invent factors/timeouts now.

Approver: User/product owner with security lead. Sources: [P](../phase2.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md), [O](../Documentation/Architecture/OFFLINE_AND_SYNC.md).

Phase 4 decision addendum, 2026-11-29. The user approved Keycloak for development-only OpenID Connect with test accounts. OD-05 remains open for real signup, verification, recovery, lost-factor handling, editable identity fields and logout during capture. The production provider remains undecided. [Local identity decision](../Development-Planning/PHASE_04_LOCAL_IDENTITY.md)

### OD-06

**Market/audience eligibility and recording notices.** Classification: Product/legal. Status: open.

Unresolved point / why it matters: International scope and recording acknowledgement are confirmed; exact initial markets, age/education/workplace rules, notices, legal bases/transfers and sensitive-data handling require review.

Affected features: RECORD-002, PRIVACY-004–006, AUTH-002. Explicit requirement gates: RECORD-002, PRIVACY-004, PRIVACY-006.

Blocking boundary: Blocks real-user launch/market notices and account deletion exceptions; no legal certification is possible from product text.

Recommendation/options for approval: Approve audience/markets and market-specific notices/consent review with qualified advice. Preserve younger-student future scope; prior adult-beta suggestion remains a proposal. Acknowledgement alone cannot prove participant consent.

Approver: User/product owner with qualified legal/privacy reviewer. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [R](../Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md).

### OD-07

**Retention, trash, purge and backup windows.** Classification: Product/privacy/operations. Status: open.

Unresolved point / why it matters: Independent content controls are approved, but numeric ordinary trash/account purge/backup/transient processing/export/cache-history windows in lifecycle are explicitly proposed.

Affected features: PRIVACY-002/006, TRANS-003, COURSE-004, LECTURE-003. Explicit requirement gates: COURSE-004, LECTURE-003, TRANS-003, PRIVACY-002, PRIVACY-006.

Blocking boundary: Blocks retention/deletion promises and provider/operational fit; independent-deletion behavior can be designed conditionally.

Recommendation/options for approval: Review the existing lifecycle policy table as one schedule, including temporary transcript failure cleanup, original/derivative distinctions, legal exceptions and backup/offline limits. Approve or revise there later; do not invent new periods or call physical purge immediate.

Approver: User/product owner with privacy/operations/legal. Sources: [L](../Documentation/Database-Design/DATA_LIFECYCLE.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md).

### OD-08

**Export formats, packaging and limits.** Classification: Product. Status: open.

Unresolved point / why it matters: Ownership/export is required. Existing lifecycle lists originals, Markdown/sanitized HTML/JSON metadata and manifest as proposed operational policy; final public format/size compatibility is not approved.

Affected features: PRIVACY-003, PRO-004, J-20. Explicit requirement gates: PRIVACY-003.

Blocking boundary: Blocks fixed export-format/public packaging guarantees; allowed content and permission controls remain defined.

Recommendation/options for approval: Approve initial audio/PDF-original export and human/machine-readable notes/metadata formats, version inclusion and partial-failure manifest. Treat formats in lifecycle as review candidates rather than adding new ones.

Approver: User/product owner with technical feasibility review. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [L](../Documentation/Database-Design/DATA_LIFECYCLE.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md).

### OD-09

**Media/page/duration limits and unsupported formats.** Classification: Product/technical feasibility. Status: open.

Unresolved point / why it matters: Existing safety caps for recordings/PDFs are proposals, distinct from subscription quotas. Native-slide conversion/scanned OCR support is not assumed at the core release.

Affected features: MATERIAL-002–003, RECORD-004–006. Explicit requirement gates: MATERIAL-003.

Blocking boundary: Blocks supported-size/duration claims and parser/capture acceptance thresholds.

Recommendation/options for approval: Approve media limits based on later tests using existing lifecycle candidates, retain PDF-slide first support and explicit OCR/native-format limitations; do not add a conversion technology here.

Approver: User/product owner with mobile/backend/AI leads. Sources: [L](../Documentation/Database-Design/DATA_LIFECYCLE.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [T](../Development-Planning/DEVELOPMENT_ROADMAP.md).

### OD-10

**Device/browser matrix, recording/performance targets.** Classification: Technical target plus product approval. Status: open.

Unresolved point / why it matters: Existing Android minimum SDK, segment duration, loss exposure, browser cohorts and operational performance/RPO/RTO targets are recommendations, not compatibility evidence.

Affected features: ANDROID-001, WEB-001, PLATFORM-001, RECORD-004–006, UX-004. Explicit requirement gates: RECORD-004, RECORD-005, RECORD-006, UX-004, ANDROID-001, WEB-001, PLATFORM-001.

Blocking boundary: Blocks supported-platform promises and quantitative gates; behavior/failure scenarios remain specified.

Recommendation/options for approval: Approve device/OS/browser/language cohorts and named measurement baselines; review existing quality targets without changing algorithms/toolchains. Document measured limits and truthful Android/Web differences.

Approver: Technical leads with user/product acceptance. Sources: [O](../Documentation/Architecture/OFFLINE_AND_SYNC.md), [Q](../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md), [D](../Documentation/UI-UX/DESIGN_SYSTEM.md), [X](../Documentation/UI-UX/SCREEN_SPECIFICATIONS.md).

### OD-11

**ASR/AI quality and on-device capability commitments.** Classification: AI quality/product; provider selection technical. Status: open.

Unresolved point / why it matters: English/Urdu/mixed-language scope and uncertainty are approved; accuracy cohorts/thresholds, actual local support/model requirements and cloud cost/retention fit remain unevaluated.

Affected features: TRANS-001–005, NOTES-001–007, OFFLINE-003–004. Explicit requirement gates: RECORD-008, TRANS-001, MATERIAL-002, NOTES-001, NOTES-002, OFFLINE-003, OFFLINE-004.

Blocking boundary: Blocks AI capability/quality promises and dispatch of private data to an unapproved provider.

Recommendation/options for approval: Approve representative consented benchmarks and pass/fail treatment; preserve uncertainty/correction and unsupported states. Provider/model selection and retrieval design remain later technical work; no new WER/latency figures here.

Approver: User/product owner with AI/security leads. Sources: [A](../Documentation/Architecture/AI_ARCHITECTURE.md), [Q](../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md), [O](../Documentation/Architecture/OFFLINE_AND_SYNC.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md).

### OD-12

**Accessibility targets and conformance claims.** Classification: Product/accessibility. Status: open.

Unresolved point / why it matters: Accessible journeys/RTL are required. Prior WCAG/text scaling/contrast/token values are proposed; there is no conformance evaluation.

Affected features: UX-001–003, recording/recovery/deletion controls. Explicit requirement gates: UX-003.

Blocking boundary: Blocks numeric accessibility/conformance release claims, not clear keyboard/screen-reader requirements.

Recommendation/options for approval: Approve the existing candidate target and primary journey/device scope; require measured evidence before claiming conformance. Do not redesign tokens/screens or silently relax targets.

Approver: User/product owner with accessibility reviewer. Sources: [D](../Documentation/UI-UX/DESIGN_SYSTEM.md), [Q](../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md), [X](../Documentation/UI-UX/SCREEN_SPECIFICATIONS.md).

### OD-13

**App-lock/biometric policy and release placement.** Classification: Product/security. Status: open.

Unresolved point / why it matters: The new assignment asks for app lock/biometrics where supported, but prior product documents do not decide trigger, supported platforms, fallback, recovery, timeout or tier placement.

Affected features: PRIVACY-008, J-24. Explicit requirement gates: PRIVACY-008.

Blocking boundary: Blocks app-lock implementation and its release allocation; account security requirements are unaffected.

Recommendation/options for approval: Decide supported platforms and opt-in/default behavior, re-lock trigger, safe fallback/unavailable-biometric path and rollout stage. Local protection cannot substitute for account authorization; do not invent a PIN/Web biometric architecture now.

Approver: User/product owner with security/mobile review. Sources: [P](../phase2.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md).

### OD-14

**Usage budgets, tiers, credit and subscription terms.** Classification: Product/business/legal. Status: open.

Unresolved point / why it matters: Five proposed tiers and extra credits are approved direction; feature matrix, prices, quotas, beta allowance/spend, conversion/expiry/rollover/grace/refunds/taxes/currency/merchant coverage are not approved.

Affected features: BILL-001–004, AUTH-006, RECORD-008. Explicit requirement gates: BILL-001, BILL-002, BILL-003, BILL-004.

Blocking boundary: Blocks beta chargeable-cloud allowance and production commercial offers; no payment integration needed now.

Recommendation/options for approval: Use measured costs before choosing prices/quotas; approve non-destructive limit behavior, beta budget and complete purchase/cancel terms. International/regional eligibility and providers are later decisions. Never place data export/deletion behind payment.

Approver: User/product/finance with legal review. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [B](../Documentation/Business-Model/BUSINESS_MODEL.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md).

### OD-15

**Flashcard scheduling and progress policy.** Classification: Product/learning. Status: open.

Unresolved point / why it matters: Cards, review and personal progress are supported; due-date intervals are only a recommendation. No adaptive memory algorithm or exact scoring/progress model is approved.

Affected features: STUDY-002, J-11. Explicit requirement gates: STUDY-002.

Blocking boundary: Blocks precise scheduling/progress implementation choices, not card creation/edit/review journeys.

Recommendation/options for approval: Approve a simple transparent initial review/progress model or retain manual review first; define what personal progress represents without claiming scientifically optimal personalization or adding gamification.

Approver: User/product owner with learning reviewer. Sources: [P](../phase2.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [T](../Development-Planning/DEVELOPMENT_ROADMAP.md).

### OD-16

**Professional discussion taxonomy and cross-session answer scope.** Classification: Product. Status: open.

Unresolved point / why it matters: Current assignment mentions discussions and professional history/search/chat. Existing approved types include conferences/workshops/other and session-scoped chat; global cross-session intelligence is not explicit.

Affected features: PRO-001, PRO-005, J-15–16. Explicit requirement gates: PRO-001, PRO-005.

Blocking boundary: Blocks a new taxonomy label or cross-session AI memory, not existing session types/local chat/title search.

Recommendation/options for approval: Treat discussion as existing other/professional session pending approval or add a named type explicitly; choose whether history search stays metadata or later authorized cross-session evidence. Preserve all approved professional types.

Approver: User/product owner. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../phase2.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [T](../Development-Planning/DEVELOPMENT_ROADMAP.md).

### OD-17

**Temporary support content-access approval.** Classification: Product/security/operations. Status: open.

Unresolved point / why it matters: Least-privilege administration and no default access are defined; specific approver, user involvement, purpose/scope/expiry and audit retention details are not fully settled.

Affected features: ROLE-002, PRIVACY-007, J-24. Explicit requirement gates: ROLE-002.

Blocking boundary: Blocks content-access support workflow; safe operational metadata administration can proceed.

Recommendation/options for approval: Approve who grants temporary access, how scope/expiry/user information works and how access is audited/revoked. Do not let an administrator label grant blanket recordings access.

Approver: User/product owner with security/privacy operations. Sources: [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md), [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [L](../Documentation/Database-Design/DATA_LIFECYCLE.md).

### OD-18

**Expansion-specific contracts.** Classification: Product discovery and later technical design. Status: open.

Unresolved point / why it matters: iOS, visual recognition, more languages, institutions, integrations/markets and analytics are approved future scope, but input classes, tenant rights, connectors and analytics thresholds are not selected.

Affected features: ROLE-003, FUTURE-001–006, J-25. Explicit requirement gates: ROLE-003, FUTURE-001, FUTURE-002, FUTURE-003, FUTURE-004, FUTURE-005, FUTURE-006.

Blocking boundary: Blocks only dependent expansion design/launch, not initial Android/Web scope.

Recommendation/options for approval: Approve each expansion's exact audience/input/platform/permission/privacy/retention/cost/quality contract in its assigned phase. Do not add technologies, enterprise roles, connectors, profiling or formats speculatively.

Approver: User/product owner with relevant technical/legal reviewers. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../Development-Planning/DEVELOPMENT_ROADMAP.md), [A](../Documentation/Architecture/AI_ARCHITECTURE.md), [B](../Documentation/Business-Model/BUSINESS_MODEL.md).

### OD-19

**Initial account-sync/cellular defaults.** Classification: Product/privacy. Status: open.

Unresolved point / why it matters: Automatic reconnection sync subject to preference is defined; first-run cloud-enable choice, default network policy and how those choices are explained separately from AI consent are not frozen.

Affected features: SYNC-001, SETTING-003, RECORD-007–008. Explicit requirement gates: SYNC-001, SETTING-003.

Blocking boundary: Blocks initial sync-setting defaults, not resume/conflict behavior.

Recommendation/options for approval: Approve initial account sync and network defaults with explicit explanation. Save-only may sync enabled authorized media but cannot grant AI processing; guests never auto-upload. Existing per-recording retention override remains intact.

Approver: User/product owner with privacy/mobile review. Sources: [F](../Documentation/Product-Blueprint/FEATURE_SPECIFICATION.md), [O](../Documentation/Architecture/OFFLINE_AND_SYNC.md), [P](../phase2.md).

### OD-20

**Optional model-improvement consent rollout.** Classification: Product/privacy/legal. Status: open.

Unresolved point / why it matters: Training exclusion is confirmed default; optional improvement use requires consent, terms and lineage, but eligibility/purpose/withdrawal wording/provider fit/timing are unresolved.

Affected features: PRIVACY-005, J-24. Explicit requirement gates: PRIVACY-005.

Blocking boundary: Blocks enabling optional improvement use; no-training default is never blocked.

Recommendation/options for approval: Keep private training excluded. Activate opt-in only after separate informed purpose/eligible content/withdrawal and retention terms are approved; explain limits on undoing historical training without promising it is reversible.

Approver: User/product owner with privacy/legal and AI review. Sources: [M](../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md), [L](../Documentation/Database-Design/DATA_LIFECYCLE.md).

## Product risks and mitigations

| Risk ID | Risk and affected behavior | Mitigation / verification boundary |
| --- | --- | --- |
| RK-01 | Loss of audio after termination/storage/codec interruption (RECORD-004–006) | Preserve committed portions, expose gaps/corruption, validate named physical-device failures; no promise to recover never-saved/physically destroyed bytes; OD-09/10 |
| RK-02 | Browser eviction/suspension limits offline capture (WEB-001) | Disclose capability/storage limits before reliance, show local/cloud distinction and offer supported alternatives; browser tests remain future work |
| RK-03 | Urdu/code-switch errors, unsupported teacher-emphasis or fabricated actions (TRANS-001–002, NOTES-002, PRO-003) | Uncertainty/corrections/source-versus-AI labels and approved bilingual human evaluation; OD-11 |
| RK-04 | Restricted material leaks through search/chat/citations/export (ROLE-001, CHAT-002, PRIVACY-001) | Same effective scope across all derived outputs and revocation races; mandatory denied-actor scenarios |
| RK-05 | Independent deletion leaves hidden source copies or misleading retained quotes (PRIVACY-002, TRANS-003) | Explain visible surviving derivatives and explicit derivative purge, remove hidden searchable source text, disclose backups/offline limits; OD-07 |
| RK-06 | Membership departure/account erasure conflicts with shared content rights (WORK-003, PRIVACY-006) | Hold dependent implementation at OD-02; require approved ownership/continuity consequences before confirmation |
| RK-07 | Unbounded provider cost or surprising quota data loss (BILL-002) | Estimates, spend authorization, approved beta/commercial budgets and non-destructive limit behavior; OD-14 |
| RK-08 | Accidental training consent or recording-compliance claim (PRIVACY-004–005) | Separate explicit consent and provider controls, no preselected training, market/audience legal review; OD-06/20 |
| RK-09 | Broad-phase numbers mistaken for authorization or proposed values frozen (VISION-001) | Exact assignment title/file, resolved conflict table, release/decision traceability and explicit next-phase approval |
| RK-10 | Inaccessible stop/recovery/mixed-script controls (UX-002–003) | Functional assistive/RTL acceptance, later measured conformance and supported-device matrix; OD-10/12 |

## Approval recording procedure

For an approved decision record approver/date, selected option, affected requirement IDs and source/release/AC consequences. Update only authorized owning documents and retain history; no closure is assumed merely from document creation. Product choices remain separate from provider/framework/database/API/algorithm/screen design work reserved for later phases. Legal references in original documents are starting points, not a current legal opinion or global compliance certification. Stop for user review after [completion report](PHASE_02_COMPLETION_REPORT.md).

