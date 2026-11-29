# Development roadmap

Status: proposed controlled execution plan, 2026-11-24. Documentation preparation is complete only after [report](../PRE_DEVELOPMENT_REPORT.md) validation and user review. No implementation is authorized yet. Each phase requires separate approval and ends with an evidence-based handoff, not automatic progression.

| Phase | Milestones and release | Entry dependencies | Exit evidence |
| --- | --- | --- | --- |
| [1 Foundation and Recording](Phases/PHASE_01.md) | A compatibility/security foundation; B local Android capture/recovery; C sync and Web shell; private alpha | Documentation approval; milestone A decisions | Committed-audio recovery, private isolation, export/delete, sync integrity |
| [2 AI Learning Engine](Phases/PHASE_02.md) | A PDFs/ASR; B grounded notes; C editable versions; note beta | Approved Phase 1, AI provider/privacy/cost gate | English/Urdu evaluations, citations, independent retention and versions |
| [3 Course Intelligence](Phases/PHASE_03.md) | A ACL-filtered knowledge base; B lecture/course chat/search; C study tools; student beta | Approved Phase 2; retained-source/index contracts | Retrieval isolation, supported answers, study-tool correctness |
| [4 Complete Platform](Phases/PHASE_04.md) | A professional workflows; B collaboration; C subscriptions/payments/admin; commercial platform | Approved Phase 3; market/legal/payment/price decisions | Revocation, meeting fidelity, ledger/webhook reconciliation, release security |
| [5 Advanced Intelligence](Phases/PHASE_05.md) | A visual ingestion; B recognition/corrections; C multilingual improvement | Approved Phase 4; consented visual benchmark/budget | Visual source anchors, uncertainty, multilingual non-regression |
| [6 Expansion](Phases/PHASE_06.md) | A iOS parity; B institutional pilot; C integrations/markets/analytics | Approved Phase 5; institutional and market discovery | Device parity, tenant isolation, connector permissions, market readiness |

## Dependency adjustments and preserved scope

Workspace ancestry, grant-aware query interfaces and deletion/export infrastructure start in Phase 1 even though collaborative UI waits for Phase 4. This avoids rebuilding ownership and prevents unsafe early retrieval. Phase 2 supplies ASR beyond the Phase 1 offline capability foundation. Phase 1 does not promise a complete offline multilingual speech engine. Phase 3 uses authorization predicates from the foundation; Phase 4 exposes invitation/grant workflows and adds full multi-user revocation testing. Billing metering hooks can be designed early but commercial entitlements/payments remain Phase 4. Visual OCR is Phase 5 unless an explicitly reviewed earlier extraction dependency is approved. Native slide formats remain deferred until conversion fidelity/security is evaluated.

Phase 1 is deliberately milestone-sized: complete and review A before B, B before C, with runnable evidence per milestone after implementation approval. No fixed calendar or staffing assumption is made. Estimate duration only after compatibility spikes, recording device results and provider evaluations. Do not reclassify unfinished scope as done to meet a date.

## Release process

Each release: approved scope → small implementation increments → required quality/security evidence → documentation and migration review → staging/device validation → explicit phase approval. Feature flags isolate incomplete or capability-dependent features without hiding required acceptance gaps. Production release additionally requires incident/rollback owners, backup restore, deletion drill, spend caps and market notices. Rollback cannot lose unsynced media or invalidate older client data; schema changes follow additive migration discipline.

The full product spans all six phases; the Phase 1 alpha is intentionally limited. iOS/institutions/integrations remain planned scope, but specific vendors/customer requirements are discovery gates rather than invented requirements. Quality gates are in [testing strategy](Testing-Strategy/TESTING_AND_QUALITY.md); persistent execution rules are in [instructions](Instructions/instructions.md).
