# Phase 02 acceptance criteria

Date: 2026-11-27. Scope: Final Development Specifications, not implementation/testing. [Main register](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md) owns IDs/priorities; [traceability](../Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md) maps every entry. **All criteria below are future implementation acceptance specifications and have not been executed.** Document-validation evidence is in the completion report.

## Applying the criteria

Each AC group is uniquely attached to one requirement; numbered actions within a sentence are jointly required where applicable. Test with a permitted actor, denied actor, available source and absent/failure state as relevant. For shared/deleted content test during as well as before/after processing. A given capability is accepted only on its approved platform/device/language scope; unsupported capabilities require honest state/alternative behavior, not an unconditional pass. All required acceptance of introduced data types repeats at each release.

P0/P1 have full AC-group coverage; P2/Future groups describe later acceptance without pulling them into the initial release. A review gate is **unresolved**, not passed: implementation testing that depends on its choice must wait for approval. A requirement may have measurable binary behavior while a related quantitative accuracy/latency/window target remains unsettled. No new numbers are substituted for unapproved targets in original quality/lifecycle/design documents.

## Cross-cutting scenarios

For every content operation, additionally test wrong account, missing workspace/course/restricted-lecture grant, revoked access during work and stale deleted-source access. For every destructive operation, additionally test cancellation, sole unsynced copy, surviving independent materials and retry/reconnect. For every AI operation, additionally test unavailable evidence, provider failure, uncertain source, cancellation and no default training consent. Preserve locally committed audio/drafts on service failure. Use English/Urdu and appropriate assistive access for relevant journeys. These checks do not select a technical implementation.

## 1. Product vision and goals

### AC-VISION-001

Requirement: [VISION-001 — Learning and productivity purpose](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#vision-001--learning-and-productivity-purpose). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Given a release description, it identifies available capture/learning/productivity capabilities and deferred ones; no unimplemented feature is represented as usable.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-VISION-002

Requirement: [VISION-002 — One account and universal modes](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#vision-002--one-account-and-universal-modes). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Given a signed-in user, switch modes and back; account, permissions, saved items and active recording remain unchanged; Professional outputs remain unavailable until their release.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 2. User types and roles

### AC-ROLE-001

Requirement: [ROLE-001 — Owner/editor/viewer boundaries](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#role-001--ownereditorviewer-boundaries). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

For owner, editor, viewer and nonmember fixtures, permitted actions match the role table; hidden source names, results and downloads are absent for unauthorized actors; switching mode/plan grants no access.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-ROLE-002

Requirement: [ROLE-002 — Limited platform administration](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#role-002--limited-platform-administration). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-17.

An ordinary account cannot enter administration; an admin cannot open a recording by default; approved temporary access is scoped, recorded and rejected after expiry.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-ROLE-003

Requirement: [ROLE-003 — Institutional administration boundary](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#role-003--institutional-administration-boundary). Priority: Future; earliest release: E6; platform: Android/Web. Gate: OD-18.

Before an institutional release, approved tenant roles specify permitted operations; another tenant's/private personal content remains inaccessible.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

## 3. Account and workspace management

### AC-AUTH-001

Requirement: [AUTH-001 — Guest exploration and account claim](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-001--guest-exploration-and-account-claim). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-04.

Guest sees no durable-sync promise; if temporary capture is enabled, account claim shows the content to transfer and produces one saved item after retry; cancellation offers export/discard without cloud transfer.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-AUTH-002

Requirement: [AUTH-002 — Registration and login](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-002--registration-and-login). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-05.

Successful registration/login opens the same user's private workspace; invalid/cancelled verification leaves no authenticated library access and offers retry without losing a recoverable draft.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-AUTH-003

Requirement: [AUTH-003 — Logout and session expiry](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-003--logout-and-session-expiry). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-05.

After logout or expired authentication, protected operations are denied; signing in as another user shows none of the prior user's materials; an unsynced-copy warning/recovery path is provided before destructive local cleanup.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-AUTH-004

Requirement: [AUTH-004 — Account recovery](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-004--account-recovery). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-05.

A recovery request gives a neutral result; access is restored only after approved verification; expired/failed recovery supports retry and never opens another account's materials.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-AUTH-005

Requirement: [AUTH-005 — Profile and language preferences](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-005--profile-and-language-preferences). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-05.

Changing app/output languages preserves course/lecture languages and existing note versions; failed saving shows pending/error rather than silently claiming success. Profile field set follows review.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-AUTH-006

Requirement: [AUTH-006 — Account usage and privacy overview](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#auth-006--account-usage-and-privacy-overview). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

The account overview distinguishes local/cloud storage and processing status; missing measurements are marked unavailable; training exclusion and export/deletion controls are reachable.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-WORK-001

Requirement: [WORK-001 — Private workspace creation and visibility](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#work-001--private-workspace-creation-and-visibility). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

A newly created private workspace is visible only to its owner; another account cannot list/open its courses/materials; creating it does not share personal library items.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-WORK-002

Requirement: [WORK-002 — Collaborative membership and content context](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#work-002--collaborative-membership-and-content-context). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-02.

Creating/joining a collaborative workspace exposes only granted scope; the sharing preview identifies workspace/recipients/role; unrelated personal courses remain private.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-WORK-003

Requirement: [WORK-003 — Leave/remove and ownership continuity](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#work-003--leaveremove-and-ownership-continuity). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-02.

Leaving/removal denies new access; last-owner departure is blocked until accepted transfer or explicit workspace deletion; the user sees the approved content-retention/ownership consequences first.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 4. Student Mode

### AC-STUDENT-001

Requirement: [STUDENT-001 — Dashboard activity plus library](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#student-001--dashboard-activity-plus-library). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

With courses and pending recordings, the dashboard shows both library and activity with distinguishable saved/sync states; an empty library offers course creation and recording; later tools are not falsely shown as ready.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-STUDENT-002

Requirement: [STUDENT-002 — Lecture material hub and return](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#student-002--lecture-material-hub-and-return). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Open a saved lecture from its course and reopen each available material; deleting a transcript does not remove the recording; unshipped study/chat controls cannot claim working outputs.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-STUDENT-003

Requirement: [STUDENT-003 — Contextual floating assistant](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#student-003--contextual-floating-assistant). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Open the assistant from a primary screen; it shows scope before sending; unscoped use returns no private-source search, and Pause/Stop remain reachable during recording.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 5. Professional Mode

### AC-PRO-001

Requirement: [PRO-001 — Private professional session creation](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#pro-001--private-professional-session-creation). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-16.

Switch modes, create/reopen/edit a session and see its title/languages/history; no collaborator gains access unless deliberately shared. Discussion taxonomy must follow review.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRO-002

Requirement: [PRO-002 — Meeting capture and optional transcript](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#pro-002--meeting-capture-and-optional-transcript). Priority: P1; earliest release: R3; platform: Android/Web. Gate: —.

Record/pause/stop a session; review appears before processing; retention-off produces no permanent transcript and leaves the original recording controlled independently.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRO-003

Requirement: [PRO-003 — Minutes, decisions and action items](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#pro-003--minutes-decisions-and-action-items). Priority: P1; earliest release: R3; platform: Android/Web. Gate: —.

On a fixture with unstated owner/date, both remain unset; explicit decisions/actions cite available evidence; AI suggestions are labeled and no email/external assignment is sent.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRO-004

Requirement: [PRO-004 — Professional output lifecycle](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#pro-004--professional-output-lifecycle). Priority: P1; earliest release: R3; platform: Android/Web. Gate: —.

Edit/regenerate minutes without altering the original; restore creates a new saved version; delete a summary without deleting audio/minutes; unauthorized users cannot open an exported/shared output.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRO-005

Requirement: [PRO-005 — Professional history, search and chat](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#pro-005--professional-history-search-and-chat). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-16.

A title search finds permitted prior sessions only; session chat labels its session and cites only its permitted materials; missing evidence is stated. Cross-session answer scope remains gated.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 6. Course and lecture management

### AC-COURSE-001

Requirement: [COURSE-001 — Create a named multilingual course](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#course-001--create-a-named-multilingual-course). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Blank course name or absent language cannot be saved; a named English/Urdu course appears in its selected workspace/library and reopens with the entered description and language choices.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-COURSE-002

Requirement: [COURSE-002 — Edit, organize and archive](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#course-002--edit-organize-and-archive). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Edit/reopen a course and verify metadata; archive removes it from the active list while archived access preserves its lectures; language changes do not rewrite old notes.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-COURSE-003

Requirement: [COURSE-003 — Course and lecture discovery](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#course-003--course-and-lecture-discovery). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

A permitted matching title appears; hidden courses/lectures do not appear by name, snippets or count; offline results are labeled as locally available.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-COURSE-004

Requirement: [COURSE-004 — Course deletion and recovery boundary](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#course-004--course-deletion-and-recovery-boundary). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-07.

Cancel deletion leaves the course unchanged; confirm hides it and descendants from active access/search, preserves unrelated courses and rejects stale-device recreation; restore follows approved eligibility.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-LECTURE-001

Requirement: [LECTURE-001 — Create/edit lecture context](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#lecture-001--createedit-lecture-context). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Create two lectures with the same display number; a duplicate warning appears and both remain distinct; edit date/languages/title and reopen without changing existing material ownership.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-LECTURE-002

Requirement: [LECTURE-002 — Associate multiple materials](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#lecture-002--associate-multiple-materials). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Attach two permitted materials to one lecture; both remain listed; another lecture is unchanged; correcting target before review completion updates the displayed association explicitly.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-LECTURE-003

Requirement: [LECTURE-003 — Independent lecture lifecycle](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#lecture-003--independent-lecture-lifecycle). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-07.

Delete a lecture after confirmation; it and selected descendants are unavailable, its course/sibling lecture remain, and a stale offline edit cannot restore it automatically.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 7. Recording

### AC-RECORD-001

Requirement: [RECORD-001 — Prominent compact setup](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-001--prominent-compact-setup). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Press Record from the dashboard, select/create its permitted target and review language/retention options without navigating a complex workflow; missing mandatory target is explained; cancelling starts no microphone.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-002

Requirement: [RECORD-002 — Permission, consent and storage preflight](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-002--permission-consent-and-storage-preflight). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-06.

Deny permission or simulate no writable storage; capture does not claim to be recording and offers a concrete retry/alternative; granted permission plus acknowledgement starts capture with a visible indicator.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-003

Requirement: [RECORD-003 — Start, pause, resume and duration](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-003--start-pause-resume-and-duration). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Start, pause, resume and stop a timed fixture; pause adds no media duration, resumed audio remains associated with the same recording, and displayed gaps are not fabricated as captured sound.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-004

Requirement: [RECORD-004 — Durable local recording segments](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-004--durable-local-recording-segments). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-10.

In the approved crash/connection-failure matrix, each previously committed segment is recoverable with unchanged content; save failure is visible, and network/provider failure never deletes committed local audio.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-005

Requirement: [RECORD-005 — Interruptions and space exhaustion](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-005--interruptions-and-space-exhaustion). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-10.

Interrupt capture via permission loss/call/low storage in supported cases; the item is marked interrupted, playable committed portions remain, and reopening does not silently restart capture.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-006

Requirement: [RECORD-006 — Crash/shutdown recovery and corruption](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-006--crashshutdown-recovery-and-corruption). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-10.

Crash/shutdown before and after a save boundary; recovery offers all verified committed portions, identifies an unusable portion separately and makes no claim of recovering never-saved audio.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-007

Requirement: [RECORD-007 — Stop and mandatory review](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-007--stop-and-mandatory-review). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

After Stop, review exposes playback and metadata/actions; save-only creates no AI job; rename/target edits preserve audio; cancel discard retains it; generated content never replaces the original.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-RECORD-008

Requirement: [RECORD-008 — Explicit processing approval](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#record-008--explicit-processing-approval). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-11.

Without approval no cloud processing starts; with approval, a pending request is visible offline and submits once when permitted online; changed/expired estimate requires renewed approval rather than higher silent spend.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 8. Transcription

### AC-TRANS-001

Requirement: [TRANS-001 — English, Urdu and mixed speech](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#trans-001--english-urdu-and-mixed-speech). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-11.

Run approved English/Urdu/mixed fixtures with manual and supported detection options; language/uncertain spans are shown, and quality is measured against approved cohort targets rather than a promised universal accuracy.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-TRANS-002

Requirement: [TRANS-002 — Timestamped uncertain transcript](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#trans-002--timestamped-uncertain-transcript). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

A displayed timestamp opens the corresponding retained audio when available; unclear speech is marked or accompanied by a limitation; unavailable confidence is labeled unavailable and is not replaced with a fabricated percentage.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-TRANS-003

Requirement: [TRANS-003 — Per-recording transcript retention](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#trans-003--per-recording-transcript-retention). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-07.

Process with retention off, then complete/expire processing; no persistent transcript or source-text search result remains, while saved notes/audio remain unless separately deleted. Retention-on exposes the selected transcript.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-TRANS-004

Requirement: [TRANS-004 — Transcript correction and search](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#trans-004--transcript-correction-and-search). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Correct a retained span and find it in that transcript; prior provenance follows the approved retention policy and dependent notes show stale status; a non-retained/deleted transcript yields no hidden search snippet.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-TRANS-005

Requirement: [TRANS-005 — Status, failure and retry](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#trans-005--status-failure-and-retry). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Simulate an interrupted/failed transcription; audio remains, error and retry are visible, cancellation prevents late publication where required, and replay yields one logical completed result/charge.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 9. PDF and learning-material management

### AC-MATERIAL-001

Requirement: [MATERIAL-001 — Multiple lecture PDFs and preview](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#material-001--multiple-lecture-pdfs-and-preview). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Attach two PDFs and preview each; remove one after confirmation and verify the other, audio and existing notes remain; another lecture receives none of the attachments.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-MATERIAL-002

Requirement: [MATERIAL-002 — Extraction status and page fidelity](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#material-002--extraction-status-and-page-fidelity). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-11.

For a fixture with one failed page, report that page and preserve other extracted pages; opening a citation goes to the real referenced page; empty extraction is not advertised as completed usable text.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-MATERIAL-003

Requirement: [MATERIAL-003 — Unsupported, corrupt and oversized files](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#material-003--unsupported-corrupt-and-oversized-files). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-09.

Submit each failure class; the specific actionable state appears, original/local material is not silently deleted, and no empty/failed source is used as if successfully extracted.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-MATERIAL-004

Requirement: [MATERIAL-004 — Permitted document search and new material](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#material-004--permitted-document-search-and-new-material). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Search a permitted PDF phrase in lecture/course scope; hidden/deleted PDFs produce no content snippet; uploading an additional PDF offers a new generation candidate and leaves active notes unchanged.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 10. AI notes and summaries

### AC-NOTES-001

Requirement: [NOTES-001 — Select sources, forms and output language](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-001--select-sources-forms-and-output-language). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-11.

A generation request shows selected sources/language/forms and approved estimate; missing source or changed authorization prevents dispatch with a reason and leaves source files/drafts intact.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-002

Requirement: [NOTES-002 — Grounded learning output content](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-002--grounded-learning-output-content). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-11.

A reviewed fixture yields the selected forms; revision notes are shorter and revision-focused, detailed notes retain relevant explanations; AI additions and uncertain emphasis are labeled rather than presented as teacher speech.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-003

Requirement: [NOTES-003 — Edit, preserve original and save versions](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-003--edit-preserve-original-and-save-versions). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Edit and save a new version; original body is unchanged and accessible until deliberately deleted; rename changes the document name without altering either body; failed/offline save does not discard the draft.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-004

Requirement: [NOTES-004 — Replace, restore and delete versions](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-004--replace-restore-and-delete-versions). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Cancel replacement changes nothing; confirm/restore produces a new version with prior history intact; deliberate version deletion leaves unrelated versions/audio/PDFs intact and identifies the resulting active/empty note state.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-005

Requirement: [NOTES-005 — Regeneration and concurrent drafts](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-005--regeneration-and-concurrent-drafts). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Upload/correct source and verify active notes stay unchanged; preview a new candidate before promotion; two-device edits produce both drafts/copies and an explicit conflict choice without silent loss.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-006

Requirement: [NOTES-006 — Citations and missing source behavior](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-006--citations-and-missing-source-behavior). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Each shown citation resolves to a real permitted source location or an explicit unavailable state; deliberately invalid references are rejected; removed/hidden source snippets cannot be opened through old citations.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-NOTES-007

Requirement: [NOTES-007 — Incomplete/failing generation](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#notes-007--incompletefailing-generation). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Fail a selected output during generation; existing notes remain active, partial output is labeled and failure action is visible; retry publishes no duplicate logical version/charge.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 11. Flashcards and quizzes

### AC-STUDY-001

Requirement: [STUDY-001 — Generate and manually create flashcards](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#study-001--generate-and-manually-create-flashcards). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Generate and manually create a card, edit both front/back, save/reopen and delete one; the other and source notes remain; unavailable source content is not fabricated.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-STUDY-002

Requirement: [STUDY-002 — Flashcard review and personal progress](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#study-002--flashcard-review-and-personal-progress). Priority: P1; earliest release: R2; platform: Android/Web. Gate: OD-15.

Complete a review and reopen personal progress; replayed offline review does not duplicate completion; another workspace member cannot inspect private study history; unapproved optimal-learning claims are absent.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-STUDY-003

Requirement: [STUDY-003 — Quiz creation, types and editing](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#study-003--quiz-creation-types-and-editing). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Create a permitted-source quiz with both supported types, edit/regenerate it and review the candidate before replacing; deleting it leaves notes/audio intact; AI-generated content is labeled.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-STUDY-004

Requirement: [STUDY-004 — Quiz attempt, score, explanation and retry](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#study-004--quiz-attempt-score-explanation-and-retry). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Submit a known fixture and inspect the score/answer explanations; retry is a separate attempt, offline replay does not duplicate one, and a disputed short answer supports review/correction without changing source material.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 12. AI chat and search

### AC-CHAT-001

Requirement: [CHAT-001 — Lecture-scoped questions](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#chat-001--lecture-scoped-questions). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Ask from lecture A with a unique fact only in lecture B; no answer falsely attributes that fact to A; selected scope is visible and insufficiency is explained.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-CHAT-002

Requirement: [CHAT-002 — Course-wide questions and search](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#chat-002--course-wide-questions-and-search). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

A cross-lecture question cites permitted supporting lectures; restricted/deleted materials yield no name/snippet/answer leak; unavailable/unprocessed materials are disclosed as missing coverage.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-CHAT-003

Requirement: [CHAT-003 — Evidence, contradictions and general knowledge](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#chat-003--evidence-contradictions-and-general-knowledge). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

For missing/conflicting fixtures, answer states the limitation and cites conflicting evidence when permitted; optional general knowledge is labeled and never assigned a false audio/PDF citation.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-CHAT-004

Requirement: [CHAT-004 — History, language and independent deletion](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#chat-004--history-language-and-independent-deletion). Priority: P1; earliest release: R2; platform: Android/Web. Gate: —.

Reopen a thread in its selected scope, change output language without changing sources, then delete it; notes/materials remain and a later search cannot treat deleted chat as a source.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 13. Offline functionality

### AC-OFFLINE-001

Requirement: [OFFLINE-001 — Offline capture, replay and local saving](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#offline-001--offline-capture-replay-and-local-saving). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Disable network before recording; capture/review/local playback work on a supported device, local status is explicit, and no cloud success is claimed; guest behavior follows the approved trial boundary.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-OFFLINE-002

Requirement: [OFFLINE-002 — Downloaded content and note drafts](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#offline-002--downloaded-content-and-note-drafts). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Open cached notes/PDF/audio offline and edit a note; draft survives restart for the signed-in account, unavailable content is clearly marked, and no other account can open the local draft.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-OFFLINE-003

Requirement: [OFFLINE-003 — Supported offline transcription/basic assistance](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#offline-003--supported-offline-transcriptionbasic-assistance). Priority: P1; earliest release: R2; platform: Android/Web. Gate: OD-11.

On supported capability, a permitted local task works without network; on unsupported device/language, show unsupported/pending cloud choice and retain audio without hidden transfer.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-OFFLINE-004

Requirement: [OFFLINE-004 — Optional lightweight local AI](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#offline-004--optional-lightweight-local-ai). Priority: P2; earliest release: Review; platform: Android/Web. Gate: OD-11.

An unsupported device receives a clear limitation and retains core recording/library functions; a supported opt-in route discloses model requirements and cannot silently invoke cloud processing.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

## 14. Cloud synchronization

### AC-SYNC-001

Requirement: [SYNC-001 — Automatic resumable transfer](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#sync-001--automatic-resumable-transfer). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-19.

Drop a partially completed upload and reconnect; progress resumes without recapture, the verified result appears once, and local source remains until user-controlled removal.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SYNC-002

Requirement: [SYNC-002 — Conflicting edits preserve both copies](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#sync-002--conflicting-edits-preserve-both-copies). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Edit the same item offline on two devices; reconnection exposes both changes and an explicit selection/merge path; cancelling resolution keeps recoverable copies.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SYNC-003

Requirement: [SYNC-003 — Recover pending jobs without duplicates](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#sync-003--recover-pending-jobs-without-duplicates). Priority: P0; earliest release: R1; platform: Android/Web. Gate: —.

Replay an approved request after timeout/reconnect; its status is recoverable and only one logical completed artifact/charge appears; save-only recordings are not silently processed.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SYNC-004

Requirement: [SYNC-004 — Deletion/revocation wins over stale devices](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#sync-004--deletionrevocation-wins-over-stale-devices). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Delete/revoke while a second device is offline; reconnect denies old grants and does not recreate the deleted item; pending work does not publish newly unauthorized source content.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 15. Collaboration and sharing

### AC-SHARE-001

Requirement: [SHARE-001 — Deliberate course/lecture sharing](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#share-001--deliberate-courselecture-sharing). Priority: P1; earliest release: R3; platform: Android/Web. Gate: —.

Share one course with a named viewer; unselected private courses/restricted lectures remain inaccessible, and cancellation sends no invitation or grant.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SHARE-002

Requirement: [SHARE-002 — Invitation acceptance and permission management](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#share-002--invitation-acceptance-and-permission-management). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-02.

Wrong recipient/expired invitation is rejected; valid acceptance applies exactly the reviewed role; a replay adds no duplicate membership; editor/viewer membership-change attempts fail.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SHARE-003

Requirement: [SHARE-003 — Revoke and disclose delivered-copy limits](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#share-003--revoke-and-disclose-delivered-copy-limits). Priority: P1; earliest release: R3; platform: Android/Web. Gate: —.

Revoke during chat/export/processing; newly requested access and late publication are denied; connected caches clear as applicable; sharing/revocation text explains offline/export copy limitations.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SHARE-004

Requirement: [SHARE-004 — Selected-material/output sharing boundary](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#share-004--selected-materialoutput-sharing-boundary). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-03.

Preview identifies only selected items and whether sharing is a live grant or exported copy; opening an unselected sibling is denied; unresolved grant granularity is blocked rather than silently widened.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 16. Notifications and settings

### AC-SETTING-001

Requirement: [SETTING-001 — Visible notifications and work status](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#setting-001--visible-notifications-and-work-status). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Trigger capture interruption, pending upload and failed job as those features ship; each has a durable visible status and recovery action; dismissing a transient message does not hide the only recovery path.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SETTING-002

Requirement: [SETTING-002 — Independent language controls](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#setting-002--independent-language-controls). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Set Urdu app locale, English/Urdu course languages and English output; reopen settings and verify all remain distinct and existing source/notes are not translated silently.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-SETTING-003

Requirement: [SETTING-003 — Sync, local storage and retention settings](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#setting-003--sync-local-storage-and-retention-settings). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-19.

Set Wi-Fi-only preference, then reconnect on disallowed network; transfer waits visibly while capture works; changing a default does not silently delete prior content or change an explicit recording choice.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 17. Subscription and usage management

### AC-BILL-001

Requirement: [BILL-001 — Approved tier structure without invented prices](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#bill-001--approved-tier-structure-without-invented-prices). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-14.

A plan comparison uses approved feature/limit/price values only; unavailable institutional services are not sold as implemented; Free users retain saved-data access/export/deletion.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-BILL-002

Requirement: [BILL-002 — Recording, storage and AI usage limits](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#bill-002--recording-storage-and-ai-usage-limits). Priority: P0; earliest release: R1; platform: Android/Web. Gate: OD-14.

Use an approved test quota and reach it; the reason/estimate is visible, new chargeable work waits, existing saved material remains accessible, and no source is deleted or local recording blocked by cloud quota.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-BILL-003

Requirement: [BILL-003 — Extra AI credits and purchase clarity](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#bill-003--extra-ai-credits-and-purchase-clarity). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-14.

Before purchase all approved terms are shown; pending/failed payment adds no unverified entitlement; repeated confirmation does not credit/charge twice or unlock another workspace.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-BILL-004

Requirement: [BILL-004 — Plan changes, cancellation and payment rollout](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#bill-004--plan-changes-cancellation-and-payment-rollout). Priority: P1; earliest release: R3; platform: Android/Web. Gate: OD-14.

Review/cancel a subscription with approved terms; effective state and retained access/export are clear; pending changes are labeled, no unsupported country/method is promised and overage policy is disclosed.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 18. Security and privacy

### AC-PRIVACY-001

Requirement: [PRIVACY-001 — Private secure access and data handling](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-001--private-secure-access-and-data-handling). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

For private/granted fixtures, unauthorized list/read/download/chat/export attempts reveal no content; valid access works; product security claims match the approved server-readable cloud processing boundary.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-002

Requirement: [PRIVACY-002 — Independent deletion and retention](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-002--independent-deletion-and-retention). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-07.

Delete each selected content type; unrelated retained types remain, removed text is not secretly searchable, sole unsynced-copy removal requires warning/confirmation, and parent deletion previews affected descendants.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-003

Requirement: [PRIVACY-003 — Authorized data export](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-003--authorized-data-export). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-08.

Export an authorized fixture and reopen selected originals/notes; manifest lists unavailable items; hidden material/other users' private history are absent and expired/revoked access cannot download a new export.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-004

Requirement: [PRIVACY-004 — Recording consent and sensitive-data notice](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-004--recording-consent-and-sensitive-data-notice). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-06.

Without acknowledgement capture does not start; with it, capture follows permission checks; notice does not claim all countries/workplaces are lawful automatically or substitute for required participant consent.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-005

Requirement: [PRIVACY-005 — No training by default and separate consent](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-005--no-training-by-default-and-separate-consent). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-20.

A new account and ordinary processing request have training disabled/excluded; declining improvement use does not grant it implicitly; an optional approved consent flow records purpose/choice and withdrawal affects future use.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-006

Requirement: [PRIVACY-006 — Verified account deletion](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-006--verified-account-deletion). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-02,OD-06,OD-07.

Cancel confirmation leaves the account intact; confirmed eligible deletion denies new access/jobs and shows progress; retained legal/backup exceptions follow approved disclosure rather than an instant-total-erasure claim.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-007

Requirement: [PRIVACY-007 — Privacy settings and content-free diagnostics](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-007--privacy-settings-and-content-free-diagnostics). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Inspect standard diagnostics for a synthetic sensitive recording/transcript fixture; source text/secrets are absent; user can reach privacy/session settings and revoke permitted sessions without sharing content.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PRIVACY-008

Requirement: [PRIVACY-008 — App lock and supported biometrics](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#privacy-008--app-lock-and-supported-biometrics). Priority: P1; earliest release: Review; platform: Android/Web. Gate: OD-13.

For the approved supported platform/method, enable lock and reopen private content; approved unlock is required, unavailable/failed biometrics follow the approved fallback, and logout/account isolation remains enforced.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

## 19. Accessibility and usability

### AC-UX-001

Requirement: [UX-001 — Approachable consistent navigation](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#ux-001--approachable-consistent-navigation). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Reviewed functional navigation exposes dashboard/library/record/settings appropriately on desktop/mobile; empty/error states name an action and no critical control depends on an unexplained icon alone.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-UX-002

Requirement: [UX-002 — English/Urdu and mixed-direction readability](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#ux-002--englishurdu-and-mixed-direction-readability). Priority: P0; earliest release: A0; platform: Android/Web. Gate: —.

Complete core journeys in both locales with mixed Urdu/English names/timestamps; labels, order and content remain readable, and app-locale switching changes no source text.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-UX-003

Requirement: [UX-003 — Accessible critical journeys](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#ux-003--accessible-critical-journeys). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-12.

Complete relevant journeys by keyboard/TalkBack/screen reader; Stop/Save/Recovery remain reachable and status is announced without color/audio alone. Numerical conformance claims require reviewed target and measured evidence.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-UX-004

Requirement: [UX-004 — Observable performance and reliability claims](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#ux-004--observable-performance-and-reliability-claims). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-10.

Before release, approved performance/device baselines have actual measurements and failed gates are not labeled passed; pending cloud work has a visible state and no universal completion/uptime promise.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 20. Platform-specific requirements

### AC-ANDROID-001

Requirement: [ANDROID-001 — Native Android capture and local capability](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#android-001--native-android-capture-and-local-capability). Priority: P0; earliest release: A0; platform: Android. Gate: OD-10.

On the approved physical-device matrix, start recording by user action, exercise lock/route/permission interruption, recover committed audio and state unsupported behavior explicitly; no forced-restart guarantee.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-WEB-001

Requirement: [WEB-001 — Browser capability and responsive operation](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#web-001--browser-capability-and-responsive-operation). Priority: P0; earliest release: A0; platform: Web. Gate: OD-10.

In the approved browser matrix, supported capture/review/upload work; denied permission/unsupported codec/quota/suspension produces honest limitations and a recovery path, never claimed Android background parity.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

### AC-PLATFORM-001

Requirement: [PLATFORM-001 — Capability disclosure across platforms](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#platform-001--capability-disclosure-across-platforms). Priority: P0; earliest release: A0; platform: Android/Web. Gate: OD-10.

Inspect capability states on supported and unsupported fixtures; unavailable on-device ASR/local AI is not offered as active, cached-only content is labeled and iOS is not an initial-release delivery obligation.

Expected evidence: named success/failure scenario with observed result and relevant retained artifact/status. Current execution status: **not run — specification only**.

## 21. Future capabilities

### AC-FUTURE-001

Requirement: [FUTURE-001 — Visual lecture understanding](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-001--visual-lecture-understanding). Priority: P2; earliest release: E5; platform: Android/Web. Gate: OD-18.

A future visual release identifies supported input classes and review/correction/source behavior; core release does not advertise unevaluated visual recognition as available.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

### AC-FUTURE-002

Requirement: [FUTURE-002 — Advanced multilingual intelligence](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-002--advanced-multilingual-intelligence). Priority: P2; earliest release: E5; platform: Android/Web. Gate: OD-18.

A newly supported capability has language-specific evaluation and limitation disclosure; enabling it does not regress initial English/Urdu controls or claim every language/device is supported.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

### AC-FUTURE-003

Requirement: [FUTURE-003 — iOS expansion](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-003--ios-expansion). Priority: Future; earliest release: E6; platform: iOS. Gate: OD-18.

An iOS release has explicit approved parity/capability scope, device validation and privacy/recovery acceptance before availability is claimed.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

### AC-FUTURE-004

Requirement: [FUTURE-004 — Institutional deployments](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-004--institutional-deployments). Priority: Future; earliest release: E6; platform: Android/Web. Gate: OD-18.

Institutional pilot acceptance covers approved tenant visibility/offboarding/retention/usage and denies access to another tenant or a user's unrelated personal materials.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

### AC-FUTURE-005

Requirement: [FUTURE-005 — External integrations and new markets](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-005--external-integrations-and-new-markets). Priority: Future; earliest release: E6; platform: Android/Web. Gate: OD-18.

Each selected connector/market has explicit scope/consent/revocation and readiness acceptance; unselected services/countries are not presented as supported.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

### AC-FUTURE-006

Requirement: [FUTURE-006 — Advanced analytics](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md#future-006--advanced-analytics). Priority: Future; earliest release: E6; platform: Android/Web. Gate: OD-18.

A future analytics release has approved audience/aggregation/retention decisions and access tests; no cross-tenant/private-source or individual-history disclosure occurs.

Expected evidence: approved scoped scenario and later implementation result. Current execution status: **not run — specification only**.

## Quantitative approval and phase handoff

Existing numeric proposals remain in [testing strategy](Testing-Strategy/TESTING_AND_QUALITY.md), [lifecycle](../Documentation/Database-Design/DATA_LIFECYCLE.md) and [design system](../Documentation/UI-UX/DESIGN_SYSTEM.md). Before dependent testing, approved target/baseline, dataset/device cohort, metric and exception policy must be recorded in OD-07/09/10/11/12 as relevant. Filling in a proposed value is not evidence it has passed. Formal phase handoff reports actual checks, failures, unverified scope and no-later-phase confirmation per [quality workflow](QUALITY_AND_TESTING_WORKFLOW.md).

