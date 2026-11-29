# Phase 6 — Expansion

Status: planned, separate approval required. PR-18. Read [roadmap](../DEVELOPMENT_ROADMAP.md), [architecture](../../Documentation/Architecture/SYSTEM_ARCHITECTURE.md), [business](../../Documentation/Business-Model/BUSINESS_MODEL.md) and [quality](../Testing-Strategy/TESTING_AND_QUALITY.md).

## 1. Objective

Expand to iOS, institutions, selected integrations, analytics and additional markets while preserving local capture, tenant isolation and source-grounded learning.

## 2. Scope

A iOS architecture/capture parity; B institutional discovery/pilot and approved administration; C selected connectors, privacy-conscious analytics and market rollout. This is an extensible expansion phase, not authorization to invent enterprise requirements or arbitrary integrations.

## 3. Features to implement

iOS account/library/record-review/sync/notes/chat/study workflows with native permission/background/capture behavior, English/Urdu accessibility and capability matrix. Institutional pilot includes approved tenant administration, SSO/provisioning where selected, pooled entitlement/contract controls, retention/export and education/age policies. External integrations are chosen from validated customer needs; start with least-privilege, revocable, explicitly invoked import/export. Advanced analytics use purpose-limited events and aggregated insights, with user/institution visibility and privacy controls. Additional languages/markets require per-market support, localization, payments and legal review. Further improvements enter a prioritized, reviewed backlog.

## 4. Technical requirements

Recommend native Swift/SwiftUI evaluation for iOS recording/lifecycle control; exact decision and supported OS/toolchain require approval before implementation. Reuse server REST/sync/version/source contracts, not Android-specific assumptions. Institution identifiers/quotas/keys and isolation model require a reviewed design; avoid dedicated deployments unless contract/scale requires them. Connectors use OAuth scoped tokens, secret management, per-tenant jobs, idempotent cursors, revoke/delete propagation and audit. Analytics excludes raw sources and individual profiling by default; define minimum aggregation/privacy suppression rules before launch.

## 5. Dependencies

Approved Phase 5; iOS tooling/store requirements/hardware; named institutional pilot requirements and agreements; SSO/connector vendor selection; privacy/education/residency review; analytics purpose/access/retention approval; additional market support and merchant feasibility. Unresolved expansion decisions are explicit gates, not assigned arbitrary defaults.

## 6. Expected deliverables

iOS application/capability evidence, institutional discovery specification and pilot deployment, approved connectors/runbooks, analytics data dictionary/privacy evaluation, localization/market-readiness checklist and updated support/operations ownership.

## 7. Testing requirements

Real iPhone/iPad interruption/recovery/route/space/background tests and cross-platform concurrent sync/deletion. SSO/provisioning lifecycle, institution boundary/role/residency/export, pooled ledger and offboarding. Connector token expiry/revoke/replay, malicious import, duplicated external IDs and accidental broad export prevention. Analytics reidentification/access/deletion tests; localized accessibility and market payment tests. Full earlier recording/privacy/AI regression remains required.

## 8. Security requirements

Institutional controller/processor and student-data roles contractually clear; no assumption institution owns all personal user material. Tenant exports require explicit scope. Connectors cannot inherit broad source permissions from a token alone. Data location/subprocessor changes require review; no covert cross-border replication. iOS local protection and key backup behavior documented.

## 9. Acceptance criteria

iOS meets the committed-segment recovery and sync integrity gates on supported devices, with OS limitations disclosed. Pilot institution has tested onboarding/offboarding, isolation, retention and cost controls against signed requirements. Each integration performs only authorized operations and revokes safely. Analytics does not expose source text or unauthorized individual records. Each new market/language has reviewed legal/payment/support/quality evidence. Android/Web regression gates stay passing.

## 10. Definition of done

Approved expansion deliverables accepted individually, institutional/connector/market decisions resolved for shipped scope, runbooks and quality evidence retained, limitations documented and phase reviewed. Unapproved expansion backlog stays explicitly planned, never reported as implemented.

## 11. Explicitly outside phase

Unselected integrations/markets, unlimited institutional customization, unsupported OS versions, automatic external actions without user authorization and claims of universal legal/commercial coverage.

## 12. Documentation to update

Product/platform matrix, architecture/iOS decisions, API/schema/tenant contracts, offline/lifecycle, security/legal records, business/institutional entitlements, screens/accessibility/localization, quality evidence, roadmap and [decision register](../../PRE_DEVELOPMENT_REPORT.md).
