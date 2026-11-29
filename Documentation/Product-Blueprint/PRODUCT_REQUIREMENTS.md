# Product requirements

Status: review draft, 2026-11-24. Authority: [master instructions](../../PRE_DEVELOPMENT_INSTRUCTIONS.md). Approved requirements below preserve that source; numerical targets and policies marked proposed require review. No development is authorized by this document.

## Vision and audience

AI Learning Companion helps people capture, understand, organize, remember and use information. Students organize courses and lectures; professionals organize workspaces and sessions for meetings, seminars, conferences and workshops. Initial delivery is Android and Web for an international audience, with English and Urdu, including mixed-language speech. iOS and institutional expansion follow later. A single account and universal dashboard support both modes; switching mode changes labels and recommendations, never ownership or permissions.

## Requirement register and delivery traceability

Each identifier is stable. The feature specification owns behavior, architecture owns implementation boundaries, and phase acceptance must provide evidence for the identifiers delivered. Features deferred to later phases remain product requirements.

| ID | Required outcome | First phase | Verification |
| --- | --- | --- | --- |
| PR-01 | Universal dashboard, Student/Professional switch, recent activity and library, desktop sidebar/mobile bottom navigation, subtle course cards and floating contextual assistant | 1 shell; 3 assistant; 4 professional | Screen and navigation journeys |
| PR-02 | Prominent Record; course/workspace, lecture/session number, languages/options; simple capture; review before cloud AI | 1 | Recording and cancellation journeys |
| PR-03 | Course → lectures → independent audio, optional transcript, PDFs/slides, notes/versions, revision, cards, quizzes and scoped chat | 1–3 | Lifecycle and scope tests |
| PR-04 | Separate app, course/lecture and output languages; course language required; multiple languages and suitable detection | 1 settings; 2 processing | English/Urdu/RTL/code-switch evaluations |
| PR-05 | Detailed/revision notes, summary, important points, definitions, examples, teacher explanations, emphasis/repetition | 2 | Grounded artifact evaluations |
| PR-06 | Editable notes; preserve original AI output; save/replace with confirmation, restore, rename, delete individual versions; upload never auto-overwrites | 2 | Version race and regeneration tests |
| PR-07 | Source-grounded answers with audio timestamps/PDF pages, uncertainty/correction and teacher/AI distinction | 2–3 | Citation and unsupported-claim evaluations |
| PR-08 | Professional transcripts when requested, minutes, summaries, key points, decisions and action items | 4 | Professional session evaluation |
| PR-09 | Private and collaborative workspaces; owners/editors/viewers; deliberate sharing; separate course and lecture access | 1 isolation; 4 collaboration | Authorization matrix and revocation |
| PR-10 | Offline recording/durable local audio; supported on-device transcription/basic processing; optional lightweight AI only on capable devices | 1 foundation; 2 transcription | Device capability/failure tests |
| PR-11 | Resumable automatic sync on return, deduplication, job recovery and safe conflicts; segmented recording/interruption recovery | 1 | Fault injection and data integrity |
| PR-12 | Independent retention/deletion, course/account deletion, recovery where feasible and export | 1 foundations; each phase completes its data types | Deletion/export/restore tests |
| PR-13 | Encryption, secure identity/permissions/local handling, minimized logs and applicable international privacy review | Every phase | Security and launch review |
| PR-14 | No training on private materials by default; separate informed optional improvement consent | 1 policy; later opt-in only after approval | Provider configuration/consent audit |
| PR-15 | Free, Student Plus, Student Pro, Professional, Institutional; extra AI credits; international then regional payments; prices after cost evaluation | 4; institutional 6 | Metering/payment reconciliation |
| PR-16 | Guest trial; account required for persistent saving/sync | 1 | Guest expiry and account-claim journey |
| PR-17 | Visual lectures/slides/whiteboard/handwriting/diagrams/equations and improved multilingual understanding | 5 | Visual ground-truth benchmark |
| PR-18 | iOS, institutions, integrations, analytics and additional markets | 6 | Platform and tenant acceptance |

## Core journeys and release boundaries

Recording is the highest-priority engineering capability. A network or provider failure must not discard locally committed audio. Android is the primary reliable long-session capture target; Web offers capture only within documented browser capabilities. Neither promises survival of every OS, hardware, storage or user-clear-data event.

Phase 1 is a private recording alpha, Phase 2 a note-generation beta, Phase 3 a student learning beta, Phase 4 the complete commercial platform, Phase 5 advanced intelligence and Phase 6 expansion. Early releases must state their available scope; scaffolding a screen is not completing a feature.

Success indicators: recovery of every committed recording segment in the tested fault matrix; no unauthorized source retrieval; no silent note loss; successful independent deletion/export; useful grounded English and Urdu outputs. Numeric test targets live in [quality](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md), rather than being commercial promises.

## Proposed defaults and unresolved decisions

Recommendations are not approved product changes. Decision owners are roles to be assigned before implementation. The [report](../../PRE_DEVELOPMENT_REPORT.md) is the central decision register.

- Guest capture uses a temporary crash-recovery buffer, no cloud upload or durable user library. Explicit account creation claims the buffer; otherwise offer immediate export/discard and expire it. This reconciles guest recording safety with the account requirement for persistent saving.
- Initial account audience: recommend adults for early beta pending age/child privacy review; student scope includes future younger users and is not removed. Product/legal must approve audience before real-user signup.
- Propose Android minimum API 26, current store-required target at release; confirm device coverage and library compatibility in Phase 1 milestone A.
- Proposed storage/deletion windows, media limits and usage budgets are documented centrally in [lifecycle](../Database-Design/DATA_LIFECYCLE.md) and [business](../Business-Model/BUSINESS_MODEL.md).
- Authentication vendor, cloud region/vendor, first AI provider/models, legal markets, payment merchant coverage, institutional requirements and prices remain decision gates.

## Non-goals of preparation

No application code, migrations, infrastructure configuration, provider provisioning, purchases or deployments. Preparation stops for review. See [flows](USER_FLOWS.md), [feature behavior](FEATURE_SPECIFICATION.md) and [roadmap](../../Development-Planning/DEVELOPMENT_ROADMAP.md).
