# Feature specification

Status: review draft. Requirement IDs refer to [product requirements](PRODUCT_REQUIREMENTS.md); lifecycle windows are owned by [data lifecycle](../Database-Design/DATA_LIFECYCLE.md). Every mutation is authorized, versioned and auditable without logging content.

## Account, dashboard and organization (PR-01,03,04,09,16)

Account settings store app locale, timezone, default output language and device sync policy. Course creation requires title and at least one BCP-47 language tag (`en`, `ur` initially); lectures inherit language hints with explicit override and optional detection. Output language can differ from speech and UI. Mode switching preserves content and current recording. The universal dashboard combines recent activity and course/workspace cards, showing local-only, pending, synced, conflict and failed badges. Empty states offer course creation and Record. Search returns only authorized content.

Courses live in a workspace; lectures belong to one course. Professional sessions belong to a workspace, with type meeting/seminar/conference/workshop/other. Lecture and session numbers are display labels, not unique identifiers. Duplicate numbers are allowed with a warning. Archiving hides an item without deleting its materials.

The assistant is available across screens once chat ships in Phase 3. It displays its selected course/lecture/session before a question is sent. No selected scope means help/navigation only; never search every workspace implicitly. During recording it must not obscure stop/pause or use the microphone.

## Capture and review (PR-02,10,11)

Record opens a compact sheet: target, number/title, speech languages/auto detection, output language, transcript retention, local/cloud processing preference and consent acknowledgement. Course/workspace is mandatory for signed-in durable saving; creating one inline is supported. Guest trial uses a temporary target. Show mic permission rationale only when needed. Preflight checks writable space, microphone availability and device capability. Refuse a false recording state if capture fails.

Capture state machine: `draft → recording ↔ paused → finalizing → review → queued`; interruption yields `interrupted → recovered_review`. Timer measures media duration excluding pauses; separately store wall-clock times and interruption gaps. Show recording indicator, input level, saved status, remaining-space warning, pause and stop. Android notification provides status/stop. Never auto-restart microphone after reboot or permission revocation.

Review offers playback, title/target/language edits, transcript-retention choice, process/save-only, export and discard confirmation. Pressing Stop does not grant cloud AI permission. Save-only synchronizes approved media when account sync is enabled, but creates no AI job. Process explains which content goes to the provider, estimates usage, and requires online authorization or records an explicit pending request. Cancel processing leaves audio intact. Local transcription uses an explicit setting and may run without cloud access; capability failure falls back to queued cloud processing only after user approval.

## Uploads, transcripts and generation (PR-03–07)

Phase 2 accepts PDFs, including PDF slide decks. Native slide formats require later explicitly supported conversion; unsupported files give an export-to-PDF instruction. Quarantine uploads before parsing; password-protected, corrupt, oversized and scanned-only files get distinct actionable states. Scanned OCR is a later enhancement unless a reviewed Phase 2 provider supports it with adequate evaluation. Never generate from empty extraction.

Transcript segments contain time bounds, original recognized text, language, optional speaker label and uncertainty. Confidence is provider-specific and may be unavailable; do not label uncalibrated model scores as probability of correctness. User corrections create a revision, preserving provenance while retention permits. Correcting a transcript marks dependent notes/indexes stale, never silently changes them. Non-retained text is ephemeral processing data with no persistent transcript or transcript-vector index; the user is told its temporary processing window. Audio-based reprocessing remains possible while audio exists.

Generation selection includes detailed notes, short revision, summary, important points, definitions, examples, flashcards and quizzes. Phase 2 delivers note forms; Phase 3 delivers cards/quizzes and course retrieval. Detailed notes include teacher explanations and detected emphasis/repetition as evidence-backed suggestions, not claims about teacher intent. Each generated block distinguishes source statement, AI explanation or uncertain interpretation and attaches source anchors when available. Missing evidence produces a visible limitation.

Each generation run snapshots source revisions and output language. Uploading a PDF offers “Generate a new version using this material”; dismissal leaves all notes unchanged. Regeneration creates a candidate, never promotes it automatically. Partial failure keeps completed stages and shows retry for the failed stage. No double charging for replayed work.

## Notes and study tools (PR-05–07)

A note document has a stable title and active version pointer. Versions are immutable snapshots; editing uses a local draft. Save new version adds a child snapshot. Replace asks confirmation and creates a replacement snapshot plus pointer change; it never mutates history. Restore creates a new snapshot copied from the selected version. Rename changes the document title. Delete version confirms affected citations/current selection and chooses another active version or leaves an empty document. Original AI snapshot is system-protected from automatic overwrite, but the user may deliberately delete it with warning. Independent explicit deletion has priority over preservation.

Concurrent edits require a base revision; conflict presents both versions and saves a conflict copy. Drafts survive offline restart for signed-in users. No last-write-wins for note bodies. Flashcards include front/back/source and editable scheduling state; proposed initial review uses due-date intervals, not a claimed scientifically optimized personalization engine. Quizzes include question, choices or short answer, correct answer, explanation and citation. Grade short answers with a disclosed AI limitation and allow correction; never use these scores for formal assessment without later validation.

## Chat and professional intelligence (PR-07–09)

Lecture chat retrieves only that lecture; course chat spans permitted lectures/materials. Responses cite evidence or state insufficiency; optional general explanation must be clearly marked and may not impersonate source content. Citation click seeks audio, opens PDF page or displays retained text if permitted. Deleted sources show “source unavailable”; answers cannot expose hidden cached snippets. Chat history is deletable independently and is not automatically treated as authoritative course evidence.

Professional outputs include minutes, summary, key points, decisions and action items with optional owner/due date. Unknown owner/date stays unknown. Suggested actions are distinct from explicitly stated commitments. Speaker diarization uses anonymous labels unless a user names them; no biometric identity inference. No action is emailed, assigned externally or scheduled automatically.

## Collaboration, billing and administration (PR-09,12–15)

Private workspaces have only their owner. Phase 4 invitations require authenticated acceptance and expire; sharing previews recipients, role and scope. No public links by default. Editors manage content in granted scope; viewers read and export permitted material; owners control members, billing and workspace deletion. Restricted lectures require explicit grants within authorized course access. Changing roles immediately affects server reads, citations, downloads, jobs and chat. Offline devices cannot guarantee immediate erasure of already downloaded content; disclose and minimize caches.

Usage estimates precede cloud AI; reaching quota blocks new paid processing, never local recording, export, deletion or access to already saved data. Server ledger is authoritative. Refund/reversal and webhook replay must reconcile exactly once. Administration has least-privilege support metadata views, explicit time-limited content access only if approved and logged, and no default access to recordings.

## Deletion and export (PR-12–14)

Every material exposes local removal versus cloud/account deletion distinctly. Local removal is unavailable for unsynced sole copies unless export/discard is confirmed. Recording, transcript, PDF, note document and individual version can be deleted separately. Parent deletion previews descendants. Export includes originals selected by the user, human-readable notes and machine-readable metadata, languages, versions, provenance and a manifest of missing/deleted sources. Export and restore never bypass current permissions. The exact contracts live in [API](../Architecture/API_SPECIFICATION.md).
