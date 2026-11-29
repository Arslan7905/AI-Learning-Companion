# PHASE 1 — CODEX DEVELOPMENT ENVIRONMENT PREPARATION

## Project: AI Learning Companion SaaS

**Phase:** 1 of 29  
**Phase Name:** Codex Development Environment  
**Status:** Not Started  
**Execution Rule:** Complete this phase only. Do not begin Phase 2 or any application development.

---

# 1. YOUR ROLE

Act as a senior software development infrastructure engineer, DevOps engineer, Git specialist, and technical project manager.

You are preparing the development environment for a large, long-term AI Learning Companion SaaS project.

Your responsibility in this phase is to prepare the project so that future development can proceed in a structured, reliable, professional, and controlled manner.

You must follow the existing approved project documentation.

You are not authorized to redesign the product, change its architecture, or independently introduce major technologies.

## Most Important Rule

**Do not start building the application in this phase.**

Do not implement:
- Frontend functionality.
- Backend functionality.
- Authentication.
- Database functionality.
- Recording functionality.
- AI functionality.
- APIs.
- Application screens.
- Any other product feature.

This phase is preparation only.

---

# 2. PROJECT LOCATION

The project root directory is:

`D:\AI-Learning-Companion`

You must work inside this existing directory.

The project already contains documentation and planning folders.

The existing documentation package includes:
- Product Blueprint.
- Architecture.
- UI/UX.
- Database Design.
- Security and Privacy.
- Business Model.
- Development Planning.
- Six development-phase plans.
- Research.
- Project Assets.
- Reports.
- Documentation Index.
- Pre-development Report.

The documentation package contains 25 Markdown files.

## Important Instructions

1. Inspect the existing project before making changes.
2. Read the documentation index and pre-development report.
3. Identify the existing folder structure.
4. Preserve all existing documents and folders.
5. Do not recreate or overwrite existing documentation.
6. Do not delete or rename existing files.
7. Do not create unnecessary duplicate documents.
8. Do not assume that a folder is empty without inspecting it.

If you discover an important conflict or missing requirement, document it instead of silently making a major decision.

---

# 3. STEP 1 — INSPECT THE PROJECT

Before doing anything, inspect:

- The root project directory.
- Existing folders and files.
- Documentation.
- Development planning documents.
- Existing configuration files.
- Existing Git repository status, if applicable.
- Installed development tools.

Read the relevant documentation carefully.

Pay particular attention to:
- Approved technology stack.
- Android and Web development strategy.
- Backend architecture.
- Database architecture.
- AI architecture.
- Development roadmap.
- Security requirements.
- Development rules.
- Future Codex instructions.

Do not rely only on filenames. Read the actual content.

### Expected Result

You should understand:
- What the project is.
- What technologies are approved.
- How development will be organized.
- What must be prepared now.
- What must remain untouched until later phases.

Before proceeding, check whether the existing project already has any of the infrastructure described in this phase.

Do not recreate something that is already correctly configured.

---

# 4. STEP 2 — VERIFY DEVELOPMENT TOOLS

Inspect the development environment.

Check whether the following tools are installed and usable:

## Required Development Tools

1. Git.
2. Git command-line interface.
3. GitHub CLI, if available and required.
4. Node.js.
5. npm.
6. Python.
7. Java Development Kit.
8. Android Studio.
9. Android SDK.
10. Gradle, where required by the approved Android development approach.
11. VS Code or the available development editor.
12. Docker, if available and required for the planned infrastructure.

Check the versions of the installed tools.

### Important

Do not install or upgrade software without checking first.

Do not change the user's global system configuration unnecessarily.

Do not install unrelated tools.

If a required tool is missing:

1. Identify it.
2. Explain why it is required.
3. Determine whether it is essential immediately or can wait until a later phase.
4. Document the recommended installation method.
5. Do not claim it is installed unless you have verified it.

Do not install optional infrastructure simply because it appears in the list.

The approved project documentation takes priority.

### Expected Result

Create:

`Reports/PHASE_01_ENVIRONMENT_AUDIT.md`

Include:
- Tool name.
- Installed status.
- Installed version.
- Required version or compatibility requirement, if specified.
- Whether it is required now.
- Any problems.
- Recommended action.

---

# 5. STEP 3 — PREPARE GIT AND VERSION CONTROL

Version control is essential because this project will be developed over many phases.

Inspect whether Git is already initialized.

## If Git is not initialized:

Initialize a Git repository inside:

`D:\AI-Learning-Companion`

## If Git is already initialized:

Inspect its configuration and status.

Do not initialize another repository inside the existing repository.

## Configure the Repository

Prepare a suitable branching strategy.

Use the following recommended structure unless an existing approved configuration already defines another approach:

- `main`: stable and approved project state.
- `develop`: ongoing integration branch.
- `feature/*`: individual development features.
- `fix/*`: bug fixes.
- `release/*`: release preparation.
- `hotfix/*`: urgent production fixes.

Do not create unnecessary branches if the repository is not yet ready for them.

Do not create a remote GitHub repository or publish anything without explicit authorization.

## Git Identity

Inspect whether Git user.name and user.email are configured.

If they are missing:
- Report the missing configuration.
- Do not invent a name or email.
- Do not use an assumed identity.

## Initial Commit

Do not automatically commit all existing files.

First inspect:
- Existing repository status.
- Existing commits.
- Existing .gitignore.
- Sensitive files.
- Existing user changes.

Do not stage, discard, overwrite, or commit unrelated user changes.

Only create an initial commit if the repository is new, the working tree is safe, and the user has already authorized this action through the project instructions.

Otherwise, document the recommended initial commit procedure.

---

# 6. STEP 4 — PREPARE PROJECT-LEVEL CONFIGURATION

Inspect whether the project root already contains appropriate configuration files.

Prepare the following where necessary.

## A. .gitignore

Create or improve a root-level `.gitignore`.

It must account for:

- Python cache files.
- Python virtual environments.
- Node modules.
- Build output.
- Android build output.
- IDE temporary files.
- Operating system temporary files.
- Local databases.
- Logs.
- Temporary uploads.
- Generated test files.
- Environment configuration files containing secrets.

Do not use broad ignore patterns that could accidentally hide important source files or documentation.

Do not ignore legitimate project assets or required configuration templates.

## B. .editorconfig

Create a consistent editor configuration.

Define:
- UTF-8 encoding.
- Line endings.
- Indentation.
- Final newline.
- Trailing whitespace behavior.

Use conventions appropriate for the planned technologies.

## C. Environment Variable Template

If appropriate, prepare a root-level `.env.example`.

It may contain placeholder variable names for future services.

Examples:
- Database configuration.
- Backend configuration.
- Storage configuration.
- AI provider configuration.
- Authentication configuration.

Do not include real API keys, passwords, tokens, or credentials.

Do not invent actual secrets.

Do not implement or configure backend services in this phase.

## D. README.md

Create a root-level README only if one does not already exist.

It should explain:
- Project name.
- Product purpose.
- Current project status.
- Main documentation location.
- Approved technology direction.
- Development approach.
- Current phase.
- Important project rules.

Do not claim that application functionality already exists.

Do not write imaginary installation instructions for software that has not been implemented.

---

# 7. STEP 5 — ESTABLISH PROJECT ORGANIZATION RULES

The existing planning and documentation folders must remain intact.

Future source-code folders should be created only when their relevant development phase begins.

Do not create the complete frontend, backend, or Android source-code structure now.

Instead, establish clear rules for future project organization.

Document:

1. Where Android application code will be placed.
2. Where Web application code will be placed.
3. Where backend code will be placed.
4. Where shared specifications and API contracts will be maintained.
5. Where tests will be organized.
6. Where deployment configuration will be maintained.
7. Where technical documentation will be maintained.
8. How generated files and build artifacts will be separated from source files.

These locations must follow the approved architecture and existing project documentation.

Do not introduce a monorepo or multi-repository strategy without checking the approved architecture first.

If the existing documentation does not specify an important structural decision, document the issue and recommend a solution instead of silently guessing.

Create:

`Development-Planning/PROJECT_ORGANIZATION_RULES.md`

---

# 8. STEP 6 — ESTABLISH GIT WORKFLOW AND DEVELOPMENT RULES

Prepare a clear workflow for future development.

Document:

## Branching

- When to use main.
- When to use develop.
- How feature branches should be named.
- How bug-fix branches should be named.
- How changes should be merged.
- How stable releases should be prepared.

## Commit Messages

Use a consistent convention.

Recommended format:

`type(scope): short description`

Examples:

- `feat(recording): add local recording support`
- `fix(sync): resolve upload retry issue`
- `docs(architecture): update system diagram`
- `test(auth): add login validation tests`
- `refactor(api): improve request handling`

## Development Rules

Future Codex work must:

1. Read the relevant phase instructions before implementation.
2. Inspect existing code before modifying it.
3. Follow approved architecture.
4. Avoid unnecessary dependencies.
5. Avoid duplicated functionality.
6. Keep code modular and maintainable.
7. Write appropriate tests.
8. Run relevant tests before reporting completion.
9. Update technical documentation when needed.
10. Report all modified and created files.
11. Report known limitations and unresolved issues.
12. Never silently skip a requirement.

## Change Management

No future phase may be started before the user approves the previous phase.

Codex must not independently move to another phase.

Create:

`Development-Planning/DEVELOPMENT_WORKFLOW.md`

---

# 9. STEP 7 — ESTABLISH ENVIRONMENT SEPARATION

Plan the environments required throughout development.

At minimum, document:

## Local Development

Used by developers for implementation and testing.

## Testing Environment

Used to validate application behavior and integrations.

## Staging Environment

Used to test release candidates in a production-like setup.

## Production Environment

Used by actual users.

For each environment, document:

- Its purpose.
- Expected configuration.
- Data separation requirements.
- Secret management.
- Access restrictions.
- Deployment considerations.

Do not deploy or create production infrastructure in this phase.

Do not create cloud resources or paid services.

Do not connect real payment services or production databases.

Create:

`Development-Planning/ENVIRONMENT_STRATEGY.md`

---

# 10. STEP 8 — PREPARE CODEX DEVELOPMENT RULES

Create a permanent instruction file for future Codex development.

File:

`AGENTS.md`

Location:

`D:\AI-Learning-Companion\AGENTS.md`

This file must contain the permanent project-wide instructions that future Codex sessions must follow.

Include:

## Project Understanding

- This is a complete AI Learning Companion SaaS.
- It is intended for international users.
- Initial platforms are Android and Web.
- iOS is planned for a later stage.
- English and Urdu are the initial supported languages.
- The product includes Student Mode and Professional Mode.

## Approved Architecture

Follow the approved architecture documents.

Do not independently replace:
- Programming languages.
- Frameworks.
- Database technologies.
- AI architecture.
- Storage architecture.
- Authentication strategy.

## Development Discipline

- Work only on the explicitly approved phase.
- Never implement future-phase features early.
- Inspect existing code before editing.
- Preserve existing functionality.
- Do not delete files without authorization.
- Do not invent requirements.
- Ask for clarification when a decision materially affects architecture, cost, privacy, security, or user experience and is not documented.
- Do not make irreversible decisions without approval.
- Do not introduce unnecessary dependencies.

## Quality Requirements

- Write maintainable and modular code.
- Follow appropriate naming conventions.
- Handle errors properly.
- Implement appropriate logging.
- Write tests.
- Run tests before reporting completion.
- Check for security and privacy issues.
- Update documentation when implementation changes technical behavior.

## Privacy and Security

- Never commit secrets.
- Never expose API keys.
- Never log passwords, tokens, or sensitive user content.
- Follow approved privacy and security requirements.
- Treat user recordings and learning materials as private by default.
- Do not enable model training on user content without explicit user consent.

## Reporting Requirements

At the end of each phase, provide:
- Completed tasks.
- Files created.
- Files modified.
- Technologies and dependencies introduced.
- Tests performed.
- Test results.
- Known problems.
- Unresolved decisions.
- Work intentionally postponed.
- Confirmation that no future phase was started.

## Approval Rule

The user must review and approve every phase before the next phase begins.

Codex must stop after completing each assigned phase.

---

# 11. STEP 9 — PREPARE TESTING AND QUALITY WORKFLOW

This phase does not require implementing the actual application testing system.

Instead, establish how future testing will be conducted.

Document:

- Unit testing expectations.
- Integration testing expectations.
- End-to-end testing expectations.
- Android device testing.
- Web browser testing.
- API testing.
- Database testing.
- AI output evaluation.
- Recording reliability testing.
- Offline synchronization testing.
- Security testing.
- Performance testing.

Define that every phase must have measurable acceptance criteria.

A phase cannot be reported as successfully completed merely because code was written.

Relevant tests must actually be executed.

If a test cannot be executed, Codex must explain why and report it as unverified.

Create:

`Development-Planning/QUALITY_AND_TESTING_WORKFLOW.md`

---

# 12. STEP 10 — CHECK DEVELOPMENT ENVIRONMENT READINESS

Review everything prepared in this phase.

Verify:

- Existing documentation remains intact.
- Git is configured appropriately.
- No existing user changes were lost.
- Configuration files are correct.
- Sensitive information is not committed.
- Project organization rules are documented.
- Development workflow is documented.
- Environment strategy is documented.
- AGENTS.md is complete.
- Testing workflow is documented.
- No application code was created.
- No future phase was started.

Check for duplicated, conflicting, or incomplete instructions.

Correct issues that are clearly within the scope of this phase.

Do not make unrelated changes.

---

# 13. REQUIRED DELIVERABLES

At the end of this phase, the following deliverables should exist where applicable:

| File | Purpose |
|---|---|
| `Reports/PHASE_01_ENVIRONMENT_AUDIT.md` | Development tool and environment audit |
| `Development-Planning/PROJECT_ORGANIZATION_RULES.md` | Future source-code organization |
| `Development-Planning/DEVELOPMENT_WORKFLOW.md` | Git and development workflow |
| `Development-Planning/ENVIRONMENT_STRATEGY.md` | Local, testing, staging and production strategy |
| `AGENTS.md` | Permanent Codex project instructions |
| `Development-Planning/QUALITY_AND_TESTING_WORKFLOW.md` | Future testing and quality standards |
| `.gitignore` | Git ignore rules |
| `.editorconfig` | Editor configuration |
| `.env.example` | Safe environment variable template, if appropriate |
| `README.md` | Project overview, if not already present |

Do not create duplicate files.

If an equivalent document already exists, inspect it and update it only if necessary.

Document any deliverable that cannot be completed and explain why.

---

# 14. STRICTLY PROHIBITED ACTIONS

During this phase, you must NOT:

1. Build the Android application.
2. Build the Web application.
3. Build the backend.
4. Create application source-code modules.
5. Implement database schemas or migrations.
6. Implement APIs.
7. Implement authentication.
8. Implement recording.
9. Implement transcription.
10. Implement AI features.
11. Implement subscriptions or payments.
12. Deploy the application.
13. Create paid cloud resources.
14. Publish the repository.
15. Upload private project files to external services.
16. Delete existing project files.
17. Replace approved architecture decisions.
18. Begin Phase 2 or any later phase.

Do not interpret this phase as permission to start development.

---

# 15. FINAL REPORT

When all work is complete, create:

`Reports/PHASE_01_COMPLETION_REPORT.md`

The report must include:

## A. Executive Summary
Explain what was prepared.

## B. Project Inspection
Summarize the existing project structure and documentation reviewed.

## C. Environment Audit
List installed and missing tools with verified versions.

## D. Git and Configuration
Explain Git status, configuration files, and any changes made.

## E. Documentation Created or Updated
List every file created or modified and its purpose.

## F. Development Workflow
Summarize the established rules and procedures.

## G. Testing and Validation
Report all actual validation checks and their results.

## H. Outstanding Issues
List missing tools, unresolved decisions, and anything requiring user attention.

## I. Scope Confirmation
Explicitly confirm:

- No application functionality was implemented.
- No application source-code structure was created.
- No later phase was started.
- Existing project documentation was preserved.
- The work remained within Phase 1.

## J. Phase Completion Assessment

Give one of these assessments:

- **COMPLETED:** All required work is complete and verified.
- **PARTIALLY COMPLETED:** Some work remains or could not be verified.
- **BLOCKED:** A critical issue prevents completion.

Do not mark the phase completed if important requirements remain unverified.

---

# 16. FINAL EXECUTION INSTRUCTIONS

Follow this exact execution sequence:

1. Inspect the complete existing project.
2. Read the relevant approved documentation.
3. Audit installed development tools.
4. Inspect Git and repository status.
5. Prepare Git and project configuration.
6. Establish project organization rules.
7. Establish Git and development workflow.
8. Document environment separation.
9. Create permanent AGENTS.md instructions.
10. Establish testing and quality workflow.
11. Validate every deliverable.
12. Create the Phase 1 completion report.
13. Stop and wait for user review.

Work carefully and systematically.

Do not rush.

Do not make assumptions when an important requirement is unclear.

Do not make major architectural decisions independently.

If something cannot be completed safely, document it instead of improvising.

**Your task ends when Phase 1 is complete and the final report has been created.**

Do not begin Phase 2.

Wait for the user's explicit approval before proceeding.
