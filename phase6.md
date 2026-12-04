# Phase 6 — Recording System

**Project:** AI Learning Companion  
**Phase:** 6 of 29  
**Status:** Ready for Codex execution  
**Project root:** `D:\AI-Learning-Companion`

---

## 1. Objective

Implement the core recording system for the AI Learning Companion on both Web and Android.

Users must be able to record lectures, classes, seminars and other sessions, associate recordings with the correct workspace, course and lecture, review completed recordings, and save or discard them.

Recording reliability is a top engineering priority. The system must protect recordings against ordinary interruptions and avoid silently losing captured audio.

This phase establishes the recording foundation for future transcription, AI notes and learning features.

## 2. Mandatory preparation

Before writing code, inspect the existing project and read the relevant authoritative documents:

- `AGENTS.md`
- `DOCUMENTATION_INDEX.md`
- `Development-Planning/DEVELOPMENT_ROADMAP.md`
- `Development-Planning/DEVELOPMENT_WORKFLOW.md`
- `Development-Planning/Instructions/instructions.md`
- `Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md`
- `Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md`
- `Documentation/Product-Blueprint/FEATURE_SPECIFICATIONS.md`
- `Documentation/Product-Blueprint/USER_JOURNEYS_AND_WORKFLOWS.md`
- `Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md`
- `Documentation/UI-UX/DESIGN_SYSTEM.md`
- `Documentation/UI-UX/SCREEN_SPECIFICATIONS.md`
- `Documentation/Architecture/`
- `Documentation/Database-Design/`
- Phase 2 acceptance criteria and open-decision register.
- Phase 3, 4 and 5 completion reports.

Locate the exact recording requirements and acceptance groups in the existing documentation. Preserve their IDs and traceability.

Do not invent new product policies or silently override unresolved decisions.

Inspect the existing Phase 3–5 implementation before making changes. Extend the current architecture instead of creating a parallel application or replacing existing functionality.

## 3. Recording functionality

### 3.1 Recording entry points

Users must be able to start a recording:

- From a selected lecture.
- From an appropriate course context.
- Through a clearly accessible recording action.

Every recording must belong to the correct authenticated user, workspace and applicable course/lecture.

Do not allow one user's recording to become accessible to another user's workspace.

### 3.2 Recording controls

Implement the essential controls:

- Start recording.
- Pause recording.
- Resume recording.
- Stop recording.
- Display elapsed recording time.
- Display recording status.
- Handle microphone permission requests and denials.
- Prevent accidental duplicate recording sessions.
- Warn users before destructive actions where appropriate.

The interface must clearly distinguish recording, paused, saving, completed and failed states.

### 3.3 Recording metadata

Capture appropriate metadata, including:

- Recording ID.
- Owner and workspace association.
- Course and lecture association where applicable.
- Recording start and end timestamps.
- Duration.
- Recording status.
- Audio format and technical metadata.
- Creation and modification timestamps.
- Local storage reference and server reference where applicable.
- Failure or recovery information where necessary.

Use the existing database conventions and migration system.

Do not store large audio binaries directly in PostgreSQL.

### 3.4 Audio capture

Implement platform-appropriate audio capture.

**Android:**
- Use native Android audio recording APIs.
- Handle microphone permissions correctly.
- Support recording while the application is not in the foreground using an appropriate foreground service and notification.
- Handle screen locking, application backgrounding and activity recreation.
- Handle interruptions such as incoming calls, microphone unavailability and process termination as safely as the platform allows.
- Follow Android foreground-service and microphone permission requirements.

**Web:**
- Use supported browser microphone capture APIs.
- Handle permission denial, unavailable devices and device changes.
- Handle browser tab visibility changes and recording interruptions.
- Clearly communicate browser limitations.
- Do not claim that recording can continue after the browser or tab is terminated unless actually supported and verified.

Do not pretend the two platforms have identical capabilities.

## 4. Recording reliability and recovery

This is one of the most important parts of the phase.

Implement a reliable local recording strategy.

Requirements:

1. Audio must be written to durable local storage rather than existing only in memory.
2. Use recoverable recording segments or an equivalent crash-resilient strategy where supported.
3. Preserve completed segments when recording is interrupted.
4. Maintain enough metadata to identify incomplete recordings.
5. Detect incomplete or interrupted recording sessions on application restart.
6. Provide a recovery path that allows users to recover available audio.
7. Never silently overwrite a previous recording.
8. Never silently discard recovered or partially saved audio.
9. Handle insufficient storage and write failures.
10. Clean up temporary files only when it is safe to do so.

For Android, consider process death, device restart, storage exhaustion and permission changes.

For Web, consider tab closure, browser crashes, page reloads, device disconnection and browser storage limitations.

Do not promise recovery of audio that was never successfully written to storage.

Document the actual recovery guarantees and limitations of each platform.

## 5. Completed recording review

After stopping a recording, provide a review step before any future AI processing.

Users should be able to:

- See the recording's title and associated course/lecture.
- See its duration.
- Play the recorded audio.
- Pause and resume playback.
- Seek through the audio.
- Rename the recording.
- Save the recording.
- Discard the recording after confirmation.

Provide appropriate saving, failure and retry states.

A recording must not disappear simply because a save request failed.

The review experience must be understandable and usable on mobile and desktop.

## 6. Transcript retention preference

The product specification allows users to choose whether the full transcript should be retained.

However, transcription itself belongs to Phase 8.

For this phase:

- Preserve the existing product requirement and its traceability.
- Add a suitable recording-level preference only if the existing specifications define its behavior and timing.
- Do not implement transcription.
- Do not create placeholder transcripts or claim that transcription works.
- If the choice is intended to occur during a later processing step, document that dependency for Phase 8.

## 7. Backend and database integration

Implement the necessary backend and database support for the recording lifecycle.

Expected areas include:

- Recording metadata models and schemas.
- Database migrations.
- Recording creation and retrieval.
- Recording status management.
- Appropriate update and deletion operations.
- Authenticated ownership and workspace authorization.
- Secure audio upload or storage integration only where required by the approved Phase 6 architecture.
- Validation of recording associations.
- Safe handling of partial failures.

Follow existing API versioning and error-response conventions.

Do not expose local filesystem paths, internal storage locations or sensitive implementation details through public API responses.

Do not weaken the authorization checks established in Phase 4 and Phase 5.

## 8. Web application

Integrate recording into the existing Next.js application.

Implement the necessary screens and states:

- Recording entry point.
- Recording interface.
- Recording controls.
- Recording timer and status.
- Completed recording review.
- Saved recordings list or appropriate lecture-level recording history.
- Playback interface.
- Recovery and error states.

Use the existing workspace, course and lecture navigation.

Do not create a separate disconnected recording application.

The design should be clean, modern, professional and consistent with the existing design system.

Do not attempt a complete workspace redesign in this phase. Advanced overall UX refinement remains part of Phase 16.

## 9. Android application

Integrate recording into the existing native Kotlin and Jetpack Compose application.

Implement:

- Recording entry point.
- Recording screen and controls.
- Foreground recording service.
- Persistent local recording storage.
- Recording metadata persistence.
- Completed recording review and playback.
- Recovery of interrupted recordings.
- Appropriate permission and notification handling.
- Lifecycle-safe UI state management.

Use appropriate Android architecture and existing project conventions.

Do not implement a WebView-based recording system.

## 10. Security and privacy

- Require the correct authorization for recording access.
- Keep recordings private by default.
- Enforce workspace ownership.
- Prevent insecure direct access to other users' audio.
- Avoid logging audio contents, credentials, tokens or sensitive personal information.
- Handle microphone permissions transparently.
- Provide clear recording indicators.
- Do not automatically share recordings.
- Do not send recordings to an AI provider in this phase.

Respect existing privacy requirements and document any unresolved recording-consent or retention policies rather than inventing them.

## 11. Strict exclusions

Do NOT implement the following in Phase 6:

- Cloud synchronization and offline synchronization workflows — Phase 7.
- Transcription engine — Phase 8.
- PDF processing — Phase 9.
- AI notes generation — Phase 10.
- Flashcards and quizzes — Phase 11.
- AI chat and course intelligence — Phase 12.
- Professional meeting intelligence — Phase 14.
- Collaboration and sharing — Phase 15.
- Subscription and payment systems.
- iOS application.
- Complete workspace visual redesign.

Do not introduce an AI provider just to demonstrate recording.

Do not build future-phase functionality prematurely.

## 12. Testing requirements

Create meaningful automated tests for the new functionality.

**Backend:**
- Recording creation and retrieval.
- Ownership and workspace isolation.
- Invalid course/lecture associations.
- Recording status transitions.
- Metadata validation.
- Partial failure handling.
- Migration upgrade and downgrade.
- Audio storage authorization, if implemented.

**Web:**
- Microphone permission granted and denied.
- Start, pause, resume and stop.
- Recording review and playback.
- Save and discard.
- Storage or recording failures.
- Recovery behavior where browser testing permits.

**Android:**
- Recording state transitions.
- Permission handling.
- Foreground service behavior.
- Lifecycle changes.
- Local persistence.
- Playback.
- Interrupted recording recovery.
- Storage failure handling.

Test on actual supported devices and browsers where available.

Do not report device-level verification if only JVM or mocked tests were executed.

Run all relevant existing tests from Phases 3–5 to ensure existing functionality has not regressed.

## 13. Documentation and deliverables

Update the relevant technical documentation.

Create:

`Reports/PHASE_06_COMPLETION_REPORT.md`

The report must include:

1. Implemented functionality.
2. Architecture and important technical decisions.
3. Database and API changes.
4. Web implementation.
5. Android implementation.
6. Local storage and recovery strategy.
7. Security and privacy considerations.
8. Tests executed and their actual results.
9. Device/browser verification details.
10. Known limitations and unresolved decisions.
11. Any deferred work.
12. Exact files created, modified or deleted.

Also update the documentation index where appropriate.

Preserve all existing project documentation and historical completion reports.

## 14. Git and project safety

- Inspect Git status before starting.
- Preserve all existing uncommitted user work.
- Do not discard or overwrite existing changes.
- Do not commit or push without explicit user approval.
- Do not commit credentials, environment files, local databases, private keys or generated local data.
- Do not install system-wide software unnecessarily.
- Keep project-local development conventions intact.

## 15. Completion conditions

Phase 6 can be reported as complete only when:

- Web recording functionality is implemented and tested.
- Android recording functionality is implemented and tested.
- Recording metadata is correctly associated with users, workspaces, courses and lectures.
- Completed recordings can be reviewed and played back.
- Local persistence works.
- Interruption handling and recovery are implemented to the documented platform limits.
- Authorization and privacy checks pass.
- Relevant existing tests pass without regressions.
- Documentation and the completion report are present.

If any requirement cannot be completed, clearly identify it as incomplete. Do not mark it complete merely because the basic recording button works.

## 16. Final instruction to Codex

Work exclusively on **Phase 6 — Recording System**.

Follow the authoritative product requirements, existing architecture, 29-phase roadmap and project instructions.

Do not skip requirements, invent product decisions, start Phase 7 or silently expand the scope.

At the end, stop and provide the completion report for review.

**Do not begin Phase 7 until the user explicitly approves Phase 6.**