# Phase 05 completion report

Course and Lecture Management, detailed Phase 5 of 29. Review finalized 2026-11-30, Asia/Karachi. [Assignment](../phase5.md)

**COMPLETED for the development scope verified on this host.** The Web and backend flows passed live tests with Keycloak and PostgreSQL. Android passed JVM checks, lint and APK assembly. Connected Android journeys remain unverified because no device or emulator was available.

## Scope and requirements

The development library now organizes a signed-in user's metadata as workspace → courses → lectures. The review used the Phase 2 requirements, journeys, acceptance criteria, traceability, release scope and decision register, and the observed Phase 3 and 4 implementation. Phase 4 Keycloak and account/workspace authorization remain in use. [Requirements](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md) · [Journeys](../Documentation/Product-Blueprint/USER_JOURNEYS_AND_WORKFLOWS.md#j-03) · [Acceptance criteria](../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) · [Traceability](../Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Release scope](../Documentation/Product-Blueprint/INITIAL_RELEASE_SCOPE.md) · [Phase 3 results](PHASE_03_COMPLETION_REPORT.md) · [Phase 4 results](PHASE_04_COMPLETION_REPORT.md)

| Requirement | Current behavior |
| --- | --- |
| COURSE-001 | Named course in the selected owned workspace with optional description, preferred English or Urdu, an optional additional language and a separate output-language override. |
| COURSE-002 | Course details and edits with icon/color metadata. Archive moves a course out of the active list and keeps its lectures accessible. |
| COURSE-003 | Scoped title searches, course title/recent sorting, lecture number ordering and cursor pagination. |
| COURSE-004 | Confirmed deletion preview includes the visible lecture count. The deletion marks the course unavailable and its lectures are hidden through their parent. |
| LECTURE-001 | Manual creation and editing of title, description, date, number/position and languages. Duplicate display numbers warn and leave both lectures intact. |
| LECTURE-003 | Confirmed lecture deletion preserves its parent course and siblings. Stale changes and repeated creation requests cannot revive deleted records. |

LECTURE-002 material association remains for the phases that implement those materials. The lecture entity provides a stable UUID and explicit course and workspace ancestry for future associations. [OD-07 decision register](PHASE_02_OPEN_DECISIONS_AND_RISKS.md#od-07)

## Platform behavior

- **Web** opens the selected workspace's Courses page from signed-in navigation. It shows course lists, search, sort, archive, course forms, lecture lists, and individual lecture detail and edit forms. Destructive actions disclose what loses access and require confirmation. Controls cover request, error, success and empty states. English and Urdu library copy follow the user locale and direction.
- **Android** adds Courses to the signed-in Account views. Compose screens drill into a course and its lectures from the currently selected workspace. Form validation, title search, sorting, archive, revision errors and deletion confirmation use the same API behavior. The Android API transport reuses the Phase 4 bearer session and the library resets when the selected workspace changes.
- **Backend** reuses Phase 4 authorization. It checks workspace owner and exact course/lecture ancestry on every operation. A private resource outside that scope returns 404. New courses require that workspace to be active. Request errors use the existing problem format. Metadata is stored in PostgreSQL.

## API and migration

| Endpoint relative to `/v1` | Methods |
| --- | --- |
| `/workspaces/{workspace_id}/courses` | GET list, POST create |
| `/workspaces/{workspace_id}/courses/{course_id}` | GET detail, PATCH editable metadata/archive, DELETE |
| `/workspaces/{workspace_id}/courses/{course_id}/lectures` | GET list, POST create |
| `/workspaces/{workspace_id}/courses/{course_id}/lectures/{lecture_id}` | GET detail, PATCH editable metadata/number, DELETE |

Course and lecture rows include UUIDs, language tags, optional output language, timestamps, a revision number and a deletion marker. Courses add visual metadata, workspace ancestry and archive status. Lectures add a number, optional calendar date, and a composite foreign key to the same workspace and course. Creation keys enforce retry safety within the parent. Writes use a revision precondition, and the course revision advances when lectures are added or removed. Runtime permissions on the new tables are limited to SELECT, INSERT and UPDATE.

Revision `0002_phase5_learning` extends `0001_phase4_accounts`. On the isolated development cluster, upgrade, downgrade to Phase 4, re-upgrade and Alembic schema comparison all succeeded. Downgrade verification took place before library test records were created. The database preserved both existing test accounts. [Migration](../backend/migrations/versions/0002_phase5_learning_create_courses_and_lectures.py) · [OpenAPI](../contracts/openapi.phase5.json) · [Local setup](../Development-Planning/PHASE_05_LOCAL_LIBRARY.md)

## Verification

| Area | Observed result |
| --- | --- |
| Backend | Ruff lint/format and mypy checks passed. All 23 pytest cases passed with the existing Starlette test-client deprecation warning. Live checks used the real Keycloak realm and PostgreSQL. The library case exercised both CRUD flows, invalid requests, archive, search, pagination, language inheritance and overrides, duplicate numbers, workspace switching, course/lecture ownership, stale edits, idempotency, and the composite foreign key. |
| Web | Typecheck, lint, two unit tests and production build passed. All six Chrome browser tests passed against the local services, covering protected routes, active workspace selection, course and lecture creation and editing, title search, archive, deletion confirmation, and Urdu RTL on a mobile viewport. Two earlier runs exposed ambiguous test selectors before the final passing run. |
| Android | Seven JVM tests passed. Lint reported zero errors and two existing dependency-update advisories. Debug app and instrumentation APK assembly passed. The app APK's v2 signature verified. No Android device or emulator was connected, so connected app journeys and on-device persistence were not run. |
| PostgreSQL | Phase 5 upgrade/downgrade/re-upgrade and `alembic check` passed. Backend readiness returned 200. Live tests verified persistence, deletion markers, and enforcement of course/workspace ancestry. |

Backend checks used `ruff check .`, `ruff format --check .`, `mypy` and `pytest --tb=short` with the ignored Phase 4 test fixture environment and `PHASE4_LIVE=1`. Web checks used `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` and `npm.cmd run test:e2e` with `PHASE4_BROWSER=1` for live browser runs. Android used `gradlew.bat --offline --console=plain --max-workers=4 testDebugUnitTest lintDebug assembleDebug assembleDebugAndroidTest`, `apksigner verify --verbose` and `adb devices -l`. Generated artifacts and logs are under ignored build directories and `local-data/phase5`.

The signed APK is at `apps/android/app/build/outputs/apk/debug/app-debug.apk`. SHA-256 is `418D682AE1D298FC25DA44B92C5D54A01CA85095CB41AD7C9AD149B9EC748BE9`. The historical Phase 4 OpenAPI export reproduced byte for byte.

## Open items

OD-07 remains unresolved for user-facing recovery, physical purge, deletion/backup deadlines and retention policy. The development deletion flow hides records from normal access while retaining them in PostgreSQL. Connected Android verification requires a device or emulator. Offline storage and sync, materials, recording, transcription, AI, collaboration and billing stay in their assigned phases. The loopback test services are stopped. Phase 6 was not started.

## Files created or modified

| Area | Files |
| --- | --- |
| Documentation | `AGENTS.md`, `README.md`, `DOCUMENTATION_INDEX.md`, `Development-Planning/PHASE_05_LOCAL_LIBRARY.md`, `Reports/PHASE_05_COMPLETION_REPORT.md`, `backend/migrations/versions/README.md`, `contracts/README.md` |
| Backend | `backend/src/companion_api/main.py`, `api/v1/learning.py` under that package, `modules/learning/__init__.py`, `models.py`, `schemas.py` and `service.py` under that learning module |
| Migration and API contract | `backend/migrations/env.py`, `backend/migrations/versions/0002_phase5_learning_create_courses_and_lectures.py`, `contracts/openapi.phase5.json`, `scripts/export_openapi.py` |
| Backend tests | `backend/tests/test_foundation.py`, `backend/tests/test_phase5_live.py` |
| Web routes and forms | `apps/web/src/app/(private)/account/navigation.tsx`, `apps/web/src/app/(private)/courses/page.tsx`. Under `apps/web/src/app/(private)/workspaces/[workspace]/courses` the new files are `page.tsx`, `actions.ts`, `form.tsx`, `shared.tsx`, `[course]/page.tsx` and `[course]/lectures/[lecture]/page.tsx`. |
| Web support and test | `apps/web/src/lib/learning.ts`, `apps/web/src/lib/learning-copy.ts`, `apps/web/next.config.ts`, `apps/web/tests/browser/library.spec.ts` |
| Android app | Under `apps/android/app/src/main/java/com/ailearningcompanion/foundation`, updated `accounts/AccountContent.kt`, `accounts/AccountViewModel.kt` and `accounts/AccountsApi.kt`. Added `learning/LibraryApi.kt` and `learning/LibraryContent.kt`. |
| Android resources and test | `apps/android/app/src/main/res/values/library_strings.xml`, `apps/android/app/src/main/res/values-ur/library_strings.xml`, `apps/android/app/src/test/java/com/ailearningcompanion/foundation/learning/LibraryStateTest.kt` |

No dependency, framework, provider or system configuration changes were required. Phase 2, 3 and 4 reports and the applied Phase 4 migration were preserved.
