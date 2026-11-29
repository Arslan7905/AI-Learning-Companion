# Phase 4 — User Accounts and Workspace Management

**Project:** AI Learning Companion  
**Project Root:** `D:\AI-Learning-Companion`  
**Roadmap Phase:** 4 of 29  
**Status:** Ready for implementation

---

## 1. Objective

Implement the first functional user-account and workspace-management system across the Web application, Android application, and backend.

By the end of this phase, users should be able to create accounts, sign in, maintain authenticated sessions, manage basic account details, and create and switch between their own workspaces.

This phase must build on the existing Phase 3 foundation. It must not replace or unnecessarily restructure the established architecture.

## 2. Mandatory pre-implementation review

Before writing code:

1. Read the project's `AGENTS.md` and follow all repository instructions.
2. Review the Phase 2 requirements, user journeys, acceptance criteria, traceability matrix, and unresolved decision register.
3. Review the Phase 3 completion report and inspect the existing Web, Android, and backend implementations.
4. Identify all requirements specifically belonging to Phase 4.
5. Identify any unresolved decisions that directly affect account or workspace functionality.

Use the existing project documentation as the source of truth.

**Important:** Do not silently invent product decisions or treat proposed decisions as approved decisions. If an unresolved decision is essential to implementation and cannot safely be deferred, document it and stop for clarification. Otherwise, implement the agreed requirements and record the deferred decision.

Do not repeat work already completed in Phase 3.

## 3. Scope of implementation

### A. User registration and authentication

Implement the account authentication foundation.

Expected functionality:

- User registration.
- User login.
- Secure password handling, if password-based authentication is the approved approach.
- Logout.
- Authenticated session management.
- Session persistence across normal app restarts.
- Session expiration and refresh handling.
- Protection of authenticated routes and API endpoints.
- Clear validation and error messages.
- Prevention of duplicate accounts where applicable.

Authentication must work through the backend. Do not implement fake authentication using frontend-only state or hardcoded users.

Use a secure, maintainable authentication design. Never store plaintext passwords, expose secrets, or place private credentials in source control.

If email verification, password recovery, or external authentication requires an unconfigured provider, implement only the functionality supported by the approved requirements and available infrastructure. Clearly document anything that requires later provider configuration. Do not pretend that an email or recovery message was sent when it was not.

### B. Account profile and settings

Implement basic account management:

- View account information.
- Edit supported profile fields.
- Change password where supported.
- View basic account settings.
- Sign out.
- Handle invalid or expired sessions appropriately.

Do not implement subscription management, billing, or advanced account administration in this phase.

### C. Workspace management

Implement the workspace foundation.

Expected functionality:

- Automatically establish the appropriate initial workspace when an account is created, according to the approved product requirements.
- Create additional workspaces if allowed by the requirements.
- Display available workspaces.
- Switch between workspaces.
- Display the currently active workspace.
- Edit basic workspace details, such as its name, where permitted.
- Handle workspace ownership and authorization.
- Prevent users from accessing workspaces they are not authorized to access.

Workspaces must be properly associated with their owners and authenticated users.

Design the data model so that future collaboration and role-based access can be added without major restructuring.

However, do not implement invitations, shared workspaces, team collaboration, or advanced permission management here. Those belong to later roadmap phases unless an explicit Phase 2 requirement says otherwise.

### D. Guest access

Review the Phase 2 documentation for the approved guest-access requirements.

Do not assume that guest access means anonymous users receive persistent accounts or cloud storage.

Implement only the approved guest functionality. If the relevant policy remains unresolved, keep the implementation compatible with future guest support and document the limitation rather than making an irreversible decision.

### E. Web application

Implement functional account and workspace screens in the existing Next.js application.

At minimum, provide the applicable screens and states for:

- Registration.
- Login.
- Account/profile.
- Workspace listing and selection.
- Workspace creation and basic editing.
- Logout.

Requirements:

- Maintain the established visual direction from Phase 3.
- Use a modern, clean, friendly, professional interface.
- Make the screens responsive.
- Include loading, empty, validation, success, and error states where appropriate.
- Protect authenticated pages.
- Handle session expiration gracefully.
- Avoid placeholder buttons or controls that appear functional but do nothing.

Do not redesign the entire application or build future course and lecture screens in this phase.

### F. Android application

Implement the equivalent account and workspace functionality in the existing native Kotlin and Jetpack Compose application.

Include:

- Registration and login screens.
- Authenticated application state.
- Session persistence.
- Account/profile screen.
- Workspace listing and switching.
- Workspace creation and editing where permitted.
- Logout.
- Loading, validation, and error states.

Follow Android security practices. Do not store passwords or sensitive authentication data in ordinary unprotected preferences.

Use the existing Android architecture and project conventions. Do not introduce unnecessary frameworks or rewrite the application.

### G. Backend and API

Extend the existing FastAPI modular monolith.

Implement the backend services, endpoints, schemas, database models, migrations, and authorization logic needed for this phase.

Keep responsibilities separated:

- Authentication.
- User account management.
- Workspace management.
- Authorization.
- Database access.

Requirements:

- Version API endpoints consistently under `/v1`.
- Validate incoming data.
- Return consistent error responses.
- Authenticate protected requests.
- Enforce ownership and authorization on the backend, not only in the UI.
- Prevent insecure direct-object access between users.
- Avoid exposing password hashes, tokens, or other sensitive information in API responses or logs.
- Keep configuration environment-based.

Use the existing SQLAlchemy and Alembic foundation. Create proper database migrations for new tables and changes.

Do not use hardcoded database records as a substitute for real persistence.

If database credentials or a running database are needed, explain exactly what configuration is required without asking the user to paste secrets into chat. Do not claim database integration or migrations have been verified unless they have actually been tested against a database.

## 4. Database and data-model requirements

Inspect the existing database foundation before designing new models.

Implement the minimum required data structures for:

- Users.
- Authentication/session records, if required by the chosen secure design.
- Workspaces.
- Workspace ownership and relationships.

Use appropriate:

- Primary keys.
- Foreign keys.
- Unique constraints.
- Indexes.
- Created and updated timestamps.
- Referential integrity.
- Deletion behavior.

Make sure every workspace operation is scoped to the authenticated user's permissions.

Do not prematurely create the full database schema for courses, lectures, recordings, notes, flashcards, quizzes, or subscriptions. Those belong to later phases.

## 5. Security requirements

Security is a core requirement, not an optional enhancement.

At minimum:

- Secure password hashing using an appropriate modern password-hashing algorithm if passwords are used.
- Secure session and token handling.
- No plaintext passwords or secrets in storage.
- No secrets committed to Git.
- Backend authorization for every protected resource.
- Workspace isolation between users.
- Input validation and safe error handling.
- Appropriate CORS and authentication configuration.
- No sensitive information in logs.
- Safe handling of logout and expired sessions.

Review the existing security and privacy documentation before implementation.

Do not claim that a system is production-secure merely because basic authentication tests pass. Document remaining security work for Phase 19.

## 6. Testing and verification

Create meaningful automated tests.

### Backend

Test:

- Successful registration.
- Invalid registration data.
- Duplicate account handling.
- Successful login.
- Incorrect credentials.
- Logout/session invalidation where applicable.
- Access to protected endpoints.
- Profile retrieval and updates.
- Workspace creation and listing.
- Workspace switching.
- Workspace ownership enforcement.
- Attempts to access another user's workspace.
- Invalid or expired authentication.
- Database constraints and migrations.

### Web

Test:

- Registration and login flows.
- Validation and error handling.
- Session persistence.
- Protected routes.
- Profile management.
- Workspace selection and creation.
- Logout.
- Responsive behavior where practical.

### Android

Test:

- Authentication-related logic.
- Session handling.
- Workspace state and switching.
- Error and loading states.
- Build, lint, and available unit tests.

Use integration tests where practical. Clearly distinguish tests that ran successfully from tests that could not run because infrastructure was unavailable.

## 7. Scope restrictions

Do not implement the following in Phase 4:

- Course creation or course management.
- Lecture creation or lecture management.
- Audio recording.
- Transcription.
- PDF processing.
- AI notes.
- Flashcards or quizzes.
- AI chat.
- Professional meeting features.
- Workspace invitations or full collaboration.
- Subscription plans or payments.
- Institutional administration.
- Third-party integrations.

These features belong to later phases.

Do not add unnecessary dependencies, services, or infrastructure without justification.

Do not replace PostgreSQL with an unrelated database just to avoid configuring the existing database foundation.

## 8. Documentation and deliverables

Update the relevant project documentation and create a Phase 4 completion report.

The report must include:

1. Summary of implemented functionality.
2. Files and components created or modified.
3. Database models and migrations.
4. API endpoints.
5. Web functionality.
6. Android functionality.
7. Authentication and security approach.
8. Tests performed and their actual results.
9. Build and lint results.
10. Database verification status.
11. Known limitations and unresolved decisions.
12. Any configuration required from the user.
13. Confirmation that the implementation follows the Phase 4 scope.

Update the documentation index if necessary.

Preserve existing documentation and avoid overwriting original planning decisions.

## 9. Completion criteria

Phase 4 can be marked complete only when:

- Users can register and authenticate using the implemented system.
- Authenticated sessions work correctly.
- Account details can be accessed and managed as specified.
- Users can access and manage their authorized workspaces.
- Workspace ownership and isolation are enforced by the backend.
- Web functionality works.
- Android functionality builds and works to the extent verifiable in the available environment.
- Database migrations and persistence are verified, or any infrastructure limitation is explicitly reported.
- Automated tests pass, with failures and skipped tests documented.
- Documentation and the completion report are prepared.

Do not mark the phase complete just because the application compiles.

## 10. Mandatory stopping point

When implementation and verification are finished:

1. Review the work against this entire instruction file.
2. Run the available relevant tests and builds.
3. Fix issues introduced by this phase.
4. Prepare the completion report.
5. List anything incomplete or unverified.
6. Stop and wait for the user's review and approval.

**Do not begin Phase 5. Do not independently proceed to additional roadmap phases.**

The user and assistant will review Phase 4 before any further phase is authorized.