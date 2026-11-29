# Business model

Status: freemium SaaS direction confirmed; prices, numeric commercial quotas and vendors intentionally unapproved. See [requirements PR-15/16](../Product-Blueprint/PRODUCT_REQUIREMENTS.md) and [roadmap](../../Development-Planning/DEVELOPMENT_ROADMAP.md).

## Proposed packaging for cost validation

| Tier | Intended segment | Candidate differentiation, subject to review |
| --- | --- | --- |
| Free | Trial and light individual use | Local recording, basic cloud allowance, limited storage/AI; baseline privacy/export retained |
| Student Plus | Regular study | Higher recording/storage/AI allowances and routine study tools |
| Student Pro | Intensive study | Higher course-wide processing and advanced learning allowances |
| Professional | Individual professionals/teams | Professional minutes/actions and collaboration entitlements |
| Institutional | Schools/universities/organizations | Negotiated pooled capacity, administration/SSO/residency/support after Phase 6 discovery |

Tier names are approved proposals, not a final entitlement matrix. Do not lock privacy, deletion, export or recovery of existing recordings behind payment. Capability-based offline support is not a paid guarantee. Guest trial has no persistent saving/sync; account Free is the baseline durable experience. Additional AI credits extend eligible processing only, never waive safety/rate limits or grant workspace access.

## Metering and cost model

Keep distinct units: recorded audio minutes, cloud-transcribed minutes, retained GiB-month, generation input/output tokens, embedding tokens and optional OCR pages. Local-only recording does not incur cloud transcription charge. User-facing AI credits map to a versioned cost schedule; display estimate and maximum authorization before processing. Reserve units transactionally, settle actual usage, release unused reservations and reverse failures according to disclosed policy. Provider retry cost must not result in duplicate user charges for one logical job.

Monthly variable cost = ASR minutes × contracted rate + LLM input/output tokens × rates + embedding tokens × rate + OCR pages × rate + object GiB-month + egress GiB + worker compute + database/Redis share + observability + payment fees/refunds/tax operations + support allowance. Track rates by date/currency/provider/model; no fabricated rate assumption is a final budget. Include long recordings, Urdu/code-switch accuracy retries, regenerations and course-wide retrieval token budgets. Evaluate p50/p95/heavy-user cohorts and exchange-rate sensitivity before prices or quotas are approved.

Run a proposed pilot cost worksheet from consented 1-hour/10-hour/50-hour monthly profiles, with measured bitrate/storage, prompt lengths and concurrency. Product/finance chooses gross-margin target, free-tier subsidy cap, per-user spend cap and fair-use policy. Initial quotas remain unset until this evidence exists. Test admission control with configurable fixtures before commercial values are frozen.

## Billing behavior and international rollout

Phase 4 begins with a provider-country/merchant-eligibility, settlement, supported currency, tax/invoicing, refund/dispute and Android store-billing policy review. International cards first where lawful/available; regional methods added gradually. Do not assume one payment provider supports every country. Billing provider and prices block production checkout, not earlier recording development.

Use hosted checkout and verified signed webhooks with unique event IDs. Entitlements reflect server-confirmed state, not redirect success. Handle pending, active, grace/past-due, cancelled and refunded events, out-of-order replay and reconciliation. Downgrade blocks new over-quota work after disclosed grace; never silently deletes material or blocks export/deletion. Storage-overage notices and grace periods require product approval before enforcement. Credits expiry, rollover, refund allocation and tax treatment are unresolved and must be presented before purchase.

Institutional sales later require procurement/security review, tenant isolation, contract retention, age/education policies, accessibility, pooled billing and support commitments. Never promise SSO, residency or analytics beyond implemented and contracted scope. No advertising based on private learning content is assumed.
