# User journeys and workflows

Date: 2026-11-27. Review specifications, not implemented/tested flows. These journeys elaborate the preserved [USER_FLOWS.md](USER_FLOWS.md), [final requirements](FINAL_PRODUCT_REQUIREMENTS.md) and [feature specifications](FEATURE_SPECIFICATIONS.md). Release membership comes from [scope](INITIAL_RELEASE_SCOPE.md); the existence of a journey does not ship it early. All journeys have observable success plus failure/recovery. Gates refer to [open decisions](../../Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md).

## J-01

**Guest exploration and explicit account claim.** Requirements: AUTH-001, WORK-001, PRIVACY-005. Release A0; temporary capture conditional on OD-04.

Starting condition: unauthenticated visitor selects English/Urdu and a mode preference.

1. User selects guest trial; system explains lack of persistent library/cross-device sync and any approved temporary capture lifetime.
2. User explores permitted functions; system shows available capabilities without cloud/private-account access.
3. If temporary recording is approved, user records and reaches review; system offers immediate export/discard or account creation/claim.
4. User authenticates and selects claim; system identifies selected content and creates one saved item in the new private workspace after explicit confirmation.

Success: content is claimed once or deliberately exported/discarded without hidden cloud transfer. Errors/recovery: registration cancellation or failure leaves the disclosed temporary recovery/export path; replay creates no duplicate. If trial capture is unsupported/not approved, explain exploration-only limits. Never promise recovery after platform eviction or beyond the approved policy.

## J-02

**New registration and first private workspace.** Requirements: AUTH-002, AUTH-005–006, ROLE-001, WORK-001.

Starting condition: new user chooses account creation; OD-05/06 identity/audience notices are approved before real signup.

1. User starts registration; system presents approved verification/notices and separately excluded-by-default training policy.
2. User completes verification; system opens that account's private workspace and universal dashboard.
3. User chooses app/output language and mode preference; system retains separate language settings and shows storage/sync status without invented allowances.

Success: authenticated user sees own workspace and both modes under one identity. Errors/recovery: cancelled/invalid/expired verification cannot open private content and offers retry; no microphone request is required just to register. Another user's identity cannot be substituted by changing mode or account metadata.

## J-03

**Create, find and maintain a multilingual course.** Requirements: COURSE-001–003, LECTURE-001, STUDENT-001, UX-001–003.

Starting condition: authenticated owner/editor has a permitted workspace.

1. User chooses New course, enters name/description and required preferred language plus optional additional languages.
2. System validates required fields and saves; user sees it in both appropriate library and recent activity.
3. User reopens/edits course and creates a lecture with number/title/date and inherited-or-overridden languages.
4. System warns on duplicate display number without overwriting; user can search permitted titles or archive without deletion.

Success: course/lecture reopen with separate app/source/output languages and independent materials. Errors/recovery: missing name/language is identified without losing entered fields; offline pending save is labeled; denied scope reveals no hidden course. Urdu and keyboard/screen-reader use preserve required controls.

## J-04

**Record a lecture.** Requirements: RECORD-001–005, ANDROID-001, WEB-001, SETTING-001.

Starting condition: user has a permitted course/lecture or creates it inline; supported microphone/storage and approved recording notice are available.

1. User selects prominent Record; system reuses target and presents compact title/number/language/retention/options.
2. User confirms notice and permission; system preflights storage/capability and only then shows active recording.
3. User pauses/resumes; system shows correct media duration, input/status and saved condition without counting pause as sound.
4. User stops; system finalizes to review, never auto-processes.

Success: captured committed portions belong to the selected lecture. Errors/recovery: denied mic/no space/route loss/interruption gives a specific status and preserved committed audio. Android/background and browser suspension limitations are disclosed. No cloud quota blocks local capture or deletes its sole copy.

## J-05

**Recover an interrupted recording.** Requirements: RECORD-004–006, SYNC-001, SYNC-004.

Starting condition: a prior capture was interrupted by app crash/shutdown/OS/storage conditions.

1. User reopens; system detects available recovery and identifies the recording, saved portions, gaps/corrupt or incomplete portions.
2. User inspects/playbacks recovered audio; system offers review, permitted export and safe retry actions.
3. User chooses save/process later; system preserves committed content and resumes authorized upload when permitted.

Success: verified committed portions remain unchanged; a failed tail does not erase the session. Errors/recovery: absent/physically lost/never-committed audio is explicitly unavailable, not invented. Restored app never restarts the mic automatically. Deleted/revoked content cannot be resurrected as a new cloud item by stale recovery.

## J-06

**Review, save, process or discard.** Requirements: RECORD-007–008, TRANS-003, PRIVACY-002–003.

Starting condition: ordinary or recovered recording has stopped.

1. User plays available audio and checks duration/gaps/title/target/languages; system shows local save versus cloud state.
2. User renames/retargets and chooses transcript retention, save-only, process, export or discard.
3. Save-only keeps audio and creates no AI job; enabled authorized synchronization is a separate action/policy.
4. Process shows sources/outputs/language/transfer and approved usage estimate for explicit confirmation; offline approval is labeled pending.

Success: the selected action occurs and original audio is never replaced by generated notes. Errors/recovery: cancelling discard keeps the recording; sole-copy removal warns; expired estimate requires renewed approval; failed processing retains the original and a retry path.

## J-07

**Generate detailed and revision notes.** Requirements: TRANS-001–005, NOTES-001–003, NOTES-006–007, BILL-002.

Starting condition: permitted usable audio/PDF sources are selected and cloud/estimate/retention choices approved.

1. User selects detailed/revision/other forms and output language; system explains available sources and processing status.
2. System transcribes/extracts as available and presents uncertain spans/failed pages; retained text is correctable, temporary-only text follows approved cleanup.
3. System produces a candidate with organized detailed notes, shorter revision material, citations and teacher/AI distinctions; user reviews before saving.
4. User saves a new version; system preserves original and source provenance.

Success: chosen forms are accessible/editable with honest source support. Errors/recovery: insufficient evidence, limit, provider error or partial output is explicitly labeled; prior notes/audio stay intact and retry avoids duplicate logical charges. Quality targets remain approval gates, not claimed results.

## J-08

**Upload multiple lecture PDFs.** Requirements: MATERIAL-001–004, NOTES-005.

Starting condition: permitted lecture exists; user has selected one or more PDFs.

1. User attaches PDFs; system displays validation/upload/extraction state per item and keeps lecture association.
2. User previews pages and extraction failures; system uses physical-page references and never hides a failed page as success.
3. User may add another file; system offers regeneration while current notes remain active.

Success: multiple PDFs remain independently previewable and later searchable within permitted course scope. Errors/recovery: password/corruption/oversize/scanned-only/native-slide failure gives the correct action, such as export-to-PDF or future OCR; usable originals/other files are preserved. Interrupted upload resumes authorized progress, not duplicate files.

## J-09

**Ask one lecture a question.** Requirements: CHAT-001, CHAT-003–004, STUDENT-003.

Starting condition: R2 lecture chat is available and permitted material has usable evidence.

1. User opens the floating/lecture assistant; system displays exactly that lecture as scope.
2. User asks in desired output language; system answers using permitted lecture evidence and available source references.
3. User opens citation or reviews insufficiency, then reopens/deletes conversation as desired.

Success: answer is supported or limitation is explicit; history deletion does not delete source notes/audio. Errors/recovery: unavailable evidence/contradiction produces a sourced limitation; an optional general explanation is clearly separate. A fact only in another lecture is not falsely attributed to this one, and access loss during answering blocks newly unauthorized content.

## J-10

**Ask across a course and search materials.** Requirements: CHAT-002–003, MATERIAL-004, ROLE-001.

Starting condition: R2 course intelligence exists; selected course contains multiple lectures, retained transcripts, PDFs and/or notes with different grants.

1. User selects course scope and asks/searches; system states available/incomplete coverage.
2. System draws only from permitted active sources across lectures and cites each relevant supporting location.
3. User opens sources; current access is checked, and deleted ones show unavailable.

Success: cross-lecture answer/search uses permitted sources and no restricted-course/lecture names/snippets leak. Errors/recovery: missing/unprocessed/conflicting sources are disclosed; no answer claims full course coverage from partial evidence, and non-retained transcripts cannot remain secretly searchable. Changing scope requires an explicit context change, not an implicit global search.

## J-11

**Create, revise and review flashcards.** Requirements: STUDY-001–002, NOTES-006.

Starting condition: R2 study tools and permitted lecture sources/downloaded study set are available.

1. User chooses sources to generate cards or creates a front/back card manually; system labels AI origin and available sources.
2. User edits/saves/reopens/deletes selected cards; system leaves other cards and source notes intact.
3. User starts revision, records personal responses and returns to progress; offline downloaded review remains local pending sync.

Success: revised cards and personal progress persist without exposing another member's private review history. Errors/recovery: unsupported/unavailable evidence is not fabricated; offline replay counts a review once. Scheduling rules are OD-15; no optimal-memory or unrelated gamification claim is introduced.

## J-12

**Take and retry a quiz.** Requirements: STUDY-003–004.

Starting condition: R2 permitted quiz set is created from selected sources with supported question types.

1. User reviews/edits or regenerates a candidate set; system retains the usable previous set until explicit replacement.
2. User answers multiple-choice/short-answer questions and submits; system shows score, explanations and available references.
3. User reviews disputed AI short-answer grading/corrects it where supported, then starts a new retry attempt.

Success: results match the accepted answer fixture and retry is separate; repeated sync of one attempt does not count twice. Errors/recovery: offline submission remains pending, missing evidence is labeled, and provider grading limitations are disclosed. The product does not claim formal-assessment accuracy or modify original lecture content to match a quiz answer.

## J-13

**Work offline and reconnect safely.** Requirements: OFFLINE-001–004, SYNC-001–004, SETTING-002–003.

Starting condition: signed-in user has local media/downloaded content; approved network preference applies.

1. Network drops; user records/replays local audio and edits an available note; system labels local/pending state and preserves drafts through ordinary restart.
2. User requests permitted processing or encounters unavailable local AI; system distinguishes supported local work from an explicitly approved online queue.
3. Reconnect resumes authorized uploads/sync/processing subject to preference, keeping verified progress and single logical outputs.
4. Another device edited the same item; system preserves both copies and asks for resolution.

Success: no silently lost draft, duplicated upload/charge or resurrected deleted item. Errors/recovery: disallowed network, quota, reauthentication, expired/revoked access and missing local file each have a truthful wait/retry path. Server-confirmed deletion/sharing/billing cannot be falsely completed offline.

## J-14

**Switch Student and Professional Mode.** Requirements: VISION-002, STUDENT-001, PRO-001, UX-002.

Starting condition: one account is signed in, possibly recording or using Urdu locale.

1. User switches mode; system updates context labels/appropriate available workspace content on the same dashboard.
2. User returns; system preserves account, permissions, language choices, drafts and active recording target/status.
3. User selects a capability not delivered in that release; system explains its unavailability rather than impersonating a working feature.

Success: no separate signup/billing identity or implied grant is created. Errors/recovery: unavailable Professional outputs in early release remain explicitly deferred; switching cannot silently end/move a recording, expose private content or alter another user's role.

## J-15

**Record a private professional meeting.** Requirements: PRO-001–002, RECORD-001–007, PRIVACY-004.

Starting condition: R3 Professional Mode and permitted private workspace exist; relevant recording notices apply.

1. User creates a title/description/type/date/language session; system identifies its private scope.
2. User acknowledges notice, grants microphone and starts/pause/resumes/stops capture; system provides recording status/durable local recovery behavior.
3. User reviews, renames, sets transcript retention and chooses save-only/process/export.

Success: audio belongs to that session and remains private; save-only generates no minutes/transcript job. Errors/recovery: unavailable microphone/OS interruption/low storage uses the common recovery journey. Creating a meeting never automatically invites participants, emails actions or certifies lawful recording in every workplace/country.

## J-16

**Generate minutes, decisions and action items.** Requirements: PRO-003–005, NOTES-003–007.

Starting condition: permitted R3 session sources and processing acknowledgement are available.

1. User chooses transcript/summary/key points/minutes/decisions/actions/output language; system processes with source limitations.
2. User reviews cited outputs; system leaves unknown owner/date unset and separates suggestions from explicit commitments.
3. User corrects labels/owner/date, saves versions, optionally regenerates a candidate or independently deletes/exports/shares an output.
4. User returns through session history/search or asks session-scoped chat.

Success: original output/history and audio are preserved unless deliberately deleted. Errors/recovery: unclear/contradictory speech is labeled, failed regeneration keeps prior output, unauthorized sharing fails, and cross-session scope is not silently invented. No external assignment occurs automatically.

## J-17

**Share a course with another account.** Requirements: WORK-002, SHARE-001–004, ROLE-001–002.

Starting condition: R3 owner controls a collaborative workspace/course; membership/grant policies are approved.

1. Owner selects recipient, viewer/editor and course/lecture scope; system previews visibility, excluded restricted lectures and exported/offline-copy limits.
2. Owner confirms invitation; intended recipient authenticates and accepts within approved eligibility.
3. Recipient opens granted materials; system permits only that role/scope and leaves unrelated personal content/private study history hidden.
4. Owner can revoke; system denies new server access/publication as applicable.

Success: intended scope is shared without exposing all personal items. Errors/recovery: wrong recipient/expired/replayed invitation is handled without duplicate grants; editor/viewer cannot change membership. Selected-item sharing waits for OD-03 and cannot expand silently to sibling audio or whole course.

## J-18

**Manage subscriptions, credits and usage limits.** Requirements: AUTH-006, BILL-001–004, SETTING-001.

Starting condition: user views available storage/processing status; commercial controls require R3 and approved terms.

1. User reviews usage/estimate and, at commercial release, plan/credit/renewal/expiry/tax/refund terms with no invented values.
2. User selects an eligible change/purchase/cancel; system marks pending until authoritative confirmation and explains effective consequences.
3. User reaches a cloud limit; system explains blocked new work and permitted retry/upgrade/wait choice while keeping local capture, saved access/export/deletion available.

Success: repeated confirmation causes one logical charge/credit change and retained data is not silently removed. Errors/recovery: payment pending/failure, stale estimate and unsupported currency/market are explicit; no real payment service is configured by this specification. OD-14 governs terms and quotas.

## J-19

**Delete individual content and manage versions.** Requirements: PRIVACY-002, COURSE-004, LECTURE-003, TRANS-003, NOTES-004–006.

Starting condition: user has deletion permission for a material/version/course/lecture.

1. User selects delete-local or delete-cloud/item/version; system previews sole-copy risk, descendants, surviving derivatives and approved recoverability.
2. User cancels or confirms, optionally selecting explicit derivative purge; system applies only the authorized selection and denies removed evidence in new searches/citations.
3. Where approved trash exists, user may restore eligible material under current parent/access rules.

Success: transcript deletion does not delete audio; version deletion leaves unselected versions; parent deletion leaves unrelated parents/siblings. Errors/recovery: no permission, purged data, unavailable backup or stale offline copy cannot be represented as a successful restore. Remaining visible notes may contain quotes; removed hidden source text cannot stay searchable.

## J-20

**Export data and request account deletion.** Requirements: PRIVACY-003, PRIVACY-006, WORK-003.

Starting condition: authenticated user has approved verification; shared ownership/retention/export policies are resolved for affected scope.

1. User requests selected authorized export before deletion; system identifies originals/notes/versions/metadata and excludes inaccessible content/private histories of others.
2. System supplies authorized export with missing-item manifest; user can inspect it; failures leave originals intact.
3. User requests account deletion; system previews shared/owned consequences and approved exceptions, obtains confirmation/verification and shows progress.
4. New access/processing is denied after confirmed deletion; system does not announce final purge while required copies remain.

Success: user controls export/deletion without a subscription gate. Errors/recovery: failed/expired/revoked export can be retried within rights; cancellation before confirmation changes nothing. Last-owner/content-on-departure and legal/backup retention remain explicit OD-02/06/07/08 gates, not guessed behavior.

## J-21

**Recover an account, handle expiry and log out.** Requirements: AUTH-002–005, PRIVACY-007.

Starting condition: existing user cannot sign in or a protected session expires; approved identity recovery policy exists.

1. User requests recovery; system gives a neutral public response and approved verification steps.
2. After successful verification, user regains only their account; failed/expired verification offers retry with no bypass.
3. On expiry, system blocks protected work and preserves allowed local recovery state; user reauthenticates or logs out.
4. Before destructive cache cleanup, system warns about sole unsynced copies; another user's sign-in never exposes them.

Success: verified recovery/session revocation and account isolation are preserved. Errors/recovery: lost factors/contact, active recording during logout or unavailable verification follows OD-05; support cannot promise access without proof or silently discard active unsynced recording.

## J-22

**Leave a workspace or transfer ownership.** Requirements: WORK-003, SHARE-002–003, SYNC-004.

Starting condition: R3 member/owner has shared content and OD-02 ownership/retention policy is approved.

1. Member selects leave or owner removes member; system previews content/grant/export consequences under that approved policy.
2. Last owner requests departure; system requires accepted transfer or explicit reviewed deletion rather than producing an ownerless workspace.
3. Confirmed removal denies new scoped access/jobs; reconnect applies revoked status without erasing unrelated personal workspaces.

Success: continuity and grant removal occur with the disclosed contribution policy. Errors/recovery: declined/unaccepted transfer leaves existing owner unchanged; offline delivered copies remain a disclosed limit. Until OD-02 is resolved, do not decide whether another member may erase or retain a departing author's contributions.

## J-23

**Edit, replace, restore and regenerate notes.** Requirements: NOTES-003–007, SYNC-002.

Starting condition: saved AI original and later user note version exist with editable rights.

1. User edits a draft and saves new; system keeps original snapshot and origin labels.
2. User replaces after confirmation or restores a previous version; system creates a new saved version and retains prior history unless separately deleted.
3. New PDF/corrected transcript arrives; system marks affected notes stale and offers candidate regeneration, never auto-promotes it.
4. If another device changed the note, system presents both drafts/copies and an explicit resolution path.

Success: no silent loss/overwrite, chosen version is active and permitted individual deletion is possible. Errors/recovery: failed save/generation keeps draft/prior version; cancel replacement/delete changes nothing; deliberate current/original deletion explains resulting active/empty state.

## J-24

**Privacy protection, app lock and limited support.** Requirements: PRIVACY-001, PRIVACY-005, PRIVACY-007–008, ROLE-002.

Starting condition: private account; any app-lock/support-content-access policy has been explicitly approved (OD-13/17).

1. User reviews privacy/default training exclusion and sessions; system offers applicable retention/export/session choices independently of improvement consent.
2. Where approved/supported, user enables app lock/biometric preference; opening protected content requires approved unlock and disclosed fallback.
3. Ordinary support views safe metadata; source access remains denied unless separately approved within a named scope/expiry.

Success: no default training grant, diagnostic source leak or unlock bypass. Errors/recovery: unsupported/failed biometric stays protected with approved alternative; expired support access is denied. Until policy approval, do not claim a lock, fallback method or support consent mechanism exists.

## J-25

**Future expansion readiness boundary.** Requirements: ROLE-003, FUTURE-001–006.

Starting condition: initial Android/Web features exist and a later expansion is separately approved; none is authorized now.

1. User/institution requests visual, new-language, iOS, institutional, connector/market or analytics capability; system advertises only evaluated/shipped support.
2. Each future discovery defines actual inputs/roles/permission/privacy/retention and measurable acceptance before activation.
3. Unsupported classes/markets show a limitation rather than broad promises or access to private materials.

Success: later feature meets its approved scope without weakening baseline privacy/recovery/source fidelity. Errors/recovery: missing evaluation, tenant policy or connector consent keeps that feature unavailable and leaves initial functions usable. No tenant administrator gains arbitrary personal-account ownership; no connector silently sends source content externally. OD-18 preserves future decisions.
