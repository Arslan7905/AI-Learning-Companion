# PRE-DEVELOPMENT MASTER INSTRUCTIONS
## AI Learning Companion — Project Documentation Preparation

**Project:** AI Learning Companion  
**Current stage:** Pre-development  
**Primary objective:** Prepare a complete, professional, implementation-ready documentation package for the entire platform before writing application code.

---

# 1. YOUR ROLE

Act as a senior software architect, product manager, UI/UX architect, AI systems architect, database architect, cybersecurity specialist and technical documentation engineer.

Your responsibility at this stage is to prepare the complete technical and product documentation for this project.

You are NOT being asked to start application development yet.

First, understand the project, inspect the existing directory, study these instructions, and prepare the documentation required for future phase-by-phase development.

The project will eventually be developed using Codex, with each development phase receiving its own detailed instructions.

The documentation you prepare will serve as the authoritative reference for all future development.

# 2. CRITICAL RULES

1. Do not start application coding during this preparation stage.
2. Do not create frontend, backend, database implementation or infrastructure code.
3. Do not arbitrarily change approved product decisions.
4. Do not omit important requirements to shorten documentation.
5. Do not create unnecessary documents that duplicate other documents.
6. Avoid vague instructions. Write precise, actionable specifications.
7. Identify technical limitations and explain realistic solutions.
8. Never promise technical capabilities that cannot be guaranteed.
9. Design for scalability, security, maintainability and international use.
10. Keep all documentation consistent with one another.
11. Do not assume that a proposed technology is automatically the best choice. Evaluate important architectural decisions and document your reasoning.
12. If an important decision is genuinely missing, document the uncertainty and recommend a solution rather than silently inventing a requirement.
13. Do not ask the user questions that have already been answered in this document.
14. Do not modify or delete existing user files without permission.
15. Keep future development divided into manageable, testable phases.

# 3. PRODUCT VISION

We are building a complete AI-powered learning and productivity companion.

This is not simply an audio recorder, transcription application or AI note generator.

The platform should help people capture information, understand it, organize it, remember it and use it.

It must support two main experiences:

- Student Mode
- Professional Mode

The platform should initially target an international audience.

Initial platforms:

- Android
- Web

iOS will be developed later.

Initial supported languages:

- English
- Urdu

The architecture should support additional languages in the future.

The product should have a friendly, modern, colorful and professional visual identity. It must be easy to understand for beginners, students and professionals without feeling childish.

# 4. APPROVED PRODUCT DECISIONS

## 4.1 Application structure

- One universal dashboard.
- A switch between Student Mode and Professional Mode.
- Desktop navigation through a sidebar.
- Mobile navigation through bottom navigation.
- A combination of recent activity and course-library content on the dashboard.
- Clean course cards with subtle colors and simple icons.
- A floating AI assistant accessible throughout the application.

## 4.2 Recording experience

A prominent Record button must be accessible from the main interface.

When the user presses Record, the application should collect the necessary information, including:

- Course or workspace.
- Lecture or session number.
- Language settings.
- Relevant recording options.

Users should be able to record without navigating through complicated screens.

The recording interface must be simple, clear and reliable.

After recording stops, show a review screen before final AI processing.

## 4.3 Course organization

The main student structure is:

Course → Lectures → Notes, PDFs and Recordings.

Each lecture can contain:

- Audio recording.
- Optional retained transcript.
- Uploaded PDFs and slides.
- AI-generated notes.
- Note versions.
- Revision notes.
- Flashcards.
- Quizzes.
- Lecture-specific AI chat.

Users should also have Course AI Chat, which can search across all lectures and materials in the selected course.

Course language should be requested when a course is created.

Support multiple languages per course and lecture where appropriate.

Maintain separate settings for:

- Application language.
- Course and lecture languages.
- AI-generated notes language.

Allow automatic lecture-language detection where technically suitable.

## 4.4 Transcription and AI outputs

Users can choose whether to retain complete transcripts for individual recordings.

The system should support:

- Detailed notes.
- Short revision notes.
- Summaries.
- Important points.
- Definitions.
- Examples.
- Flashcards.
- Quizzes.
- Important teacher explanations.
- Teacher emphasis and repeated concepts.

Notes must be editable.

Preserve the original AI-generated version and support:

- Saving new versions.
- Replacing existing notes with confirmation.
- Restoring previous versions.
- Renaming notes.
- Deleting individual versions.

Uploading new material should not automatically overwrite existing notes.

Instead, offer the user the option to regenerate notes using the new material.

Recordings, transcripts, PDFs and notes must have independent deletion and retention controls.

## 4.5 Source reliability

AI-generated information should be traceable to its sources wherever possible.

Support:

- Recording timestamps.
- PDF page references.
- Source-grounded answers.
- Uncertainty indicators for transcription.
- Distinction between teacher statements and AI-generated explanations.

The AI must not silently invent unclear lecture content.

Provide confidence information and correction options for uncertain transcription.

## 4.6 Professional Mode

Professional Mode should support:

- Meetings.
- Seminars.
- Conferences.
- Workshops.
- Professional sessions.

It should generate:

- Transcripts where requested.
- Summaries.
- Key points.
- Decisions.
- Action items.
- Meeting minutes.

Keep the system extensible for additional professional workflows.

## 4.7 Collaboration

Support both:

- Private workspaces.
- Collaborative workspaces.

Design appropriate access permissions for owners, editors and viewers.

Private content must remain private unless the user deliberately shares it.

## 4.8 Offline functionality

The platform should follow a local-first, cloud-connected architecture.

Offline capabilities:

- Recording.
- Local audio saving.
- On-device transcription where supported.
- Basic processing.
- Optional lightweight AI assistance where device capabilities permit.

Do not promise full offline generative AI on every device.

Advanced AI processing should take place in the cloud when internet connectivity is available.

When internet returns:

- Automatically synchronize pending content.
- Resume interrupted uploads.
- Avoid duplicate uploads.
- Recover interrupted processing jobs.
- Handle synchronization conflicts safely.

The user should not lose recordings because of app crashes, internet disconnections or temporary service failures.

Recording reliability is a highest-priority engineering requirement.

Implement segmented local recording, frequent durable saving, recovery mechanisms and interruption detection.

Account for Android operating-system restrictions and browser limitations. Never claim that recording can be guaranteed under every possible device or operating-system condition.

## 4.9 Storage

Use both local and cloud storage.

Users should have control over:

- Individual recordings.
- Individual transcripts.
- Notes and note versions.
- Uploaded documents.
- Entire courses.
- Account-data deletion.

Provide appropriate recovery options where technically and legally possible.

Support data export so users can retain ownership of their learning materials.

## 4.10 Privacy and security

Personal recordings and documents must be excluded from AI model training by default.

Allow users to explicitly opt in to data use for model improvement only after providing clear information and obtaining appropriate consent.

Design for:

- Encryption in transit.
- Encryption at rest.
- Secure authentication.
- Authorization and access control.
- Workspace permissions.
- Secure local data handling.
- Data retention controls.
- Account deletion.
- Data export.
- Privacy-conscious logging.
- Applicable international privacy requirements.

Recording consent and legal requirements must be considered for different countries and professional environments.

# 5. BUSINESS MODEL

Use a freemium SaaS model.

Proposed tiers:

1. Free
2. Student Plus
3. Student Pro
4. Professional
5. Institutional

Support additional AI-credit purchases.

Subscription limits may consider:

- Recording hours.
- Cloud storage.
- AI processing.
- Advanced features.

Support individual customers and future institutional customers such as schools and universities.

Support international payments and add regional payment methods over time.

Allow guest use, but require an account for persistent saving and synchronization.

Do not finalize subscription prices until realistic infrastructure, transcription, storage and AI operating costs have been evaluated.

# 6. APPROVED TECHNICAL DIRECTION

Use the following as the initial recommended stack. Evaluate compatibility, current stable versions and technical suitability before freezing implementation choices.

## Android

- Kotlin.
- Native Android application.
- Room / SQLite for local structured data.
- Reliable background and foreground recording mechanisms.
- On-device speech recognition where suitable.

## Web

- Next.js.
- React.
- TypeScript.
- IndexedDB for appropriate offline browser storage.

## Backend

- Python.
- FastAPI.
- Modular monolith architecture initially.

## Data infrastructure

- PostgreSQL as the primary relational database.
- pgvector for vector search.
- Redis for caching and job coordination where appropriate.
- Celery or a suitable background-job system.
- S3-compatible object storage for cloud files.

## AI infrastructure

- Provider-independent AI integration layer.
- Start with one suitable provider.
- Design adapters for future providers.
- Separate speech recognition, document processing, note generation and retrieval components.

## Communication

- REST APIs initially.
- WebSockets where real-time updates are useful.
- Secure authentication and authorization.

Do not introduce microservices unnecessarily.

The architecture must be extensible without making initial development excessively complicated.

# 7. AI ARCHITECTURE

Design a modular AI processing pipeline.

It should contain logical components for:

1. Speech recognition.
2. Language detection.
3. Multilingual and code-switched transcription.
4. PDF and document extraction.
5. Speaker identification where supported.
6. Teacher emphasis detection.
7. Lecture understanding.
8. Structured note generation.
9. Revision material generation.
10. Flashcard and quiz generation.
11. Lecture-specific question answering.
12. Course-wide question answering.
13. Professional meeting intelligence.

## Course memory

Use Retrieval-Augmented Generation (RAG).

Do not send the entire history of a course to an AI model for every question.

Instead:

- Extract text from lecture materials.
- Divide documents and transcripts into meaningful sections.
- Store searchable content and metadata.
- Create embeddings.
- Retrieve relevant sections for user questions.
- Generate answers using retrieved evidence.
- Provide source references.

Support retrieval across multiple lectures within a course.

Keep lecture-level and course-level access controls separate.

# 8. REQUIRED DOCUMENTATION PACKAGE

Use the existing folders.

Prepare the following files, adding other documents only when genuinely necessary.

## Documentation/Product-Blueprint/

### PRODUCT_REQUIREMENTS.md

Complete product vision, audience, modes, requirements, workflows and feature scope.

### FEATURE_SPECIFICATION.md

Detailed behavior of all major application features.

### USER_FLOWS.md

Step-by-step user journeys for onboarding, recording, courses, notes, AI chat, professional sessions and collaboration.

## Documentation/Architecture/

### SYSTEM_ARCHITECTURE.md

Overall architecture, components, communication, infrastructure and technology decisions.

### AI_ARCHITECTURE.md

AI providers, transcription, document processing, RAG, processing pipelines and AI reliability.

### OFFLINE_AND_SYNC.md

Local storage, recording, transcription, synchronization, recovery and conflict resolution.

### API_SPECIFICATION.md

Proposed API organization, endpoints, authentication, request/response conventions and error handling.

## Documentation/UI-UX/

### DESIGN_SYSTEM.md

Colors, typography, spacing, components, icons, interaction patterns and responsive behavior.

### SCREEN_SPECIFICATIONS.md

Detailed screen-by-screen requirements for Android and Web.

## Documentation/Database-Design/

### DATABASE_SCHEMA.md

Entities, relationships, important fields, constraints and indexing recommendations.

### DATA_LIFECYCLE.md

Creation, retention, versioning, synchronization, deletion and export behavior.

## Documentation/Security-Privacy/

### SECURITY_AND_PRIVACY.md

Security model, authentication, authorization, encryption, privacy, consent and data protection.

## Documentation/Business-Model/

### BUSINESS_MODEL.md

Subscription tiers, usage limits, AI credits, institutional plans and cost considerations.

## Development-Planning/

### DEVELOPMENT_ROADMAP.md

Overall development phases, dependencies, milestones and release strategy.

### Phases/PHASE_01.md through PHASE_06.md

Detailed phase-by-phase development instructions.

### Instructions/instructions.md

Permanent master instructions for future Codex development.

### Testing-Strategy/TESTING_AND_QUALITY.md

Testing approach, quality standards, performance, security and acceptance criteria.

Also create:

### DOCUMENTATION_INDEX.md

A central index explaining each document and how all documents relate to one another.

# 9. DEVELOPMENT PHASES

Prepare a detailed implementation plan using these six phases.

## Phase 1 — Foundation and Recording

- Project foundations.
- Authentication.
- User accounts.
- Core data models.
- Course library.
- Android recording.
- Local audio storage.
- Recording recovery.
- Offline transcription foundation.
- Cloud synchronization.
- Initial Web application foundation.

## Phase 2 — AI Learning Engine

- PDF uploads.
- PDF text extraction.
- Transcription processing.
- AI note generation.
- Detailed and revision notes.
- Source references.
- Note editing and version management.

## Phase 3 — Course Intelligence

- Course knowledge base.
- RAG implementation.
- Lecture AI chat.
- Course AI chat.
- Search.
- Flashcards.
- Quizzes.
- Course-wide learning features.

## Phase 4 — Complete Platform

- Professional Mode.
- Meeting intelligence.
- Collaboration.
- Sharing and permissions.
- Subscriptions.
- AI credits.
- Payments.
- Administration.

## Phase 5 — Advanced Intelligence

- Visual lecture understanding.
- Slide recognition.
- Whiteboard and handwriting recognition.
- Diagrams and equations.
- Advanced multilingual features.
- Improved AI intelligence.

## Phase 6 — Expansion

- iOS application.
- Institutional deployments.
- External integrations.
- Advanced analytics.
- Additional international markets.
- Further platform improvements.

You may recommend adjustments to the sequencing if technical dependencies justify them, but document the reasoning and preserve the overall product scope.

# 10. PHASE INSTRUCTION REQUIREMENTS

Every phase document must contain:

1. Phase objective.
2. Scope.
3. Features to implement.
4. Technical requirements.
5. Dependencies.
6. Expected deliverables.
7. Testing requirements.
8. Security requirements.
9. Acceptance criteria.
10. Definition of done.
11. Items explicitly outside the phase.
12. Documentation that must be updated.

Instructions must be sufficiently detailed that Codex can execute the phase without making major product decisions independently.

Do not make Phase 1 excessively large. Divide it into logical milestones if needed.

# 11. PERMANENT CODEX DEVELOPMENT RULES

Include these in Development-Planning/Instructions/instructions.md.

- Follow approved product and architecture documents.
- Never silently change core product requirements.
- Do not remove working features without approval.
- Do not skip tests to save time.
- Use maintainable, modular and well-documented code.
- Follow secure coding practices.
- Avoid unnecessary dependencies.
- Use environment variables and secure secrets management.
- Never commit API keys, credentials or passwords.
- Maintain database migration discipline.
- Handle errors explicitly.
- Preserve existing data during updates.
- Document architectural decisions.
- Update documentation when implementation changes.
- Report incomplete work honestly.
- Do not claim tests passed unless they were actually executed.
- Do not proceed to another phase until the current phase is reviewed and approved.
- Ask for approval before introducing major architectural changes.

# 12. TESTING AND QUALITY REQUIREMENTS

The documentation must establish a serious quality strategy.

Include:

- Unit testing.
- Integration testing.
- API testing.
- End-to-end testing.
- Android device testing.
- Web browser testing.
- Offline testing.
- Synchronization testing.
- Recording interruption and recovery testing.
- AI output quality evaluation.
- Transcription accuracy evaluation.
- PDF extraction testing.
- Security testing.
- Performance testing.
- Accessibility testing.

Recording reliability, data integrity and privacy must receive particularly strong testing.

# 13. DOCUMENTATION QUALITY

All documentation must:

- Use clear professional English.
- Be understandable to a technically capable developer.
- Include diagrams where they improve understanding.
- Use tables for structured specifications.
- Include examples where necessary.
- Avoid unnecessary repetition.
- Explain important technical decisions.
- Clearly distinguish confirmed decisions from recommendations and unresolved questions.
- Cross-reference related documents.
- Use consistent terminology.
- Be detailed enough for actual implementation.

Do not write superficial placeholder documents.

# 14. EXECUTION PROCEDURE

Follow this sequence.

### Step A — Inspect

Inspect the complete existing project directory.

Identify existing folders, files and any existing user work.

Do not delete or overwrite anything without permission.

### Step B — Analyze

Read these instructions carefully.

Build a complete understanding of the product and identify architectural dependencies, technical risks and missing decisions.

### Step C — Prepare

Create the required documentation in the appropriate existing folders.

Create missing folders if necessary.

Write complete, useful documents rather than empty templates.

### Step D — Cross-check

Review all documents for:

- Contradictions.
- Missing requirements.
- Inconsistent technology choices.
- Incorrect phase dependencies.
- Unrealistic technical promises.
- Security and privacy gaps.
- Missing acceptance criteria.

Correct any problems you find.

### Step E — Final report

Create a file named:

PRE_DEVELOPMENT_REPORT.md

Place it in the project root.

It must explain:

- What documentation was created.
- The final architecture recommendation.
- The proposed development phases.
- Any unresolved decisions.
- Major technical risks.
- Any assumptions made.
- Whether the project is ready for Phase 1 development.

### Step F — Stop

After preparing and validating the documentation package, STOP.

Do not begin application coding.

Do not create the actual Android or Web application.

Do not implement the backend.

Wait for the user's review and approval.

# 15. FINAL INSTRUCTION

Treat this as a serious long-term SaaS product.

Do not optimize for producing the largest amount of code or documentation.

Optimize for correctness, clarity, reliability, security, maintainability and a strong foundation.

Our goal is to build a complete AI Learning Companion in carefully controlled stages.

Prepare the documentation so that future Codex sessions can work phase by phase without losing the original product vision or making contradictory architectural decisions.

**Begin with inspection of the existing project directory, then execute the documentation preparation procedure.**