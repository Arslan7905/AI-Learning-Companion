# Phase 5 — Course and Lecture Management

**Project:** AI Learning Companion  
**Project Root:** `D:\AI-Learning-Companion`  
**Roadmap Phase:** 5 of 29  
**Status:** Ready for implementation

---

## 1. Objective

Implement a complete course and lecture management system across the Web application, Android application, backend, and database.

Users must be able to organize their learning through this hierarchy:

**User → Workspace → Courses → Lectures**

Each course belongs to a workspace, and each lecture belongs to a course.

By the end of this phase, users should be able to create and manage courses, organize lectures within courses, and access their course structure on both Web and Android.

This phase establishes the organizational foundation for future recording, transcription, PDF processing, AI notes, flashcards, quizzes, and course chat.

## 2. Mandatory pre-implementation review

Before writing code:

1. Read `AGENTS.md` and follow all repository instructions.
2. Review the Phase 2 requirements, user journeys, acceptance criteria, traceability matrix, release scope, and unresolved decision register.
3. Review the Phase 3 and Phase 4 completion reports.
4. Inspect the existing account, authentication, workspace, database, migration, API, Web, and Android implementations.
5. Identify the requirements specifically assigned to Phase 5.
6. Identify unresolved decisions that directly affect course and lecture management.

Use existing documentation as the source of truth.

Do not silently invent product decisions. If an essential unresolved decision prevents safe implementation, document it and stop for clarification. If it can be deferred, implement the agreed functionality and document the deferral.

Preserve existing functionality. Do not rewrite the authentication or workspace systems.

## 3. Course management

Implement complete course management within each user's authorized workspace.

### A. Create courses

Users must be able to create courses with the appropriate information defined in the Phase 2 requirements.

The course creation experience should support:

- Course name.
- Optional description.
- Course language.
- Appropriate course metadata.
- Creation within the currently selected workspace.

Course language is particularly important.

Users must be able to select the language of a course when creating it. Initially support English and Urdu, while keeping the architecture extensible for additional languages.

Keep these concepts separate:

- Application interface language.
- Course language.
- Lecture content language.
- AI output language.

Do not assume that these are always identical.

### B. View and organize courses

Implement:

- Course listing.
- Course details.
- Course search where specified.
- Course organization and sorting where specified.
- Course editing.
- Course deletion with appropriate confirmation.
- Empty states when a workspace has no courses.

Course listings should display useful information, such as course name, description, language, and lecture count where available.

Do not invent progress percentages or activity metrics when the underlying functionality does not exist.

### C. Course deletion

Deletion must be handled carefully.

- Confirm destructive actions.
- Prevent accidental deletion.
- Enforce workspace ownership.
- Apply appropriate database relationships and deletion rules.
- Do not leave orphaned lecture records.

Review Phase 2 retention and deletion requirements before deciding whether deletion is permanent or requires another behavior.

Do not delete unrelated user or workspace data.

## 4. Lecture management

Implement lecture management inside each course.

### A. Create lectures

Users should be able to create lectures within a selected course.

Support the relevant fields from Phase 2 requirements, including:

- Lecture title.
- Optional description.
- Lecture date, where applicable.
- Lecture ordering or position.
- Relevant metadata.

Allow users to create lectures manually.

Do not require an audio recording or PDF to create a lecture. Those capabilities belong to later phases.

### B. View lectures

Users should be able to:

- View all lectures belonging to a course.
- Open a lecture's detail page.
- See lecture information.
- Navigate back to its parent course.
- Understand the lecture's position within the course.

### C. Edit and delete lectures

Implement:

- Rename lecture.
- Edit supported lecture information.
- Reorder lectures if required by the approved requirements.
- Delete lectures with confirmation.

Ensure that lecture operations cannot affect another course or another user's workspace.

### D. Lecture structure for future functionality

Prepare the lecture model to support future associations with:

- Audio recordings.
- Transcripts.
- Lecture PDFs and other learning materials.
- AI-generated notes.
- Revision notes.
- Flashcards.
- Quizzes.
- Lecture-specific AI chat.

However, do not implement these features now.

Do not create fake recordings, notes, PDFs, or AI-generated content.

The purpose is to establish a clean, extensible lecture entity that later phases can build upon.

## 5. Web application

Implement the actual course and lecture interface in the existing Next.js application.

The experience should include:

### A. Workspace dashboard

- Display the active workspace.
- Display its courses.
- Provide a clear course creation action.
- Show a useful empty state when no courses exist.

### B. Course creation and editing

- Course creation form.
- Course editing form.
- Language selector.
- Validation and useful error messages.
- Confirmation before destructive actions.

### C. Course detail page

Display:

- Course name and description.
- Course language.
- Lecture count.
- List of lectures.
- Create lecture action.
- Lecture navigation.

### D. Lecture detail page

Display:

- Lecture title.
- Description and available metadata.
- Parent course navigation.
- Available lecture management actions.

### E. Interface quality

Maintain the established product design direction:

- Modern and professional.
- Friendly and approachable.
- Clean visual hierarchy.
- Responsive layouts.
- Consistent navigation.
- Proper loading, empty, success, and error states.
- English and Urdu support with appropriate RTL layout.

Do not redesign the entire application.

Do not create non-functional buttons or decorative features that imply functionality that has not been implemented.

## 6. Android application

Implement equivalent course and lecture functionality in the existing native Kotlin and Jetpack Compose application.

Include:

- Workspace course listing.
- Course creation.
- Course editing.
- Course details.
- Course language selection.
- Lecture listing.
- Lecture creation.
- Lecture details.
- Lecture editing.
- Lecture deletion.
- Course and lecture navigation.

Requirements:

- Reuse the existing authentication and protected API architecture.
- Respect the currently selected workspace.
- Preserve the established Android architecture.
- Support English and Urdu resources.
- Provide appropriate loading, validation, empty, and error states.
- Do not store application data only in temporary UI state.

Do not introduce unnecessary frameworks or replace the existing application architecture.

## 7. Backend and API

Extend the existing FastAPI modular monolith.

Implement the appropriate:

- Course domain module.
- Lecture domain module.
- Database models.
- Pydantic schemas.
- Services.
- API routers.
- Authorization rules.
- Database migrations.
- Tests.

Use the existing SQLAlchemy and Alembic infrastructure.

All endpoints must be versioned under `/v1`.

Implement appropriate endpoints for:

### Courses

- Create course.
- List courses within an authorized workspace.
- Retrieve course details.
- Update course.
- Delete course.

### Lectures

- Create lecture within a course.
- List lectures within a course.
- Retrieve lecture details.
- Update lecture.
- Delete lecture.
- Reorder lectures if required.

Use consistent response and error formats.

Validate all incoming data.

Do not trust workspace IDs or course IDs supplied by the client without verifying authorization.

## 8. Database design

Inspect the existing Phase 4 database schema before introducing new tables.

Create appropriate structures for:

### Courses

At minimum, consider:

- Course ID.
- Workspace ID.
- Course name.
- Description.
- Course language.
- Creation timestamp.
- Updated timestamp.
- Other approved metadata.

### Lectures

At minimum, consider:

- Lecture ID.
- Course ID.
- Lecture title.
- Description.
- Lecture date, where applicable.
- Position/order.
- Creation timestamp.
- Updated timestamp.
- Other approved metadata.

Use appropriate:

- Primary keys.
- Foreign keys.
- Unique constraints where needed.
- Indexes.
- Referential integrity.
- Deletion behavior.

Courses must belong to workspaces, and lectures must belong to courses.

Use database constraints where appropriate to prevent inconsistent relationships.

Make sure workspace ownership is enforced through the existing authenticated user and workspace model.

Create a new Alembic migration. Never modify an already-applied migration simply to accommodate new functionality.

Verify both migration upgrade and downgrade behavior using the isolated development PostgreSQL setup.

Do not use hardcoded or in-memory data as a replacement for persistence.

## 9. Authorization and security

The Phase 4 authentication and workspace authorization system must remain intact.

Every course and lecture operation must be authorized.

At minimum, verify:

- Users can only access their own authorized workspaces.
- Users cannot list another user's courses.
- Users cannot retrieve another user's course by guessing its ID.
- Users cannot create lectures inside another user's course.
- Users cannot edit or delete another user's lectures.
- Changing client-supplied workspace, course, or lecture IDs cannot bypass authorization.

Apply authorization in the backend, not just in the Web or Android interface.

Use consistent not-found behavior for unauthorized private resources where appropriate.

Do not expose sensitive account or authentication information through course and lecture endpoints.

## 10. Testing and verification

Create meaningful automated tests.

### Backend tests

Test:

- Course creation.
- Course listing.
- Course retrieval.
- Course updates.
- Course deletion.
- Lecture creation.
- Lecture listing.
- Lecture retrieval.
- Lecture updates.
- Lecture deletion.
- Lecture ordering where implemented.
- Invalid input.
- Missing resources.
- Workspace ownership.
- Cross-user access attempts.
- Cross-course lecture access attempts.
- Database constraints.
- Migration upgrade and downgrade.

### Web tests

Test:

- Course creation and editing.
- Course listing.
- Course navigation.
- Lecture creation.
- Lecture listing.
- Lecture editing and deletion.
- Language selection.
- Empty and error states.
- Protected routes.
- Workspace switching behavior.
- Responsive layouts where practical.

### Android tests

Test:

- Course and lecture state management.
- API integration logic.
- Course creation and editing.
- Lecture creation and editing.
- Navigation.
- Error handling.
- Workspace association.

Run:

- Unit tests.
- Lint.
- Debug APK assembly.
- Available integration tests.

Clearly distinguish tests that passed from those that could not run.

## 11. Scope restrictions

Do not implement the following in Phase 5:

- Audio recording.
- Background recording services.
- Offline recording and synchronization.
- Speech-to-text transcription.
- PDF upload and processing.
- AI notes generation.
- Revision notes.
- Flashcards.
- Quizzes.
- AI chat.
- Course-wide RAG.
- Professional meeting functionality.
- Collaboration and workspace invitations.
- Subscription and payment systems.

These belong to later roadmap phases.

Do not add unnecessary infrastructure or dependencies.

Do not change the approved Phase 4 Keycloak development setup unless a genuine technical issue requires it and the user approves the change.

## 12. Documentation and deliverables

Update relevant documentation and create:

`Reports/PHASE_05_COMPLETION_REPORT.md`

The report must include:

1. Summary of implemented functionality.
2. Requirements covered.
3. Files created or modified.
4. Course and lecture data models.
5. Database migration details.
6. API endpoints.
7. Web functionality.
8. Android functionality.
9. Authorization and security implementation.
10. Automated test results.
11. Build and lint results.
12. Database verification.
13. Known limitations.
14. Deferred decisions.
15. Confirmation that no later-phase functionality was implemented.

Update the documentation index.

Preserve existing Phase 2, Phase 3, and Phase 4 documentation and decisions.

## 13. Completion criteria

Phase 5 can be marked complete only when:

- Users can create and manage courses.
- Courses belong to the correct workspaces.
- Course language is stored and displayed correctly.
- Users can create and manage lectures inside courses.
- Lectures belong to the correct courses.
- Course and lecture operations persist in PostgreSQL.
- Backend authorization prevents cross-user access.
- Web functionality works.
- Android functionality builds and works to the extent verifiable in the available environment.
- Database migrations are verified.
- Automated tests pass, with skipped tests and failures documented.
- Documentation and the completion report are prepared.

Do not mark the phase complete merely because the application compiles.

## 14. Mandatory stopping point

After implementation:

1. Review the complete implementation against this instruction file.
2. Run the relevant tests and builds.
3. Fix issues introduced by this phase.
4. Verify database migrations.
5. Prepare the completion report.
6. List all incomplete or unverified items.
7. Stop and wait for the user's review and approval.

**Do not begin Phase 6. Do not independently proceed to another roadmap phase.**

The user and assistant will review Phase 5 before further work is authorized.