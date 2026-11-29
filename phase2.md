# PHASE 2 — FINAL DEVELOPMENT SPECIFICATIONS

## Project: AI Learning Companion SaaS

**Phase:** 2 of 29  
**Phase Name:** Final Development Specifications  
**Status:** Not Started  
**Previous Phase:** Phase 1 — Codex Development Environment (Approved)  
**Execution Rule:** Complete Phase 2 only. Do not begin Phase 3 or application development.

---

# 1. YOUR ROLE

Act as a senior product manager, business analyst, requirements engineer, and software specification specialist.

Your task is to convert the existing approved product documentation into a precise, consistent, and implementation-ready set of product requirements.

The purpose of this phase is to eliminate ambiguity about what the AI Learning Companion must do.

Future developers and Codex sessions should be able to understand:

- What the product is.
- Who it serves.
- What users can do.
- How features should behave.
- How different features relate to each other.
- What is required for the initial release.
- What belongs to later releases.
- How successful implementation will be evaluated.

Do not redesign the product or introduce unrelated features.

Follow the existing approved documentation and decisions.

## Critical Rule

This phase is specification work only.

Do not:
- Create application source code.
- Build frontend or backend functionality.
- Create database schemas or migrations.
- Implement APIs.
- Build application screens.
- Install application dependencies.
- Deploy services.
- Begin Phase 3 or any later phase.

You are preparing requirements, not implementing them.

---

# 2. READ THE EXISTING PROJECT FIRST

Project root:

`D:\AI-Learning-Companion`

Before writing anything, inspect the current project and read the relevant existing documents.

At minimum, review:

1. `README.md`
2. `AGENTS.md`
3. `DOCUMENTATION_INDEX.md`
4. `PRE_DEVELOPMENT_REPORT.md`
5. `phase1.md`
6. `Reports/PHASE_01_COMPLETION_REPORT.md`
7. `Reports/PHASE_01_ENVIRONMENT_AUDIT.md`
8. All relevant Product-Blueprint documents.
9. Relevant Architecture documents.
10. Relevant UI-UX documents.
11. Relevant Database-Design documents.
12. Relevant Security-Privacy documents.
13. Relevant Business-Model documents.
14. The existing development roadmap and phase plans.
15. Relevant research documents.

Read the actual contents, not just filenames.

Use the approved documentation as the primary source of truth.

If documents disagree:

1. Identify the conflicting statements.
2. Determine whether a later explicitly approved decision resolves the conflict.
3. Do not silently choose between conflicting architectural or product decisions.
4. Record unresolved conflicts in the final report.
5. Continue with requirements that can be specified safely.

## Existing Decisions Must Be Preserved

The following decisions have already been approved:

- The product is a complete AI-powered learning and productivity companion.
- It targets international users from the beginning.
- Initial platforms are Android and Web.
- iOS is planned for later.
- English and Urdu are initial supported languages.
- Student Mode and Professional Mode are both part of the product.
- Both modes share one account and universal dashboard.
- The interface should be modern, friendly, colorful, professional, and approachable.
- The product should work offline wherever practical.
- Recording reliability is a highest-priority engineering requirement.
- Users can have private and collaborative workspaces.
- User content is excluded from AI model training by default unless the user explicitly opts in.
- Users control the retention and deletion of their content.
- The platform should support local and cloud storage.
- Complete AI notes can be processed in the cloud when connectivity is available.
- Automatic synchronization should resume when internet connectivity returns.
- The initial AI provider should be replaceable through a provider-independent architecture.
- Future integrations and iOS support should be considered without implementing them prematurely.

These are approved decisions, not questions to reopen.

If the existing documentation gives more precise requirements, preserve those details.

---

# 3. STEP 1 — ESTABLISH THE PRODUCT REQUIREMENTS STRUCTURE

Create a clear product requirements structure.

Organize requirements into the following categories:

1. Product vision and goals.
2. User types and roles.
3. Account and workspace management.
4. Student Mode.
5. Professional Mode.
6. Course and lecture management.
7. Recording.
8. Transcription.
9. PDF and learning-material management.
10. AI notes and summaries.
11. Flashcards and quizzes.
12. AI chat and search.
13. Offline functionality.
14. Cloud synchronization.
15. Collaboration and sharing.
16. Notifications and settings.
17. Subscription and usage management.
18. Security and privacy.
19. Accessibility and usability.
20. Platform-specific requirements.
21. Future capabilities.

For every category, distinguish:

- Required behavior.
- Optional behavior.
- User-controlled behavior.
- System-controlled behavior.
- Dependencies on other features.
- Requirements that belong to later phases.

Do not confuse a feature's existence with its detailed behavior.

For example, writing "the app supports recording" is insufficient.

A proper requirement must explain how recording starts, how it is associated with a course or session, what happens when the user pauses or stops, and what happens if the application is interrupted.

---

# 4. STEP 2 — DEFINE USER TYPES AND PERMISSIONS

Specify the different types of users and their responsibilities.

Consider:

- Guest users.
- Registered users.
- Student users.
- Professional users.
- Workspace owners.
- Workspace members.
- Institutional administrators.
- Platform administrators.

Use only roles supported by the existing product decisions.

For every role, specify:

1. What the user can access.
2. What the user can create.
3. What the user can edit.
4. What the user can delete.
5. What the user can share.
6. What the user can manage.
7. What the user cannot access.

Clearly distinguish Student Mode and Professional Mode from account roles.

A user should not need separate accounts to use both modes.

Document how private content differs from shared workspace content.

Do not invent a complicated enterprise permission system beyond the approved scope.

If a permission rule remains unresolved, record it explicitly.

---

# 5. STEP 3 — DEFINE ACCOUNT AND WORKSPACE REQUIREMENTS

Specify the complete user account experience.

Include:

- Guest access.
- Registration.
- Login.
- Logout.
- Account recovery.
- Profile management.
- Language preferences.
- Student and Professional mode switching.
- Subscription information.
- Storage and AI usage information.
- Account deletion.
- Data export.
- Privacy preferences.
- App lock and biometric protection where supported.

## Workspace Requirements

Specify:

- Private workspaces.
- Collaborative workspaces.
- Workspace creation.
- Workspace membership.
- Invitations.
- Member permissions.
- Content ownership.
- Content visibility.
- Removing members.
- Leaving workspaces.
- Handling content when a member leaves.

Guest users may explore permitted functionality, but persistent saving and cross-device synchronization require an account.

Clearly document the transition from guest usage to a registered account.

Do not invent authentication technology or database structures here.

---

# 6. STEP 4 — DEFINE STUDENT MODE REQUIREMENTS

Student Mode is one of the core product experiences.

Specify its complete user journey.

## A. Student Dashboard

Define:

- Recent activity.
- Course library.
- Recent lectures.
- Pending processing.
- Recent notes.
- Quick access to recording.
- AI assistant access.
- Relevant usage information.

Preserve the approved combination of recent activity and course library.

## B. Course Management

A course contains multiple lectures and learning materials.

Specify:

- Course creation.
- Course naming.
- Course description.
- Course language selection.
- Multiple languages within a course.
- Course editing.
- Course archiving.
- Course deletion.
- Course organization.
- Course search.

The application must ask the user for a preferred language when creating a course.

Support multiple languages rather than assuming one language per user or course.

## C. Lecture Management

Specify:

- Lecture creation.
- Lecture numbering or naming.
- Lecture date.
- Lecture language.
- Lecture recording association.
- PDF attachments.
- AI-generated content.
- Lecture search.
- Editing and deletion.
- Lecture organization.

## D. Learning Materials

Specify how users manage:

- PDFs.
- Recordings.
- Transcripts.
- Notes.
- Flashcards.
- Quizzes.

These items should have appropriate independent lifecycles.

For example, deleting a transcript should not automatically delete its original recording unless the user explicitly chooses an operation that does so.

## E. Student Learning Workflow

Document the complete journey:

1. Open the dashboard.
2. Select or create a course.
3. Select or create a lecture.
4. Start recording or attach learning material.
5. Finish recording.
6. Review the recording.
7. Choose processing options.
8. Generate AI learning content.
9. Review and edit notes.
10. Use flashcards and quizzes.
11. Ask questions using lecture or course material.
12. Return to the content later.

Specify the expected behavior at every stage.

---

# 7. STEP 5 — DEFINE PROFESSIONAL MODE REQUIREMENTS

Professional Mode must use the same account and universal dashboard as Student Mode.

It should provide workflows for meetings, seminars, discussions, and professional sessions.

Specify:

- Creating a professional session.
- Session title and description.
- Recording a meeting.
- Transcription.
- Session summaries.
- Decisions.
- Action items.
- Meeting minutes.
- Editing generated content.
- Session history.
- Searching previous sessions.
- Professional AI chat.
- Exporting or sharing appropriate outputs.

For each generated output, define:

- What information it contains.
- Whether the user can edit it.
- Whether it can be regenerated.
- Whether it has version history.
- Whether it can be deleted independently.
- Whether it can be shared.

Do not assume that all Professional Mode sessions are collaborative.

Private sessions must remain private unless the user shares them.

---

# 8. STEP 6 — DEFINE RECORDING REQUIREMENTS

Recording reliability is one of the most important requirements of the entire product.

Define expected behavior carefully.

## Recording Setup

When a user presses the main recording button, the application should request the necessary details.

For Student Mode, consider:

- Course.
- Lecture.
- Lecture number or title.
- Recording language.
- Recording title.
- Transcript retention preference.

For Professional Mode, consider:

- Session title.
- Session type, if applicable.
- Language.
- Transcript retention preference.

Avoid asking unnecessary questions.

Use existing product decisions for the review and recording workflow.

## Recording Controls

Specify:

- Start.
- Pause.
- Resume.
- Stop.
- Recording duration.
- Recording status.
- Microphone permission handling.
- Audio interruption handling.
- Storage availability handling.

## Recording Reliability

Define requirements for:

- Frequent durable local saving.
- Segmented recordings.
- Interrupted recording detection.
- Recovery after application crashes.
- Recovery after unexpected shutdown.
- Partial recording preservation.
- Resuming uploads.
- Preventing duplicate processing.
- Detecting corrupted or incomplete files.
- User notifications about recording problems.

Do not promise impossible guarantees.

Android operating-system restrictions and browser recording limitations must be acknowledged.

## Review Screen

After recording ends, users must receive a review screen before AI processing.

Specify:

- Playback.
- Duration.
- Recording title.
- Associated course or session.
- Rename.
- Save.
- Delete.
- Processing options.
- Transcript retention selection.

The original recording must not be silently replaced by generated content.

---

# 9. STEP 7 — DEFINE TRANSCRIPTION REQUIREMENTS

Specify:

- English transcription.
- Urdu transcription.
- Mixed-language audio considerations.
- Language detection.
- Manual language selection.
- Timestamp support.
- Transcript editing.
- Transcript search.
- Transcript retention controls.
- Processing status.
- Error handling.

## Unclear Audio

When audio is unclear:

- The system should provide the best available transcription.
- Uncertain portions should be identified where technically supported.
- Confidence information should be provided where available.
- The system must not present uncertain speech as unquestionably accurate.

## Offline Behavior

Specify which transcription capabilities are expected offline.

Do not promise identical offline transcription quality on every device.

Distinguish:

- Offline recording.
- Offline transcription where supported.
- Cloud transcription.
- Pending transcription jobs.
- Automatic processing after connectivity returns.

---

# 10. STEP 8 — DEFINE PDF AND LEARNING MATERIAL REQUIREMENTS

Specify:

- PDF upload.
- PDF attachment to a lecture.
- PDF preview.
- PDF removal.
- Document processing status.
- Text extraction.
- Page references.
- Searchability.
- Handling unsupported or corrupted documents.
- Multiple PDFs per lecture.
- Multiple documents across a course.

PDFs should remain attached to their relevant lectures while being available to course-wide AI search when permitted.

Do not design the database or document-processing architecture in this phase.

---

# 11. STEP 9 — DEFINE AI LEARNING OUTPUTS

Specify all expected AI outputs.

## A. Detailed Notes

Define their purpose, expected content, organization, and editing behavior.

## B. Revision Notes

Define how they differ from detailed notes.

They should be shorter and designed for quick revision.

## C. Summaries

Define how lecture and professional-session summaries differ.

## D. Important Points

Specify how important concepts and key information should be presented.

## E. Definitions and Explanations

Specify how users can obtain understandable explanations of difficult concepts.

## F. Source References

Important generated information should include references to original sources where supported.

Examples:

- Recording timestamps.
- PDF page numbers.
- Relevant lecture material.

Do not invent references when a reliable source location is unavailable.

## G. Note Management

Users must be able to:

- Edit AI-generated notes.
- Preserve the original AI-generated version.
- Save new versions.
- Replace content with confirmation.
- Delete notes.
- Delete individual versions.
- Restore previous versions where supported.
- Rename notes.

Different users may want to retain or delete old notes, so do not impose one retention behavior on everyone.

## H. Regeneration

When new material is uploaded:

- Preserve existing notes.
- Notify the user that additional material is available.
- Offer regeneration.
- Do not silently overwrite existing notes.

Specify expected behavior for failed or incomplete AI processing.

---

# 12. STEP 10 — DEFINE FLASHCARDS AND QUIZZES

Specify flashcard and quiz behavior.

## Flashcards

Define:

- Generation from lecture material.
- Question and answer format.
- Editing.
- Deletion.
- Manual creation.
- Revision sessions.
- Progress tracking, if supported by approved plans.

## Quizzes

Define:

- Multiple-choice questions.
- Short-answer questions.
- Other approved question types.
- Answer checking.
- Explanations.
- Score display.
- Retry functionality.
- Editing or regenerating quizzes.

AI-generated educational content must be presented as AI-generated content.

Do not guarantee factual accuracy without verification.

Do not introduce unrelated gamification systems.

---

# 13. STEP 11 — DEFINE AI CHAT AND SEARCH REQUIREMENTS

Specify both lecture-specific and course-wide AI chat.

## Lecture-Specific Chat

The assistant should answer questions using the selected lecture's permitted material.

## Course-Wide Chat

The assistant should access relevant material across the selected course, including:

- Lectures.
- Transcripts where retained.
- PDFs.
- Notes.
- Other supported learning materials.

## Required Behavior

Specify:

- Question submission.
- Context selection.
- Source-grounded answers.
- Source references.
- Handling missing information.
- Handling contradictory source material.
- Conversation history.
- Conversation deletion.
- Language handling.
- Privacy and permissions.

The assistant should distinguish between information found in course materials and general AI knowledge.

It should not pretend that an answer came from a lecture or PDF when no supporting source exists.

Do not design embeddings, vector databases, chunking, or RAG implementation in this phase. Those belong to technical architecture and database planning.

---

# 14. STEP 12 — DEFINE OFFLINE AND SYNCHRONIZATION REQUIREMENTS

The product should work offline wherever practical.

Specify expected offline behavior separately for:

- Recording.
- Local saving.
- Accessing downloaded content.
- Editing available notes.
- Basic lecture assistance.
- Transcription where supported.
- AI processing.
- Uploading.
- Synchronization.

## Reconnection Behavior

When connectivity returns:

- Pending uploads should resume.
- Pending processing jobs should be submitted.
- Synchronization should resume.
- Users should be informed about failures.
- Duplicate uploads and duplicate processing should be avoided.

Specify what happens when the same content is edited on multiple devices.

Do not choose synchronization algorithms or database conflict-resolution technology.

Define the expected user-visible behavior only.

---

# 15. STEP 13 — DEFINE COLLABORATION AND SHARING

Specify:

- Sharing courses.
- Sharing lectures.
- Sharing selected learning materials.
- Inviting collaborators.
- Workspace membership.
- Permission levels.
- Revoking access.
- Private content.
- Shared content.
- Handling removed members.
- Sharing AI-generated outputs.

Users must remain in control of their private recordings and content.

A collaborative workspace must not automatically expose every personal item belonging to its members.

If a permission rule is not established in existing documentation, mark it as unresolved.

---

# 16. STEP 14 — DEFINE SUBSCRIPTION AND BUSINESS REQUIREMENTS

Use the approved business model.

Document the expected behavior of:

- Guest access.
- Free plan.
- Student Plus.
- Student Pro.
- Professional plan.
- Institutional plans.
- Recording-hour limits.
- Storage limits.
- AI processing limits.
- Additional AI credits.
- Subscription changes.
- Subscription cancellation.
- Usage monitoring.

Do not invent subscription prices.

Do not integrate payment providers.

Do not activate payment services.

Document that international payments and local payment methods will be introduced according to later business and implementation decisions.

Specify what happens when a user reaches a usage limit.

Users should receive clear information rather than unexpected data loss.

---

# 17. STEP 15 — DEFINE SECURITY, PRIVACY AND DATA CONTROL REQUIREMENTS

Follow the existing Security-Privacy documentation.

Specify user-visible and functional requirements for:

- Private-by-default content.
- Secure account access.
- App lock.
- Biometric protection where supported.
- Workspace permissions.
- Recording and transcript retention.
- Independent deletion of content types.
- Permanent account deletion.
- Data export.
- AI model training consent.
- User privacy settings.
- Sensitive information protection.
- Recording consent considerations.

The default must remain:

**User content is not used for AI model training unless the user explicitly opts in.**

Users must be able to control their content.

Do not invent legal compliance claims.

Identify international regulatory and recording-consent matters that require later legal review.

---

# 18. STEP 16 — DEFINE PLATFORM REQUIREMENTS

Specify functional expectations separately for Android and Web.

## Android

Consider:

- Native microphone access.
- Background recording restrictions.
- Notifications.
- Local storage.
- Offline functionality.
- Device permissions.
- Crash recovery.
- Device compatibility.
- Biometric protection where supported.

## Web

Consider:

- Browser microphone permissions.
- Browser recording limitations.
- IndexedDB/local storage.
- Offline availability.
- Browser compatibility.
- Upload resumption.
- Responsive layouts.
- Desktop and mobile browser behavior.

Do not promise feature parity where platform restrictions make it unrealistic.

iOS is a future platform and must not become an implementation requirement in this phase.

---

# 19. STEP 17 — PRIORITIZE REQUIREMENTS

Every functional requirement must have a priority.

Use:

- **P0 — Essential:** Required for the initial usable product.
- **P1 — Important:** Required for the intended complete initial product but can follow the core foundation.
- **P2 — Later:** Valuable enhancement that does not block the initial product.
- **Future:** Explicitly reserved for later expansion.

Prioritize according to the approved roadmap.

Do not classify every feature as P0.

Do not use priority to silently remove an already approved product capability.

For each requirement, record:

- Requirement ID.
- Name.
- Description.
- User or system behavior.
- Priority.
- Relevant product area.
- Dependencies.
- Acceptance criteria.
- Target platform.
- Relevant existing source document.

Use stable IDs, for example:

- `AUTH-001`
- `COURSE-001`
- `RECORD-001`
- `TRANS-001`
- `NOTES-001`
- `CHAT-001`
- `OFFLINE-001`
- `PRIVACY-001`

Ensure IDs are unique.

---

# 20. STEP 18 — DEFINE USER JOURNEYS AND WORKFLOWS

Document the most important complete user journeys.

At minimum:

1. Guest user exploring the application.
2. New user registration.
3. Creating a course.
4. Recording a lecture.
5. Recovering an interrupted recording.
6. Reviewing a completed recording.
7. Generating detailed and revision notes.
8. Uploading lecture PDFs.
9. Asking questions about one lecture.
10. Asking questions across a complete course.
11. Creating and revising flashcards.
12. Taking a quiz.
13. Working offline and reconnecting.
14. Switching between Student and Professional Mode.
15. Recording a professional meeting.
16. Generating meeting minutes and action items.
17. Sharing a course with another user.
18. Managing subscriptions and usage.
19. Deleting individual content.
20. Requesting account deletion and data export.

For each journey include:

- Starting condition.
- User actions.
- System responses.
- Successful outcome.
- Possible errors.
- Recovery or alternative behavior.

Keep workflows clear and sequential.

Do not create visual screen designs in this phase.

---

# 21. STEP 19 — CREATE ACCEPTANCE CRITERIA

Every P0 and P1 requirement must have measurable acceptance criteria.

Use clear testable statements.

Avoid vague statements such as:

- Works properly.
- Is user-friendly.
- Is fast.
- Is secure.
- Provides good AI results.

Instead, define observable expected behavior.

For example:

**Requirement:** A user can create a course.

**Acceptance criteria:**
1. An authenticated user can open course creation.
2. The application requests a course name.
3. The application requests the preferred course language.
4. The user can save the course.
5. The saved course appears in the course library.
6. The user can reopen and edit the course.

For recording requirements, include interruption and recovery scenarios.

For privacy requirements, include unauthorized access scenarios.

For synchronization requirements, include interrupted uploads and conflicting edits.

Where numeric targets are not already approved, do not invent them. Mark them for technical or product approval.

---

# 22. STEP 20 — DEFINE INITIAL RELEASE SCOPE

Separate the product into:

## Initial Release

Features needed to deliver a useful and reliable first version.

## Subsequent Releases

Features that can be introduced after the initial release.

## Long-Term Expansion

Features such as:
- iOS.
- Institutional expansion.
- Advanced visual lecture understanding.
- Additional language expansion.
- Third-party integrations.
- Advanced AI capabilities.

Use the existing roadmap and approved decisions.

Do not change the previously approved development sequence without documenting the reason.

The objective is to establish a clear release boundary, not to reduce the product vision.

---

# 23. STEP 21 — IDENTIFY UNRESOLVED REQUIREMENTS AND RISKS

Review all requirements for missing decisions.

Examples may include:

- Exact account recovery behavior.
- Guest-to-account migration.
- Workspace ownership rules.
- Recording consent workflows.
- Content deletion and recovery periods.
- Export formats.
- Usage-limit behavior.
- AI failure handling.
- Maximum supported file sizes.
- Accessibility targets.
- Browser support matrix.
- Device compatibility targets.
- Performance targets.

Only include issues that genuinely remain unresolved.

For every issue, record:

1. Issue ID.
2. Description.
3. Why it matters.
4. Affected features.
5. Whether it blocks future work.
6. Recommended decision or options.
7. Who should approve it.

Do not silently invent answers.

Separate product decisions from technical decisions.

---

# 24. REQUIRED DELIVERABLES

Create the following documents.

Use the existing project folder structure.

## A. Main Product Requirements Document

File:

`Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md`

This is the central requirements document.

It must include:
- Product vision.
- User types.
- Modes.
- Functional requirements.
- Non-functional requirements.
- Feature priorities.
- Initial release scope.
- Dependencies.
- Acceptance criteria.
- Unresolved requirements.

## B. Detailed Feature Specifications

File:

`Documentation/Product-Blueprint/FEATURE_SPECIFICATIONS.md`

Include detailed expected behavior for all major product features.

## C. User Journeys and Workflows

File:

`Documentation/Product-Blueprint/USER_JOURNEYS_AND_WORKFLOWS.md`

Include all required journeys and error/recovery paths.

## D. Requirements Traceability Matrix

File:

`Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md`

Connect each requirement to:

- Requirement ID.
- Product feature.
- Source documentation.
- Priority.
- Acceptance criteria.
- Relevant development phase.
- Dependencies.

## E. Acceptance Criteria

File:

`Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md`

Include testable acceptance criteria for P0 and P1 requirements.

## F. Initial Release Scope

File:

`Documentation/Product-Blueprint/INITIAL_RELEASE_SCOPE.md`

Define what belongs in the initial usable release and what is postponed.

## G. Open Decisions and Risks

File:

`Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md`

List unresolved requirements, conflicts, and decisions requiring approval.

## H. Phase 2 Completion Report

File:

`Reports/PHASE_02_COMPLETION_REPORT.md`

Report all completed work, validation results, and outstanding issues.

---

# 25. DOCUMENTATION QUALITY REQUIREMENTS

All documents must:

- Use clear professional English.
- Use consistent terminology.
- Have meaningful headings.
- Use unique requirement IDs.
- Avoid contradictory statements.
- Avoid unnecessary repetition.
- Link to related project documents where appropriate.
- Preserve existing approved decisions.
- Distinguish requirements from recommendations.
- Distinguish confirmed behavior from unresolved decisions.

Do not rewrite the entire existing documentation package.

Create the new documents and update existing documents only when necessary and clearly justified.

Preserve all existing files and user changes.

Update `DOCUMENTATION_INDEX.md` only if the new deliverables need to be added to its index. Preserve its existing content and organization.

---

# 26. VALIDATION REQUIREMENTS

Before reporting completion:

1. Verify all required deliverables exist.
2. Check every requirement has a unique ID.
3. Check P0 and P1 requirements have acceptance criteria.
4. Check that requirements have source-document references where applicable.
5. Check user journeys against feature specifications.
6. Check initial release scope against priorities.
7. Check for conflicting requirements.
8. Check that Student and Professional Modes share the approved account model.
9. Check that privacy requirements match approved decisions.
10. Check offline and recording requirements against the existing architecture direction.
11. Check that future features are not incorrectly classified as initial-release requirements.
12. Validate local Markdown links.
13. Verify existing documentation has not been unintentionally changed.
14. Verify no application source code or implementation was created.

If an acceptance criterion cannot be made measurable because a technical target has not yet been decided, mark it as requiring approval.

Do not fabricate test results.

---

# 27. STRICTLY PROHIBITED ACTIONS

During Phase 2, you must NOT:

1. Build Android application code.
2. Build Web application code.
3. Build backend code.
4. Implement database schemas or migrations.
5. Implement APIs.
6. Implement authentication.
7. Implement recording or transcription.
8. Implement AI functionality.
9. Create visual application screens.
10. Install application dependencies.
11. Create cloud resources.
12. Configure payment services.
13. Deploy anything.
14. Publish the repository.
15. Replace approved architecture decisions.
16. Rewrite unrelated existing documents.
17. Begin Phase 3 or any later phase.

Do not use this phase to make technical architecture decisions that belong to Phase 3.

Do not perform detailed database or API design that belongs to Phase 4.

Do not create detailed visual designs or design-system assets that belong to Phase 5.

This phase defines WHAT the product must do, not HOW it will be technically implemented.

---

# 28. FINAL COMPLETION REPORT

Create:

`Reports/PHASE_02_COMPLETION_REPORT.md`

Include:

## A. Executive Summary
Explain what was specified.

## B. Existing Documentation Reviewed
List the actual documents inspected.

## C. Requirements Created
Report:
- Total requirements.
- Requirements by priority.
- Requirements by product area.
- P0 and P1 acceptance criteria coverage.

## D. User Journeys
List the journeys documented.

## E. Initial Release Scope
Summarize what is included and postponed.

## F. Traceability
Explain how requirements connect to source documentation and future development.

## G. Files Created or Modified
List every file and explain its purpose.

## H. Validation Results
Report actual checks performed and results.

## I. Unresolved Decisions
List decisions that need user approval.

## J. Scope Confirmation
Explicitly confirm:
- No application code was created.
- No technical architecture was redesigned.
- No database or API implementation was created.
- No visual screen implementation was created.
- No later phase was started.
- Existing approved decisions were preserved.

## K. Phase Completion Assessment

Use one of:

- **COMPLETED:** All requirements and deliverables are complete and validated.
- **PARTIALLY COMPLETED:** Some deliverables or important requirements remain incomplete.
- **BLOCKED:** A critical issue prevents completion.

Do not report completion simply because documents were created.

The requirements must be internally consistent and sufficiently precise for subsequent design phases.

---

# 29. FINAL EXECUTION SEQUENCE

Follow this sequence exactly:

1. Inspect the current project.
2. Read AGENTS.md and the Phase 2 instructions.
3. Review the approved product documentation.
4. Identify confirmed decisions and unresolved requirements.
5. Establish the requirements structure.
6. Specify users, roles, modes, and permissions.
7. Specify Student Mode.
8. Specify Professional Mode.
9. Specify recording and transcription.
10. Specify learning materials and AI features.
11. Specify offline behavior and synchronization.
12. Specify collaboration, subscriptions, security, and privacy.
13. Define platform requirements.
14. Assign requirement IDs and priorities.
15. Document complete user journeys.
16. Write measurable acceptance criteria.
17. Define initial release scope.
18. Create the traceability matrix.
19. Record unresolved decisions and risks.
20. Validate all documents for consistency.
21. Create the completion report.
22. Stop and wait for user review.

Work carefully and systematically.

Do not rush through the requirements.

Do not invent missing product decisions.

Do not make technical decisions outside this phase.

**Your task ends when Phase 2 is complete and its report is ready for review.**

Do not begin Phase 3.

Wait for the user's explicit approval.  