# Detailed product feature specifications

Date: 2026-11-27. Review baseline for [Phase 2](../../phase2.md), specifications only. This plural-named deliverable elaborates the preserved [FEATURE_SPECIFICATION.md](FEATURE_SPECIFICATION.md); neither original file nor approved decisions are rewritten. [Final requirements](FINAL_PRODUCT_REQUIREMENTS.md) own IDs/priorities, [acceptance](../../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) owns measurable outcomes, [release scope](INITIAL_RELEASE_SCOPE.md) owns delivery boundaries and [open decisions](../../Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md) owns unsettled policies.

Functional rules below apply only when the relevant capability ships, not all at the first release. Feature IDs connect through the matrix. Detailed technical implementation, data structures, APIs and visual designs remain outside this phase.

## FEAT-01

### Roles and permissions

Applies: ROLE-001–003, WORK-001–003, SHARE-001–004, PRIVACY-001. All actions require current authorized scope, not simply a role label. “Registered” means an authenticated account; Student/Professional are mode choices. Owner/editor/viewer are workspace/content permissions; a subscription never grants access to somebody else's material.

| User/role | Access | Create | Edit | Delete | Share | Manage | Exclusions |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Guest | Permitted exploration and, if approved, own temporary capture | Temporary trial content only | Own temporary review fields where enabled | Own trial buffer | Immediate permitted export only; no live collaboration | Trial choices, language | No durable cloud library, cross-device sync or another user's materials |
| Registered user | Own account/private workspace and explicitly granted shared scope | Own permitted courses/lectures/materials | Own permitted content | Own authorized items with confirmation | Only with owner/grant permission | Own preferences, sessions, export/deletion | No automatic collaborator, institutional or platform authority |
| Student-mode user | Same registered identity and grants | Student learning workflow in permitted scope | Same role permissions | Same role permissions | Same role permissions | Mode-specific context only | Mode is not an access role |
| Professional-mode user | Same registered identity and grants | Sessions in permitted scope when shipped | Same role permissions | Same role permissions | Same role permissions | Mode-specific context only | No implicit recording of others or sharing |
| Workspace owner | Workspace and permitted content in it | Courses/sessions/materials in scope | Granted content and membership policy | Workspace/content with explicit confirmation | Named course/lecture recipients/grants | Invitations, members, billing, accepted ownership transfer | Cannot access members' unrelated private workspaces or private progress/chat by default |
| Editor/member | Only granted course/lecture/session scope | Content in granted scope | Content/notes in granted scope | Content/versions in granted scope with confirmation | No independent membership changes; selected export of permitted content is allowed | Own personal attempts/preferences | No membership/billing/workspace deletion or restricted lecture without grant |
| Viewer/member | Read/download/export granted content | Own questions/attempts where permitted, not shared source creation | Own private interactions only | Own private conversations/attempt records where supported | Permitted exported copy; no new live grants | Own preferences | No shared-content edit/delete, membership or billing |
| Platform administrator | Approved operational metadata | Approved operational records | Approved support operations | Only approved support processes | No default content sharing authority | Assigned admin functions with audit | No default source-content access; temporary access requires separate approval/expiry |
| Institutional administrator — future | Approved tenant scope after discovery | Only approved tenant operations | Only approved tenant operations | Only approved tenant operations | Approved tenant policy, never arbitrary personal material | Approved institution controls | No cross-tenant/platform-wide authority; details remain OD-18 |

The existing owner/editor/viewer matrix is preserved, including viewer export rights. Consequently, exported copies cannot be recalled. Course access does not unlock a restricted lecture; the same restriction applies to lists, counts, chat, citations and exports. Private content remains private when its owner joins a shared workspace. Exact ownership of contributions after leave/removal is OD-02; do not guess whether authored shared content is deleted, transferred or retained. Live selected-material grants versus selected exports are OD-03; do not widen an intended item share to its siblings.

## FEAT-02

### Account, workspaces and modes

Applies: VISION-001–002, AUTH-001–006, WORK-001–003. Welcome offers English/Urdu, a mode preference and guest/sign-in choice. Guest has no persistent cloud account. Existing proposed temporary capture is explicitly gated by OD-04: show expiry/risk before capture; account creation explicitly claims selected buffer content into a private workspace; retries create one item; cancellation preserves permitted immediate export/discard. No cloud upload before authenticated ownership/approval.

Registration/login follow the approved identity experience without choosing new authentication technology. Failed/cancelled/expired verification returns an actionable state and does not open private content. Successful users enter their own account/workspace. Recovery must verify the account owner and use neutral public responses; exact recovery methods, verification factors and lost-factor process remain OD-05. Do not promise that support can bypass verification.

Profile supports only approved fields; language/timezone/default output preferences are distinct from changing identity/contact credentials. Editable contact/display-field details are OD-05. Logout/session expiry stops authorized access and isolates cached data from the next user; warn before discarding any sole unsynced copy. Device-session controls follow the existing secure-session requirement.

Modes share a universal dashboard and unchanged identity/grants. Switching while recording neither starts another recording nor silently stops/moves the current one. In an early release, Professional context can explain its planned availability but cannot claim working professional outputs. Collaborative workspace creation/acceptance arrives at R3; new private workspace is owner-only. Membership, leave and last-owner transfer must explain content consequences before confirmation; OD-02 resolves contribution ownership before implementation.

## FEAT-03

### Student dashboard, courses and lectures

Applies: STUDENT-001–003, COURSE-001–004, LECTURE-001–003. The dashboard combines recent activity and library, recent lectures/notes and pending work as available, a prominent Record action, usage/status and eventually the assistant. Empty states offer course creation/capture. Cards retain subtle colors/simple icons; this document does not design screens or new tokens.

Create a course within a selected authorized workspace with a name and requested preferred language; permit multiple languages and description. App language and output language remain independent. Edit title/description/languages/icon/color where supported. Archive hides from the active library without deleting materials; archived access must remain distinguishable from deletion. Title/label finding is available with the foundation; content-wide semantic search is R2. No unapproved folders, tags, auto-enrollment or enterprise hierarchy is added.

Each lecture belongs to one course, with title/number/date and inherited-or-overridden language hints. Duplicate display numbers warn and create distinct lectures; they never overwrite an item. Associate multiple recordings/PDFs and later notes/study/chat within the lecture. Selection during recording review makes the association explicit. Editing metadata never silently moves or deletes existing sources. Course/lecture deletion previews descendants, independent surviving content and approved recovery eligibility; stale-device writes cannot restore a deleted item. Trash durations remain proposals under OD-07.

## FEAT-04

### Professional sessions and outputs

Applies: PRO-001–005. Use the same account, workspace selection, capture/review, permissions and retention rules. Session title/description/date/type/languages and history identify the work. Preserve meetings, seminars, conferences, workshops and other professional sessions. The current assignment also mentions discussions; whether that is a dedicated type or an existing other/professional session is OD-16. Do not remove conferences/workshops to make room for it.

| Output | Required information | Edit/regenerate/history | Independent deletion and sharing |
| --- | --- | --- | --- |
| Transcript when requested | Timestamped speech, language, supported anonymous speaker labels and uncertainty | Editable retained revisions; regeneration creates a reviewed result and preserves user changes under retention policy | Delete transcript without deleting audio/minutes; share/export only if deliberately permitted |
| Session summary | Concise purpose/topics/outcomes and source limitations | Editable note-style versions; reviewed regeneration and restore | Delete summary alone; explicit permitted share/export |
| Key points | Salient facts/topics with available sources | Editable/versioned as saved professional output | Independent output control; no automatic meeting-wide share |
| Decisions | Explicit decisions with context/source; unresolved disagreement stays unresolved | Editable versions with source/AI origin; regeneration never silently changes an approved decision | Delete decision output independently; export/share selected permitted output |
| Action items | Stated task, owner/due date only when present; suggested actions clearly labeled | User can correct owner/date/task; versioned save/regenerate/restore | No automatic email/calendar/external assignment; selected deliberate sharing only |
| Minutes | Structured session context, topics, important points, decisions/actions and sources/limitations | Editable note-style history, rename, reviewed replacement/regeneration and restore | Independently deletable from audio/transcript/other outputs; deliberate export/share |

These are product-level independently controllable outputs; their storage arrangement is not designed here. User edits remain user-origin content, not retrospectively verified speech. Session title/history search is permission-filtered. Professional chat is selected-session scoped; any cross-session intelligence boundary is OD-16. Private professional work is not collaborative by default.

## FEAT-05

### Recording setup, controls, reliability and review

Applies: RECORD-001–008, ANDROID-001, WEB-001. Setup reuses context and requests only needed target/title/number, speech languages/manual-or-supported-auto detection, output language, transcript retention and relevant local/cloud choices. Inline target creation avoids unnecessary navigation. A guest trial target, if approved, is clearly temporary. Permission is requested when recording needs it, not merely on signup. Preflight checks usable storage/microphone/capability and approved consent acknowledgement.

User-visible recording states: ready, recording, paused, finalizing, review; interruptions produce interrupted/recovered-review. A timer cannot claim recording before microphone capture succeeds. Pause excludes that interval from media duration; gaps/interruption time are marked honestly. Show persistent status, input indication, local saved condition, pause and stop; Android supplies required recording notification/control. Never auto-restart microphone after reboot/revocation. OS, power, route, storage and browser limitations remain visible.

Frequently durable segmented saving preserves committed portions independently of upload/provider success. Specific segment duration/codec and quantitative loss target are existing technical proposals, not frozen here. On crash/shutdown recover verified committed portions, identify corrupt/incomplete portions, and offer review/export; do not delete the whole recording due to a bad tail. No promise covers never-saved audio, physical storage failure or every OS termination condition.

Stop always leads to review before cloud AI: playback, media duration/gaps, name/target/languages, retain choice, save-only/process/export/discard. Save-only creates no AI job; enabled authorized account sync is separate from AI consent. Discard/delete previews sole-copy consequences and can be cancelled. Processing shows source set, selected forms/output language, transfer explanation and usage estimate; an offline request is explicitly pending, not completed. Failed local ASR cannot silently authorize cloud transfer. New generated notes never replace original audio. See J-04–06 and OD-04/06/10/11/19.

## FEAT-06

### Transcription

Applies: TRANS-001–005. Provide English/Urdu and measured mixed-language handling, manual hints and suitable detection. Display timestamps that refer to media time, optional supported anonymous speakers and provider/capability limitations. Do not identify a real person biometrically. Unclear content gets uncertain spans/limitations and correction options; a missing confidence score is unavailable, not a made-up percentage.

Retained transcript is viewable/editable/searchable under current permissions. Correction preserves provenance under retention rules and marks dependent outputs stale; it does not rewrite notes. Local finding within the transcript differs from R2 course-wide search. Retention off permits temporary processing only: no permanent transcript, hidden source text search or persistent transcript-memory copy after the approved processing window. Notes/audio remain independent; reprocessing may need surviving audio again. OD-07 governs windows; OD-11 governs actual quality/support.

Distinguish local offline supported, pending cloud, uploading, queued/running, partial/failed/cancelled/complete. Retry preserves audio and never duplicates the logical output/user charge. Unsupported on-device language/device offers a limitation and explicit online alternative. Full offline transcription/AI parity is not assumed.

## FEAT-07

### PDFs and other materials

Applies: MATERIAL-001–004. Multiple PDFs, including PDF slides, attach to their selected lecture and remain independently previewable/removable. Upload acceptance, extraction success and AI generation are separate states. Show validation/extraction progress and failed pages; use actual physical page references, never invented citations.

Unsupported native slides offer export-to-PDF guidance. Password-protected, corrupt, oversized and scanned-only files have distinct explanations/actions; no automatic successful OCR claim. OCR/native conversion/visual understanding remain gated later capabilities. Empty or failed extraction cannot be used as authoritative text. Initial file-size/page caps are not finalized here (OD-09).

Permitted successful text becomes available for lecture/course search at R2; access to a course does not expose a restricted lecture's PDF. New material remains associated with its lecture and offers regeneration without altering active notes. Deleting PDF removes its searchable source content; saved notes may still contain visible quotations unless the user chooses derivative purge. Explain this distinction before deletion.

## FEAT-08

### Learning notes, provenance and versions

Applies: NOTES-001–007. Select source set, output language and forms, acknowledge cloud transfer/estimate, then show queued/running/partial/failed/cancelled/complete. A usable candidate is previewed before it becomes the user's active note. Existing outputs survive failed regeneration.

| Form | Expected contents and distinction |
| --- | --- |
| Detailed notes | Organized topics/concepts, definitions, explanations, worked examples where supported, important teacher explanations, evidence-backed possible emphasis/repetition and citations |
| Revision notes | Shorter selection of key recall points/concepts/definitions, intended for quick review; not a claim every detail is preserved |
| Lecture summary | Concise overview of lecture subject and main ideas, with uncertainty/coverage limitations |
| Important points | Source-backed salient facts/concepts; no unsupported claim of teacher intent |
| Definitions/explanations | Understandable definition/context; source statements distinguished from AI educational explanation |
| Examples | Source examples identified as such; additional AI examples explicitly labeled and not invented teacher quotations |

Retain original AI snapshot against automatic overwrite, with later editable drafts and saved versions. Save-new adds a new version. Replace requires confirmation and preserves prior history; restore saves a new version copied from the chosen prior one. Rename affects the document label. Intentional delete can remove an individual version, including original/current, after consequences and remaining/empty active state are made explicit. Preservation is protection from silent overwrite, not mandatory forever retention.

Source corrections/new uploads mark affected outputs stale and offer generation of a new candidate. Promotion is deliberate. Concurrent offline edits preserve both copies and a conflict choice. Citations link actual permitted timestamp/PDF page when reliable; missing source/evidence is labeled. Deleted/forbidden references become unavailable without secretly keeping removed source text searchable. Existing independently retained notes may contain visible source quotations; offer explicit derivative purge rather than falsely promising independent transcript deletion erases every derivative. Partial content is labeled, failed stage has retry, no duplicate logical charge/artifact. Quality targets remain OD-11.

## FEAT-09

### Flashcards, quizzes and study

Applies: STUDY-001–004 at R2. Flashcards have question/front and answer/back with available source references; generate from selected permitted materials or create manually, edit/save/delete and run revision sessions. Personal review/progress is private; offline downloaded review queues its results without duplication. Scheduling/personalization details remain OD-15; no gamification or claim of optimized memory is introduced.

Quizzes support multiple-choice and short-answer questions, expected answer, explanation and available source. Generate/edit/delete/regenerate sets; preview a replacement before losing a usable set. Submit an attempt, view score/results/explanations and retry as a new attempt; replay of one offline attempt does not count twice. AI short-answer grading is disclosed and correctable; no formal exam accuracy guarantee. Answer/grading fixtures and user corrections inform evaluation, not hidden alteration of lecture facts. Full study-set version-history policy beyond preservation during regeneration is not approved as the same as note history; do not silently add it.

## FEAT-10

### Scoped chat, search and assistant

Applies: CHAT-001–004, STUDENT-003, PRO-005. User selects lecture, course or professional session and submits a question in the desired output language. Scope is visible before send; no global search of every workspace is inferred. Course Q&A spans permitted material across lectures, retained transcripts, PDFs and notes; coverage excludes unavailable/unprocessed/deleted/restricted sources and is explained.

Responses cite supported statements; cite both sides of conflicting material rather than inventing consensus. Missing evidence produces insufficiency; optional general knowledge is visibly separated and never falsely attributed to a lecture. Conversation history is independently deletable and not automatically authoritative material. Old citations cannot bypass present access/deletion. The floating assistant is available across screens when shipped, without covering capture controls or using its microphone; unscoped access is help/navigation only.

This specifies observable scope/reliability, not embeddings, chunking, vector indexes or new retrieval design. Existing architecture remains unchanged. Cross-session intelligence is OD-16; session-local chat and permitted title/history search are defined without guessing a global memory capability.

## FEAT-11

### Offline operations and reconnection

Applies: OFFLINE-001–004, SYNC-001–004. Offline capture/local replay must work on supported platforms; saved local differs from cloud-verified. Downloaded permitted content/drafts remain usable and signed-in edits survive ordinary restart. Unavailable content offers download when connected; unsupported local ASR/light AI is labeled instead of simulated. Advanced cloud AI remains explicitly pending and needs earlier approval.

Reconnect resumes authorized uploads/sync subject to network preference, retaining progress and one visible completed item. Resume previously approved processing without duplicating artifacts/charges. No user should recapture a lecture because upload failed. Cloud quota pauses new cloud work without deleting local originals. Concurrent edits expose both copies; user resolution never silently loses a note. Deleted items cannot reappear from a stale device. Revocation denies new connected access/publication; offline/exported copies already delivered have a disclosed recall limit. No new synchronization algorithms or database technology are selected.

## FEAT-12

### Collaboration and departure

Applies: WORK-002–003, SHARE-001–004. Owner chooses named recipient, role and scope, previews access and deliberately invites. Authenticated intended recipient accepts; expiry/replay/wrong recipient has a recoverable error. No public links/default whole-person library sharing. Course and restricted-lecture scope are distinct; outputs share only through authorized scope/export. The editor/viewer cannot promote their own role.

Revocation affects new content reads/questions/citations/download requests/jobs/export availability, with honest limits for previously issued/offline/exported copies. Owner transfer requires acceptance and no ownerless workspace. Leaving/removing members does not silently determine contribution ownership: OD-02 must approve content retention/access/ownership consequences. OD-03 must approve granular live-item grants versus selected export; never broaden a requested material share while waiting. Personal attempts/conversations and unrelated workspaces remain private by default.

## FEAT-13

### Notifications, languages and settings

Applies: SETTING-001–003. Provide persistent, accessible status for capture/recovery/upload/processing/conflict/usage and platform-required capture notification. A transient toast cannot be the only error/recovery path. Push/email reminders or marketing notifications are not assumed requirements; no external messages are sent by this product specification.

App, source/course/lecture and output languages are independently editable, with course preference requested during creation. Multiple speech-language hints and suitable detection never imply a translation of existing notes. Expose network/sync preference and local/cloud storage, per-recording retention and default choices; explicit per-recording choice prevails. Initial cloud-sync enablement/cellular default remains OD-19. Local removal and account/cloud deletion are separate actions with sole-copy warning.

## FEAT-14

### Plans, limits and credits

Applies: BILL-001–004, AUTH-006. Keep Free, Student Plus, Student Pro, Professional and future Institutional proposals; exact feature entitlement/quota/price/credit conversion/expiry/grace/refund are OD-14. Account is required for persistent saving, including Free. Show measured storage and usage or explicitly unknown/pending estimates; obtain estimate/maximum authorization before cloud work.

At limit, explain the blocked operation and next permitted action; new over-quota cloud processing/upload may pause, while local recording, saved-data access, export and deletion remain. No silent source deletion. Extra credits extend eligible processing, not permissions or safety budgets. Payment pending/failed is not an entitlement; replay does not add charges/credits twice. Change/cancel preview effective dates, renewal/overage and retained-data effects after policies are approved. International then regional payment methods follow eligibility/business review; do not invent prices or select/integrate a provider here. Institutional features are not sellable promises before expansion delivery.

## FEAT-15

### Security, privacy, deletion, export and app lock

Applies: PRIVACY-001–008, ROLE-001. Private content and derived answers are accessible only within current scope, including citations/export. Keep encryption/secure authentication direction and privacy-minimized diagnostics, without new implementation choices or an end-to-end-encrypted cloud claim.

User selects retention independently for audio, transcript, PDFs, notes/versions, study/chat. Explain delete-local versus cloud/account delete, surviving derivatives, recovery and explicit derivative purge. Trash and deletion windows are proposed, not newly approved. Deleted material stops being active searchable evidence; previously downloaded/exported copies cannot be recalled while disconnected. Account deletion requires approved verification, confirmation, owned/shared-content consequence review, optional prior export and honest progress/exception reporting. Do not call deletion complete while required copies remain.

Export includes authorized selected originals, human-readable notes and approved machine-readable metadata/versions/provenance plus missing-item manifest. Do not include another person's private progress/chat or secrets. Existing candidate formats are listed under OD-08 for approval; do not silently promote them into fixed public guarantees. Account/workspace exports cannot confer access beyond current grants.

Model training remains excluded by default; recording acknowledgement is not training consent. Any future opt-in is separate/informed/unbundled/revocable for future use with approved provider terms (OD-20). Applicable market/age/recording/workplace notices need legal/product review (OD-06); this document makes no international-compliance certification. App-lock/biometric support is a current assignment consideration but policy/timing/platform support/fallback remain OD-13. Failed/unavailable biometrics must not expose content; local lock does not replace account authorization.

## FEAT-16

### Usability, platform scope and quality

Applies: UX-001–004, ANDROID-001, WEB-001, PLATFORM-001. Preserve English/Urdu, RTL/mixed text, professional approachable presentation, desktop sidebar/mobile bottom navigation and reachable recording controls. Functional navigation is specified here; no visual assets/screens are designed. Keyboard/screen reader/text-size/non-color status must work in relevant supported journeys. Prior quantitative contrast/scaling/WCAG proposals remain OD-12 until approved; no compliance result is claimed.

Android: native microphone/permissions, required recording status/notification, local saving/recovery and tested background limitations. Web: browser permission/capture/storage capability, responsive desktop/mobile behavior, downloaded/offline content and resume upload within browser limits. Browser suspension/closing/eviction can interrupt capture and storage; no blanket native parity. Show supported/unsupported/not-downloaded/pending states per device/language rather than universal ASR/AI availability. Device/browser matrix, duration/battery/gap/performance baselines and numeric targets are OD-10; architecture is not redesigned to fill them.

## FEAT-17

### Preserved future scope

Applies: FUTURE-001–006 and ROLE-003. Later visual lecture recognition includes slides, whiteboards/handwriting, diagrams/equations with source anchors, uncertainty and correction. Advanced multilingual support follows per-language evaluation. iOS, institutions, approved external integrations/new markets and analytics remain expansion. They do not block a truthful initial Android/Web notes beta unless the user changes the release plan through OD-01.

No enterprise permission hierarchy, integration vendor, biometric speaker identification, automatic external task sending, visual format support or new market pricing is invented. Future discovery decisions are OD-18. Cross-cutting privacy/source fidelity/recording reliability continues to apply; a Future priority preserves approved vision rather than removing a capability.
