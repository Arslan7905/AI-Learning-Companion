# Final product requirements

Date: 2026-11-27, Asia/Karachi. Status: Phase 2 specification baseline **for user review**, not implementation authorization. “Final” names the requested deliverable; it does not approve previously unresolved decisions. Assignment: [phase2.md](../../phase2.md). Current Phase 2 means Final Development Specifications in the 29-step sequence, not the preserved six-phase AI Learning Engine plan.

## Authority, terminology and document ownership

The latest explicit user request authorizes this specifications-only phase despite historical Phase 1 stop text in AGENTS/README. Preserve those files. Approved product decisions and precise existing behaviors remain intact. Earlier text explicitly labeled proposed/recommended stays proposed; approval of earlier preparation does not silently approve all candidate durations, quotas, vendors or targets. [Open decisions](../../Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md) record the distinction and any remaining conflicts.

A **mode** changes context, not identity, role, plan or access. A workspace holds permitted content; a course holds lectures; a professional session is its own context. A **version** is saved note/output history, not a mutable overwrite. Local saved, cloud verified, processing complete and user-approved publication are different states. Private-by-default means no implicit sharing with other users, not that cloud AI is end-to-end encrypted.

This file owns requirement ID/name/behavior/priority/platform/dependencies. [Detailed feature specifications](FEATURE_SPECIFICATIONS.md) own interaction and lifecycle elaboration; [journeys](USER_JOURNEYS_AND_WORKFLOWS.md) own sequential scenarios; [acceptance](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) owns one AC group per requirement; [traceability](REQUIREMENTS_TRACEABILITY_MATRIX.md) maps sources, legacy PR IDs and broad future delivery phases. None replaces original architecture, API, database or visual designs. New requirement IDs are permanent; retire with rationale, never reuse.

## Vision, users and goals

A complete learning/productivity companion helps international students and professionals capture, understand, organize, remember and use information. Android and Web start in English/Urdu; iOS is later. Recording reliability, understandable limitations, private data and user ownership are product obligations. One account/universal dashboard serves both modes. Institutions and advanced workflows remain planned expansion. Success is demonstrated by observable acceptance evidence, not claims of perfect speech, AI accuracy, universal offline intelligence or guaranteed survival of every device failure.

Guest, registered user, owner, editor, viewer, platform administrator and future institutional administrator are distinguished in the [feature role matrix](FEATURE_SPECIFICATIONS.md#roles-and-permissions). Student/Professional users are registered users selecting a mode; they do not get separate accounts or automatic grants. Neither subscription nor administrative labels grant private-source access.

## Priorities and proposed release labels

P0 Essential = first usable-product core; P1 Important = intended complete initial platform after foundation; P2 Later = enhancement; Future = explicit expansion. These labels never delete approved scope. Earliest delivery labels below are traceability aids derived from the existing roadmap, not approval to build:

| Label | Existing broad product phase | Boundary |
| --- | --- | --- |
| A0 | 1 Foundation and Recording | Private capture alpha, supporting foundation; no notes claim |
| R1 | 2 AI Learning Engine | First usable notes beta **proposed** as initial usable release; includes accumulated A0 core |
| R2 | 3 Course Intelligence | Subsequent student-learning beta with chat/search/study |
| R3 | 4 Complete Platform | Complete initial commercial product including Professional/collaboration/billing |
| E5 | 5 Advanced Intelligence | Later visual/multilingual enhancement |
| E6 | 6 Expansion | iOS/institutions/integrations/analytics/markets |
| Review | Not assigned | Conditional feature needs placement/policy approval; cannot ship on a guess |

See [initial release scope](INITIAL_RELEASE_SCOPE.md) and OD-01. No mapping of unspecified detailed phases 3–29 is invented. Earliest release is not the only release: security, deletion, export and accessibility extend to each new data type/capability. Conditional/optional rows require honest support detection and approved gating, not pretending they work everywhere. P1 is not a prerequisite to R1 unless expressly listed in its approved scope.

## Source catalog

Source codes in the register and matrix link to actual existing documents. Sections/PR IDs in descriptions identify why they apply. P is the current explicit assignment for elaborations such as manual flashcards, app-lock consideration, profile/recovery and course/session description. Architecture sources are used only to preserve product-facing constraints; this phase adds no implementation algorithms.

| Code | Source and relevant content |
| --- | --- |
| M | [Master: approved product decisions §§3–7; roadmap §9](../../PRE_DEVELOPMENT_INSTRUCTIONS.md) |
| P | [Phase 2 assignment: explicit behavior elaborations §§3–23](../../phase2.md) |
| R | [Product PR-01–18 and release boundaries](PRODUCT_REQUIREMENTS.md) |
| F | [Existing feature behavior, versions, capture, chat, sharing, deletion](FEATURE_SPECIFICATION.md) |
| U | [Existing onboarding, capture, study, professional and lifecycle journeys](USER_FLOWS.md) |
| O | [Offline capabilities, recovery and user-visible sync conflicts](../Architecture/OFFLINE_AND_SYNC.md) |
| A | [Source fidelity, uncertainty, scope and AI reliability; no new design](../Architecture/AI_ARCHITECTURE.md) |
| S | [Identity/permission matrix, consent, private data, controls](../Security-Privacy/SECURITY_AND_PRIVACY.md) |
| L | [Independent lifecycles and proposed policies; numbers remain unapproved](../Database-Design/DATA_LIFECYCLE.md) |
| B | [Tier proposals, limits, credits, cancellation, cost gates](../Business-Model/BUSINESS_MODEL.md) |
| D | [Existing responsive/RTL/accessibility direction; numeric targets proposed](../UI-UX/DESIGN_SYSTEM.md) |
| X | [Existing functional screen states and platform expectations](../UI-UX/SCREEN_SPECIFICATIONS.md) |
| T | [Six broad product phases and staged releases; not the 29-step numbering](../../Development-Planning/DEVELOPMENT_ROADMAP.md) |
| Q | [Existing proposed quality/performance targets; not approved here](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md) |

## Requirement register

Each entry's acceptance reference names executable future scenarios; acceptance is **specified, not run**. Dependencies identify capability preconditions, not permission to implement them now. User/System states who initiates choices and who must enforce the result. Required = delivery obligation; Conditional = scope/capability/policy gate; Optional = optional product capability still subject to approval. An end-user option (for example transcript retention) is required as a choice even if the user declines it.

## 1. Product vision and goals

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### VISION-001 — Learning and productivity purpose

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Support capture, understanding, organization and later study/use for an international audience; a capture-only milestone must disclose its limited scope.

Dependencies: none beyond applicable account/permission/capability rules. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [R](PRODUCT_REQUIREMENTS.md). Acceptance: [AC-VISION-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-vision-001).

### VISION-002 — One account and universal modes

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Student and Professional Modes share one account/dashboard. Switching changes context labels, not identity, membership, stored content or an active recording.

Dependencies: AUTH-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-VISION-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-vision-002).

## 2. User types and roles

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### ROLE-001 — Owner/editor/viewer boundaries

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Enforce current workspace and course/lecture scope for every action; mode and subscription are not permission roles. Collaborative role management arrives at R3.

Dependencies: AUTH-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-ROLE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-role-001).

### ROLE-002 — Limited platform administration

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Platform administration exposes approved operational metadata only; source-content access requires separate explicit, scoped, time-limited approval and audit.

Dependencies: ROLE-001. Review gates: OD-17. Sources: [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-ROLE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-role-002).

### ROLE-003 — Institutional administration boundary

**Priority:** Future. **Earliest release:** E6. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Institutional administration is future approved-tenant scope, not platform-wide access or assumed ownership of personal accounts/materials.

Dependencies: ROLE-001. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-ROLE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-role-003).

## 3. Account and workspace management

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### AUTH-001 — Guest exploration and account claim

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Permit guest exploration but require an account for persistent library saving/sync. Any temporary guest capture must disclose limits and require explicit account claim; no guest cloud auto-upload.

Dependencies: none beyond applicable account/permission/capability rules. Review gates: OD-04. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [U](USER_FLOWS.md). Acceptance: [AC-AUTH-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-001).

### AUTH-002 — Registration and login

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Provide account creation/login through the approved identity experience, notices and verification; enter a private workspace after successful authentication.

Dependencies: none beyond applicable account/permission/capability rules. Review gates: OD-05. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-AUTH-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-002).

### AUTH-003 — Logout and session expiry

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Logout ends account access and isolates cached content from another account. Expired access requires reauthentication; unsynced sources cannot be silently discarded.

Dependencies: AUTH-002. Review gates: OD-05. Sources: [P](../../phase2.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-AUTH-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-003).

### AUTH-004 — Account recovery

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Offer the approved identity recovery path without exposing whether another person's account exists or bypassing verification. Exact methods and lost-factor outcomes require approval.

Dependencies: AUTH-002. Review gates: OD-05. Sources: [P](../../phase2.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-AUTH-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-004).

### AUTH-005 — Profile and language preferences

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow approved profile fields, app language, timezone and separate default output language to be viewed/edited; profile edits do not rewrite source language.

Dependencies: AUTH-002. Review gates: OD-05. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-AUTH-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-005).

### AUTH-006 — Account usage and privacy overview

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show available storage/sync/privacy settings; label unavailable or pending usage. Add plan/credit controls when billing ships, without invented initial allowances.

Dependencies: AUTH-002. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [B](../Business-Model/BUSINESS_MODEL.md). Acceptance: [AC-AUTH-006](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-auth-006).

### WORK-001 — Private workspace creation and visibility

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Create/manage a private workspace and deliberately select it as content context; private workspace is owner-only and modes do not broaden it.

Dependencies: AUTH-002, ROLE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-WORK-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-work-001).

### WORK-002 — Collaborative membership and content context

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Support deliberate collaborative workspace creation/membership while distinguishing workspace content from members' unrelated private content. Ownership/author rights on departure require review.

Dependencies: WORK-001, ROLE-001. Review gates: OD-02. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-WORK-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-work-002).

### WORK-003 — Leave/remove and ownership continuity

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Permit authorized removal and member departure; never remove the last owner without accepted transfer or reviewed deletion. Do not infer content deletion or transfer from departure.

Dependencies: WORK-002, SHARE-002. Review gates: OD-02. Sources: [P](../../phase2.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-WORK-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-work-003).

## 4. Student Mode

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### STUDENT-001 — Dashboard activity plus library

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Combine recent activity, course cards, recent lectures/notes when available, pending work, relevant usage and a prominent Record action on the universal dashboard.

Dependencies: WORK-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-STUDENT-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-student-001).

### STUDENT-002 — Lecture material hub and return

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Course → lectures → materials is the student hierarchy. Present each recording/transcript/PDF/note/study artifact in its lecture with independent controls as its release becomes available.

Dependencies: COURSE-001, LECTURE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-STUDENT-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-student-002).

### STUDENT-003 — Contextual floating assistant

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Offer the assistant throughout the application with explicit lecture/course/session context; unscoped use provides navigation/help only and cannot obscure capture controls or use its microphone.

Dependencies: CHAT-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-STUDENT-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-student-003).

## 5. Professional Mode

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### PRO-001 — Private professional session creation

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Create title/description/type/language/session-label/date context for meetings, seminars, conferences, workshops and professional discussions; reuse the account and private-by-default context.

Dependencies: WORK-001, VISION-002. Review gates: OD-16. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-PRO-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-pro-001).

### PRO-002 — Meeting capture and optional transcript

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Associate professional recording with the selected session; use the same setup, interruption, review, cloud acknowledgement and per-recording transcript retention rules.

Dependencies: PRO-001, RECORD-001, TRANS-003. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-PRO-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-pro-002).

### PRO-003 — Minutes, decisions and action items

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Generate session summary, key points, minutes, decisions and actions with evidence; leave unstated owner/due date unknown and label suggested versus stated commitments.

Dependencies: PRO-002, NOTES-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-PRO-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-pro-003).

### PRO-004 — Professional output lifecycle

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Each professional output can be edited, regenerated as a candidate, versioned/restored/renamed, independently deleted and deliberately exported/shared within permissions.

Dependencies: PRO-003, NOTES-003. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-PRO-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-pro-004).

### PRO-005 — Professional history, search and chat

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show previous sessions and authorized session search with a session-scoped assistant; scope of any cross-session intelligence requires review rather than global implied access.

Dependencies: PRO-001, CHAT-003. Review gates: OD-16. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-PRO-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-pro-005).

## 6. Course and lecture management

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### COURSE-001 — Create a named multilingual course

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Request a course name and preferred language on creation; allow additional course languages and description without tying them to app/output language.

Dependencies: WORK-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-COURSE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-course-001).

### COURSE-002 — Edit, organize and archive

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Edit course title/description/languages and supported icon/color; archive without deleting materials. Existing content/permissions do not change from metadata edits.

Dependencies: COURSE-001. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-COURSE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-course-002).

### COURSE-003 — Course and lecture discovery

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Find authorized courses/lectures by their available titles/labels and distinguish local cached results; content-wide evidence search arrives later.

Dependencies: COURSE-001. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-COURSE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-course-003).

### COURSE-004 — Course deletion and recovery boundary

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Before course deletion preview descendants and recovery consequences; preserve unrelated courses, deny stale resurrection and restore only under approved policy.

Dependencies: COURSE-001, PRIVACY-002. Review gates: OD-07. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-COURSE-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-course-004).

### LECTURE-001 — Create/edit lecture context

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Create title/number/date/languages under one course; inherit language hints with override. Numbers are labels, not identity; duplicates warn without overwriting a lecture.

Dependencies: COURSE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-LECTURE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-lecture-001).

### LECTURE-002 — Associate multiple materials

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Associate audio and later multiple PDFs/transcripts/note versions/study sets with the intended lecture. New material must not move/overwrite older content silently.

Dependencies: LECTURE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-LECTURE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-lecture-002).

### LECTURE-003 — Independent lecture lifecycle

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow permitted lecture editing/deletion with descendant preview and approved recovery; never remove its course or sibling lectures as an implicit side effect.

Dependencies: LECTURE-001, PRIVACY-002. Review gates: OD-07. Sources: [P](../../phase2.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-LECTURE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-lecture-003).

## 7. Recording

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### RECORD-001 — Prominent compact setup

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Record requests target/course/lecture or workspace/session, title/number, speech hints/auto where supported, output language, retention and relevant options; reuse known context and permit inline target creation.

Dependencies: LECTURE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-RECORD-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-001).

### RECORD-002 — Permission, consent and storage preflight

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Before capture check microphone availability/permission and usable local storage, show recording acknowledgement, and never show active capture before successful microphone start.

Dependencies: RECORD-001, PRIVACY-004. Review gates: OD-06. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-RECORD-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-002).

### RECORD-003 — Start, pause, resume and duration

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Offer Start/Pause/Resume/Stop, status/input indication and media duration excluding pauses; distinguish interruptions/gaps from recorded audio.

Dependencies: RECORD-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-RECORD-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-003).

### RECORD-004 — Durable local recording segments

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** System.

Frequently save recoverable local segments independent of network/provider success and preserve every segment already reported as durably saved; saving frequency/device thresholds remain technical gates.

Dependencies: RECORD-003. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-RECORD-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-004).

### RECORD-005 — Interruptions and space exhaustion

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Detect microphone/OS/storage/route interruptions where available, safely stop or mark gaps, preserve captured portions and display specific problem/recovery status; never auto-restart the microphone after reboot/revocation.

Dependencies: RECORD-004. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-RECORD-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-005).

### RECORD-006 — Crash/shutdown recovery and corruption

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

On reopening expose recoverable committed audio, incomplete/corrupt portions and actual gaps for review/export; do not discard an entire session because one portion failed.

Dependencies: RECORD-004. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-RECORD-006](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-006).

### RECORD-007 — Stop and mandatory review

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Stop finalizes local capture into review with playback, duration/gaps, title/target, rename, save-only, process, retention, export and discard/delete confirmation. Stop never authorizes cloud AI.

Dependencies: RECORD-003. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [U](USER_FLOWS.md). Acceptance: [AC-RECORD-007](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-007).

### RECORD-008 — Explicit processing approval

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Explain source set, cloud transfer, output language/forms and estimated usage before scheduling AI. Record an explicit pending request offline; capability failure cannot silently switch to cloud.

Dependencies: RECORD-007, NOTES-001. Review gates: OD-11. Sources: [F](FEATURE_SPECIFICATION.md), [B](../Business-Model/BUSINESS_MODEL.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-RECORD-008](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-record-008).

## 8. Transcription

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### TRANS-001 — English, Urdu and mixed speech

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Support English/Urdu transcription with manual language hints and suitable automatic detection; mixed-language uncertainty/limitations are visible and user correction is possible.

Dependencies: RECORD-008. Review gates: OD-11. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-TRANS-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-trans-001).

### TRANS-002 — Timestamped uncertain transcript

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show transcript time references, language and anonymous speakers where supported; expose uncertain speech and confidence only when available/calibrated, never invented content/probabilities.

Dependencies: TRANS-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-TRANS-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-trans-002).

### TRANS-003 — Per-recording transcript retention

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow retained versus temporary processing-only transcript choice independently of audio/notes. Non-retained text must not remain secretly searchable after its approved processing window.

Dependencies: RECORD-007, PRIVACY-002. Review gates: OD-07. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-TRANS-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-trans-003).

### TRANS-004 — Transcript correction and search

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Permit authorized correction of retained transcript with revision provenance and local text finding; broader cross-lecture search arrives at R2. Corrections mark dependent notes stale, not rewrite them.

Dependencies: TRANS-002, TRANS-003. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-TRANS-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-trans-004).

### TRANS-005 — Status, failure and retry

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Distinguish offline local capability, cloud queued/running/partial/failed/complete/cancelled states; preserve source and allow retry/cancel without duplicate artifacts or logical charges.

Dependencies: TRANS-001, SYNC-003. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-TRANS-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-trans-005).

## 9. PDF and learning-material management

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### MATERIAL-001 — Multiple lecture PDFs and preview

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Add multiple PDFs including PDF slide decks to a lecture, preview their pages, rename/remove independently and keep their course/lecture association.

Dependencies: LECTURE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-MATERIAL-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-material-001).

### MATERIAL-002 — Extraction status and page fidelity

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Expose upload/validation/extraction progress, usable pages and failed pages; references identify actual physical PDF pages rather than invented locations.

Dependencies: MATERIAL-001. Review gates: OD-11. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-MATERIAL-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-material-002).

### MATERIAL-003 — Unsupported, corrupt and oversized files

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Explain unsupported/password-protected/corrupt/oversized/scanned-only input with retry/export-to-PDF/OCR-later guidance; no native-slide conversion or handwriting support is implied initially.

Dependencies: MATERIAL-001. Review gates: OD-09. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-MATERIAL-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-material-003).

### MATERIAL-004 — Permitted document search and new material

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Make successful permitted PDF text available to its lecture and course search; new files offer regeneration while preserving existing notes and access restrictions.

Dependencies: MATERIAL-002, CHAT-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-MATERIAL-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-material-004).

## 10. AI notes and summaries

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### NOTES-001 — Select sources, forms and output language

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Select available recordings/transcripts/PDFs and output forms/language deliberately, with source availability, cloud transfer acknowledgement and estimate before processing.

Dependencies: RECORD-007. Review gates: OD-11. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [P](../../phase2.md). Acceptance: [AC-NOTES-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-001).

### NOTES-002 — Grounded learning output content

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Generate detailed notes, shorter revision notes, summaries, key points, definitions, examples and teacher explanations. Separate source statements, possible emphasis/repetition and AI-added explanation.

Dependencies: NOTES-001. Review gates: OD-11. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-NOTES-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-002).

### NOTES-003 — Edit, preserve original and save versions

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Permit drafts/editing/save-new and rename; preserve the original generated snapshot from automatic overwrite and label AI/user origin. Intentional user deletion remains allowed.

Dependencies: NOTES-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-NOTES-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-003).

### NOTES-004 — Replace, restore and delete versions

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Replace requires confirmation and preserves history; restore creates a new saved version from a prior one. Delete individual/current/original versions only after effects are explained; never impose undeletable history.

Dependencies: NOTES-003. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-NOTES-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-004).

### NOTES-005 — Regeneration and concurrent drafts

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

New sources/corrections offer regeneration into a candidate, never auto-promote it. Concurrent edits preserve both versions and require explicit resolution.

Dependencies: NOTES-003, SYNC-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-NOTES-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-005).

### NOTES-006 — Citations and missing source behavior

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Attach reliable audio/PDF references where available; identify unsupported/AI explanations. Removed/forbidden sources show unavailable without retaining hidden source text as a workaround.

Dependencies: NOTES-002, PRIVACY-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-NOTES-006](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-006).

### NOTES-007 — Incomplete/failing generation

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show partial/failed/cancelled work distinctly, preserve valid existing notes and source material, offer safe retry and label incomplete artifacts.

Dependencies: NOTES-001, SYNC-003. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-NOTES-007](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-notes-007).

## 11. Flashcards and quizzes

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### STUDY-001 — Generate and manually create flashcards

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Create front/back flashcards from selected permitted lecture material or manually; generated cards are labeled AI-generated and include available source references.

Dependencies: NOTES-006. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-STUDY-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-study-001).

### STUDY-002 — Flashcard review and personal progress

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Offer revision sessions and personal progress for saved cards, including downloaded offline review; exact scheduling/personalization rules are not finalized.

Dependencies: STUDY-001. Review gates: OD-15. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-STUDY-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-study-002).

### STUDY-003 — Quiz creation, types and editing

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Generate/edit/regenerate/delete source-linked multiple-choice and short-answer quizzes; retain an existing usable set until replacement is chosen. Additional question types need approval.

Dependencies: NOTES-006. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-STUDY-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-study-003).

### STUDY-004 — Quiz attempt, score, explanation and retry

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Check answers, show results/explanations/available evidence and allow a fresh retry. AI short-answer grading is disclosed, correctable and not a formal assessment guarantee.

Dependencies: STUDY-003. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-STUDY-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-study-004).

## 12. AI chat and search

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### CHAT-001 — Lecture-scoped questions

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Accept questions for one explicitly selected lecture and answer using only its permitted available material; scope cannot widen silently.

Dependencies: NOTES-006, ROLE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-CHAT-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-chat-001).

### CHAT-002 — Course-wide questions and search

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Search/answer across selected course lectures, retained transcripts, PDFs and notes only within current permissions; source coverage/incomplete availability is visible.

Dependencies: CHAT-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-CHAT-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-chat-002).

### CHAT-003 — Evidence, contradictions and general knowledge

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Cite supported answers; state missing/conflicting evidence without inventing consensus; clearly label any optional general explanation as not sourced from the lecture.

Dependencies: CHAT-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-CHAT-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-chat-003).

### CHAT-004 — History, language and independent deletion

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Keep permitted conversation history with explicit output language; user can delete a conversation independently. History is not automatically promoted to authoritative course content.

Dependencies: CHAT-001. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-CHAT-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-chat-004).

## 13. Offline functionality

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### OFFLINE-001 — Offline capture, replay and local saving

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Signed-in users can capture/save/replay local audio without internet. Distinguish local saved from cloud synchronized; guest temporary limits still apply.

Dependencies: RECORD-004. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-OFFLINE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-offline-001).

### OFFLINE-002 — Downloaded content and note drafts

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Open already downloaded permitted materials and edit available note drafts offline; unavailable local files show a download-when-online action, not false availability.

Dependencies: NOTES-003. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-OFFLINE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-offline-002).

### OFFLINE-003 — Supported offline transcription/basic assistance

**Priority:** P1. **Earliest release:** R2. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Expose on-device transcription/basic assistance only when verified for that device/language; explain model/download/capability state. Do not silently send to cloud.

Dependencies: TRANS-001. Review gates: OD-11. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-OFFLINE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-offline-003).

### OFFLINE-004 — Optional lightweight local AI

**Priority:** P2. **Earliest release:** Review. **Platform:** Android/Web. **Delivery:** Optional. **Control:** User/System.

Optional local generative assistance may be offered only after device/language/battery/privacy validation and explicit user choice; full offline AI is never universal.

Dependencies: OFFLINE-003. Review gates: OD-11. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-OFFLINE-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-offline-004).

## 14. Cloud synchronization

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### SYNC-001 — Automatic resumable transfer

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Reconnect automatically resumes authorized pending metadata/media transfer subject to device/network policy, from retained progress; retries must not create duplicate visible copies.

Dependencies: AUTH-002, OFFLINE-001. Review gates: OD-19. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-SYNC-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-sync-001).

### SYNC-002 — Conflicting edits preserve both copies

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

When two devices edit the same content, preserve both meaningful changes and show a conflict choice; no silent overwrite of notes/transcripts or metadata.

Dependencies: SYNC-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-SYNC-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-sync-002).

### SYNC-003 — Recover pending jobs without duplicates

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Reconnect submits previously approved pending processing and recovers interrupted work; failed/cancelled status remains honest, with one logical artifact/charge per request.

Dependencies: SYNC-001, RECORD-008. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [A](../Architecture/AI_ARCHITECTURE.md). Acceptance: [AC-SYNC-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-sync-003).

### SYNC-004 — Deletion/revocation wins over stale devices

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Stale edits cannot resurrect deleted content or restore revoked permissions. Connected clients stop access; offline-copy limits are disclosed until reconnect.

Dependencies: SYNC-001, ROLE-001, PRIVACY-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-SYNC-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-sync-004).

## 15. Collaboration and sharing

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### SHARE-001 — Deliberate course/lecture sharing

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Owner previews recipients, role and exact course/lecture scope before sharing. A collaborative workspace never automatically includes personal items; restricted lectures need explicit permission.

Dependencies: WORK-002, ROLE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-SHARE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-share-001).

### SHARE-002 — Invitation acceptance and permission management

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Require authenticated invited identity acceptance, expired/replayed invitation handling, owner-only grant changes and accepted owner transfer; editors/viewers cannot manage billing/membership.

Dependencies: SHARE-001. Review gates: OD-02. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-SHARE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-share-002).

### SHARE-003 — Revoke and disclose delivered-copy limits

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Revocation denies new server reads/jobs/search/citations/exports and informs affected users; prior offline/exported copies cannot be promised remotely erased.

Dependencies: SHARE-002, SYNC-004. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-SHARE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-share-003).

### SHARE-004 — Selected-material/output sharing boundary

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Support deliberate sharing of selected learning materials/outputs only with approved grant/export semantics; never broaden to sibling recordings or whole courses by implication.

Dependencies: SHARE-001, PRIVACY-003. Review gates: OD-03. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-SHARE-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-share-004).

## 16. Notifications and settings

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### SETTING-001 — Visible notifications and work status

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Provide persistent in-app recording/interruption/recovery/upload/processing/conflict/usage status; platform recording notifications follow requirements. No new reminder/email/push system is assumed.

Dependencies: RECORD-003, SYNC-001. Review gates: —. Sources: [P](../../phase2.md), [F](FEATURE_SPECIFICATION.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-SETTING-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-setting-001).

### SETTING-002 — Independent language controls

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Keep app locale, course/lecture speech languages and generated-output language separate; retain explicit overrides and suitable auto-detection controls.

Dependencies: AUTH-005, COURSE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-SETTING-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-setting-002).

### SETTING-003 — Sync, local storage and retention settings

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Let users review network/device sync preference, local/cloud storage and default recording-retention choices; per-recording explicit choice takes precedence. Explain local removal separately from cloud deletion.

Dependencies: AUTH-006, SYNC-001. Review gates: OD-19. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [O](../Architecture/OFFLINE_AND_SYNC.md). Acceptance: [AC-SETTING-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-setting-003).

## 17. Subscription and usage management

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### BILL-001 — Approved tier structure without invented prices

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Represent Free, Student Plus, Student Pro, Professional and future Institutional offers according to approved entitlements; persistent saving still requires an account and privacy/export are baseline controls.

Dependencies: AUTH-006. Review gates: OD-14. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [B](../Business-Model/BUSINESS_MODEL.md), [P](../../phase2.md). Acceptance: [AC-BILL-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-bill-001).

### BILL-002 — Recording, storage and AI usage limits

**Priority:** P0. **Earliest release:** R1. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show measured/estimated recording hours, storage and AI usage as applicable, with clear unknown/pending state. At quota, block new over-quota cloud work, never local recording/export/deletion or silent data retention loss.

Dependencies: AUTH-006, NOTES-001. Review gates: OD-14. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [B](../Business-Model/BUSINESS_MODEL.md). Acceptance: [AC-BILL-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-bill-002).

### BILL-003 — Extra AI credits and purchase clarity

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow approved extra-credit offers with cost/units/expiry/refund terms disclosed before purchase; added credits never widen permissions or waive safety limits.

Dependencies: BILL-001, BILL-002. Review gates: OD-14. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [B](../Business-Model/BUSINESS_MODEL.md). Acceptance: [AC-BILL-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-bill-003).

### BILL-004 — Plan changes, cancellation and payment rollout

**Priority:** P1. **Earliest release:** R3. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Show current plan/renewal and approved change/cancel/grace consequences. International/regional methods follow later eligibility decisions; downgrade/cancel does not silently delete existing data.

Dependencies: BILL-001. Review gates: OD-14. Sources: [P](../../phase2.md), [B](../Business-Model/BUSINESS_MODEL.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-BILL-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-bill-004).

## 18. Security and privacy

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### PRIVACY-001 — Private secure access and data handling

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Protect stored/transferred materials and account sessions under approved security requirements; deny unauthorized access to files, derived answers, versions and exports. Never claim end-to-end encrypted cloud AI.

Dependencies: ROLE-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-PRIVACY-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-001).

### PRIVACY-002 — Independent deletion and retention

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow audio/transcript/PDF/notes/individual versions/study/chat deletion independently as each ships, distinguish local removal/cloud delete, explain surviving derivatives and offer explicit derivative purge.

Dependencies: WORK-001. Review gates: OD-07. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-PRIVACY-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-002).

### PRIVACY-003 — Authorized data export

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Allow user-controlled export of permitted originals and learning content/versions/metadata with a missing-item manifest; export failure preserves originals and excludes others' private progress/secrets.

Dependencies: AUTH-002, ROLE-001. Review gates: OD-08. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [F](FEATURE_SPECIFICATION.md), [L](../Database-Design/DATA_LIFECYCLE.md). Acceptance: [AC-PRIVACY-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-003).

### PRIVACY-004 — Recording consent and sensitive-data notice

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Before recording explain recording/privacy responsibilities and require the approved acknowledgement; acknowledgement is not proof of all participants' lawful consent or universal compliance.

Dependencies: none beyond applicable account/permission/capability rules. Review gates: OD-06. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [P](../../phase2.md). Acceptance: [AC-PRIVACY-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-004).

### PRIVACY-005 — No training by default and separate consent

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Exclude private content from training by default. Any later improvement opt-in must be explicit, informed, separate and revocable for future use under reviewed provider terms; no preselection/bundling.

Dependencies: none beyond applicable account/permission/capability rules. Review gates: OD-20. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md). Acceptance: [AC-PRIVACY-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-005).

### PRIVACY-006 — Verified account deletion

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Require appropriate verification/confirmation, preview owned/shared effects and exports, stop new access/processing, report deletion progress and approved exceptions; never claim erasure complete while required copies remain.

Dependencies: AUTH-002, PRIVACY-002, PRIVACY-003. Review gates: OD-02,OD-06,OD-07. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [L](../Database-Design/DATA_LIFECYCLE.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [P](../../phase2.md). Acceptance: [AC-PRIVACY-006](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-006).

### PRIVACY-007 — Privacy settings and content-free diagnostics

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Expose privacy/session/retention controls and avoid sensitive source text, passwords, tokens and keys in diagnostics, activity notifications or default support views.

Dependencies: AUTH-006. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [S](../Security-Privacy/SECURITY_AND_PRIVACY.md), [F](FEATURE_SPECIFICATION.md). Acceptance: [AC-PRIVACY-007](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-007).

### PRIVACY-008 — App lock and supported biometrics

**Priority:** P1. **Earliest release:** Review. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Specify app-lock/biometric protection where supported after policy approval; app lock does not replace account authorization and biometric failure must not silently expose private content.

Dependencies: AUTH-002. Review gates: OD-13. Sources: [P](../../phase2.md). Acceptance: [AC-PRIVACY-008](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-privacy-008).

## 19. Accessibility and usability

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### UX-001 — Approachable consistent navigation

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Preserve modern friendly/colorful/professional presentation, subtle course cards, desktop sidebar/mobile bottom navigation and beginner-readable states without designing new screens here.

Dependencies: STUDENT-001. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [D](../UI-UX/DESIGN_SYSTEM.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-UX-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-ux-001).

### UX-002 — English/Urdu and mixed-direction readability

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Provide English/Urdu interfaces and appropriate RTL/mixed-language text behavior; do not mirror media-time meanings or silently translate source content.

Dependencies: SETTING-002. Review gates: —. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [D](../UI-UX/DESIGN_SYSTEM.md). Acceptance: [AC-UX-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-ux-002).

### UX-003 — Accessible critical journeys

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Make recording/recovery/save/delete/permission flows usable with keyboard/screen reader/text scaling and non-color status. Existing numerical accessibility targets remain approval proposals.

Dependencies: UX-001. Review gates: OD-12. Sources: [P](../../phase2.md), [D](../UI-UX/DESIGN_SYSTEM.md), [Q](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md). Acceptance: [AC-UX-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-ux-003).

### UX-004 — Observable performance and reliability claims

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** System.

Measure responsiveness, recording gaps, recovery, processing latency and cost on approved devices/datasets; show pending work honestly and publish limits instead of unapproved guarantees.

Dependencies: RECORD-004. Review gates: OD-10. Sources: [P](../../phase2.md), [Q](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md). Acceptance: [AC-UX-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-ux-004).

## 20. Platform-specific requirements

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### ANDROID-001 — Native Android capture and local capability

**Priority:** P0. **Earliest release:** A0. **Platform:** Android. **Delivery:** Required. **Control:** User/System.

Support permitted microphone use, required recording notification, local storage/recovery and capability-dependent background/offline operation under actual Android restrictions.

Dependencies: RECORD-006, OFFLINE-001. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-ANDROID-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-android-001).

### WEB-001 — Browser capability and responsive operation

**Priority:** P0. **Earliest release:** A0. **Platform:** Web. **Delivery:** Required. **Control:** User/System.

Support browser permission/storage checks, approved capture types, resumable upload and responsive desktop/mobile workflows; clearly disclose tab/suspension/eviction and offline limitations.

Dependencies: RECORD-007, SYNC-001. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [X](../UI-UX/SCREEN_SPECIFICATIONS.md). Acceptance: [AC-WEB-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-web-001).

### PLATFORM-001 — Capability disclosure across platforms

**Priority:** P0. **Earliest release:** A0. **Platform:** Android/Web. **Delivery:** Required. **Control:** User/System.

Separate available, unsupported, not downloaded and queued-online behavior per platform/device/language; Web local storage is browser-managed, and iOS is a future target.

Dependencies: ANDROID-001, WEB-001. Review gates: OD-10. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [O](../Architecture/OFFLINE_AND_SYNC.md), [R](PRODUCT_REQUIREMENTS.md). Acceptance: [AC-PLATFORM-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-platform-001).

## 21. Future capabilities

Required behavior is defined below. User-controlled choices and system-enforced outcomes are separate in each entry; optional/conditional scope is explicitly labeled. No additional optional capability is implied beyond the listed choices. Dependencies and earliest release identify later work without reducing the full product.

### FUTURE-001 — Visual lecture understanding

**Priority:** P2. **Earliest release:** E5. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Later support visual slides/whiteboards/handwriting/diagrams/equations with uncertain recognition and source references, following approved visual-input scope.

Dependencies: NOTES-006. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md). Acceptance: [AC-FUTURE-001](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-001).

### FUTURE-002 — Advanced multilingual intelligence

**Priority:** P2. **Earliest release:** E5. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Improve code switching and additional language capabilities after reviewed per-language evaluation; English/Urdu baseline remains required from initial releases.

Dependencies: TRANS-001, UX-002. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md). Acceptance: [AC-FUTURE-002](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-002).

### FUTURE-003 — iOS expansion

**Priority:** Future. **Earliest release:** E6. **Platform:** iOS. **Delivery:** Conditional. **Control:** User/System.

Deliver later iOS scope through its separately approved phase; do not turn it into an initial Android/Web requirement.

Dependencies: PLATFORM-001. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md). Acceptance: [AC-FUTURE-003](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-003).

### FUTURE-004 — Institutional deployments

**Priority:** Future. **Earliest release:** E6. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Support schools/universities/organizations later with approved isolation, administrator responsibilities, contractual controls and pooled/negotiated plans; no invented enterprise access model.

Dependencies: ROLE-003, BILL-001. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md), [B](../Business-Model/BUSINESS_MODEL.md). Acceptance: [AC-FUTURE-004](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-004).

### FUTURE-005 — External integrations and new markets

**Priority:** Future. **Earliest release:** E6. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Add selected integrations and international/regional market support only after approved permission/data/cost/legal requirements; no automatic external actions are assumed.

Dependencies: ROLE-001. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md), [B](../Business-Model/BUSINESS_MODEL.md). Acceptance: [AC-FUTURE-005](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-005).

### FUTURE-006 — Advanced analytics

**Priority:** Future. **Earliest release:** E6. **Platform:** Android/Web. **Delivery:** Conditional. **Control:** User/System.

Later analytics is purpose-limited, privacy-reviewed and permission-bound; it must not expose source text or other users' personal study history by implication.

Dependencies: PRIVACY-001. Review gates: OD-18. Sources: [M](../../PRE_DEVELOPMENT_INSTRUCTIONS.md), [T](../../Development-Planning/DEVELOPMENT_ROADMAP.md). Acceptance: [AC-FUTURE-006](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md#ac-future-006).

## Non-functional and cross-cutting acceptance

Reliability/integrity: RECORD-004–006, SYNC-001–004 and UX-004; privacy/security: ROLE-001 and PRIVACY-001–008; source fidelity: TRANS-002, NOTES-006 and CHAT-003; usable international access: UX-001–003 and PLATFORM-001. These are included in the 101-row register, not uncounted promises. Numeric proposals in existing lifecycle/design/quality documents require explicit approval before becoming release gates; OD-07/09/10/11/12 preserve that status. No new latency, storage, accuracy, retention, accessibility or price number is invented here.

## Dependencies, unresolved decisions and completion

Account/permission/recording/offline foundations precede cloud learning; learning sources/versions precede course intelligence; collaboration/professional/billing follow as in the original roadmap. Study history remains personal; source/output retention controls apply at every stage. Prohibited future features cannot be made available by a mode switch or credit purchase.

All material undecided policies are in [open decisions and risks](../../Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md), with affected IDs, blocker, options and approver. Product review is required before implementing a gated behavior. This baseline is ready for subsequent authorized design only where its decisions are resolved; it does not choose providers/authentication, synchronization algorithms, data structures, endpoints or screen designs. Stop for review after the [completion report](../../Reports/PHASE_02_COMPLETION_REPORT.md).

