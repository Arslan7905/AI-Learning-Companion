# Screen specifications

Status: review draft. Each screen requires loading, empty, offline, error, permission-denied and success states where applicable. Use [design tokens](DESIGN_SYSTEM.md), [flows](../Product-Blueprint/USER_FLOWS.md), [feature rules](../Product-Blueprint/FEATURE_SPECIFICATION.md) and [API](../Architecture/API_SPECIFICATION.md).

| Screen / first phase | Required content and actions | Android and Web behavior / acceptance |
| --- | --- | --- |
| Welcome / 1 | Language, mode preference, sign in/create account, guest trial, privacy notices | RTL before authentication; no premature mic request; guest limits visible |
| Authentication / 1 | OIDC redirect, verification/recovery, cancellation, expired session | Android system auth browser/PKCE; Web secure session; return to preserved draft |
| Universal dashboard / 1 | Mode switch, prominent Record, recent activity, course/workspace cards, sync/recovery banners | Desktop sidebar/mobile bottom navigation; no separate disconnected mode dashboards |
| Library / 1 | Course cards, create/archive/search/filter; workspace selector | Offline cached results labeled; no global unauthorized search |
| Course create/settings / 1 | Title, mandatory language(s), icon/color, output language, archive/delete | Inline validation; course language distinct from app/output locale |
| Course detail / 1,3 | Lecture list, materials, latest notes, language, course chat/search/study entry | Tabs collapse on phone; restricted lecture contents never leak in counts/snippets |
| Lecture detail / 1–3 | Audio, retention-aware transcript, PDFs, notes/versions, revision, cards, quizzes, lecture chat | Independently accessible/deletable sections; absent features labeled by release scope |
| Record setup / 1 | Target, number/title, language/auto, retention, local/cloud options, consent and storage check | Compact sheet; create target inline; no complex multi-screen maze |
| Active recording / 1 | Timer, input/status, durable-save indicator, pause/stop, interruption/storage warnings | Android foreground notification; Web foreground/suspension limits visible; assistant cannot cover controls |
| Review/recovery / 1 | Playback, recovered gaps, rename/retarget/languages, save-only/process/export/discard | Stop never auto-processes; recovered material opens here; discard confirms sole-copy loss |
| Sync/activity / 1 | Per-item upload/verification/job state, progress, retry/cancel, conflicts | Poll/pull fallback; status distinguish local saved from cloud verified |
| PDF viewer/upload / 2 | Format/size/page limits, quarantine/extraction states, physical page/source links | Phone full-screen reader; page errors explicit; no silent OCR claim |
| Transcript / 2 | Segmented text, timestamps, language/speaker, uncertainty/correction, retention control | Non-retained state explained; unavailable confidence labeled; corrections mark artifacts stale |
| Note preview/editor / 2 | Output forms/language, teacher/AI labels, citations, draft/save/replace/restore/rename | Desktop split source/editor, mobile toggle; offline draft and revision conflicts preserved |
| Version history / 2 | Original AI/current/user/restored labels, compare, restore, delete specific version | Replace/delete confirmation; original preserved from overwrite but explicitly deletable |
| Chat/assistant / 3,4 | Scope, sources, question, answer/citations, insufficiency and pending states | Floating assistant opens drawer/sheet; lecture/course distinction always visible; session scope phase 4 |
| Study / 3 | Source/language selection, cards due, quiz attempts/explanations, edit/correct | Offline downloaded sets/attempt queue; own progress only; AI grade limitations visible |
| Professional workspace/session / 4 | Session type, common recording review, minutes/summary/decisions/actions, anonymous speakers | Same universal shell; unknown owner/date left blank; no silent external actions |
| Sharing / 4 | Members/roles, scope/restricted lecture grants, invite preview, revoke/transfer | Show offline/export-copy limitations; owner-only controls and last-owner protection |
| Plans/usage/credits / 4 | Tiers, limits, estimates, usage/reservations, currency/tax/renewal terms, hosted checkout | Payment pending until verified; local recording/export still available at quota |
| Administration / 4 | Operational health, audit, permission-limited support requests | Separate privileged role; no default source-content browser |
| Settings/privacy/storage / 1+ | App/output language, device sync, retain defaults, local/cloud usage, export/deletion, consent, sessions | Distinct local removal/cloud deletion; step-up account deletion; training excluded by default |
| Visual review / 5 | Slide/frame/whiteboard regions, OCR/equation uncertainty and corrections | Anchors identify image/page/frame; no automatic trust in recognition |
| Institutional/integrations / 6 | Tenant settings, approved SSO/provisioning, connectors and analytics controls | Requirements gated by discovery; no cross-tenant aggregates without approval |

## Screen interaction acceptance

Record-to-start should need one setup sheet after choosing a target; permission/consent exceptions remain explicit. Navigation away from active capture must keep an obvious return path and must not imply capture stopped. Destructive dialogs name the item, effects on independent derivatives and recoverability. Interrupted uploads and provider errors keep source/draft context.

Each implementation phase must produce reviewed English and Urdu screen states for its scope on phone, tablet/desktop and keyboard/screen reader. Text truncation must not conceal stop/save/delete meaning. UI status cannot claim server success before verification. Backend permission denial must clear stale sensitive panels and explain next action without exposing hidden resource names.
