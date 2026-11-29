# Phase 04 completion report

This report covers User Accounts and Workspace Management, detailed Phase 4 of 29. Verification completed on 2026-11-29, Asia/Karachi. [Assignment](../phase4.md)

**COMPLETED for the approved development scope.** Real Keycloak sign-in, Web sessions, PostgreSQL persistence and private workspace authorization passed local verification. Android passed the debug build and JVM checks. The Android-client OIDC exchange passed through the live API suite. The Android app's on-device sign-in and session persistence remain unverified because no device or emulator was connected.

## Authorization and decisions

The user approved Keycloak for development-only OpenID Connect with test accounts after the pre-implementation review identified the open D-02 provider decision. The current implementation is restricted to a loopback test realm. Accounts are provisioned in Keycloak by an administrator. The first verified sign-in creates the app user and private workspace transactionally. Public signup is disabled. Production identity, verification, recovery, lost-factor handling, MFA and edits to identity or contact fields remain undecided. Guest users can browse the existing public surfaces. Temporary capture, account claim and guest persistence remain outside this assignment. [Decision and setup](../Development-Planning/PHASE_04_LOCAL_IDENTITY.md) · [Phase 2 decision register](PHASE_02_OPEN_DECISIONS_AND_RISKS.md#od-05)

The review covered the Phase 2 requirements, journeys, acceptance criteria, traceability and release scope. AUTH-002 and AUTH-003 inform test-account sign-in and session handling. AUTH-005 covers app language, default output language and timezone. AUTH-006 covers account status with unimplemented storage and usage marked unavailable. ROLE-001 and WORK-001 inform private workspace ownership and isolation. AUTH-001's guest design and AUTH-004's recovery design remain conditional on policy decisions. [Requirements](../Documentation/Product-Blueprint/FINAL_PRODUCT_REQUIREMENTS.md) · [Journeys](../Documentation/Product-Blueprint/USER_JOURNEYS_AND_WORKFLOWS.md) · [Acceptance criteria](../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) · [Traceability](../Documentation/Product-Blueprint/REQUIREMENTS_TRACEABILITY_MATRIX.md) · [Release scope](../Documentation/Product-Blueprint/INITIAL_RELEASE_SCOPE.md)

## Delivered behavior

- Web includes Keycloak sign-in, protected account and workspace pages, private workspace creation, renaming and selection, and sign-out. The account page shows its ID and creation date. Account and workspace content supports English and Urdu with RTL layout. The Keycloak client uses a server-side code exchange, state, nonce and S256 PKCE. The browser only receives an opaque session ID in a Secure HTTP-only host-only cookie. The same-origin proxy checks the request origin on changes.
- Android includes a debug-only account entry point, system-browser sign-in through AppAuth, encrypted session persistence, protected account preferences and private workspace operations, with English and Urdu resources. Android Authorization Code uses S256 PKCE. Provider credentials reside in a file protected by an Android Keystore AES-GCM key. Sign-out clears the local session and attempts provider sign-out.
- FastAPI authenticates the Web session or introspects the Android access token against the approved test realm. It checks audience, authorized client, issuer, expiry, token type, scope and the test-account role. All workspace reads and writes apply an owner predicate. Cross-account workspace operations return 404. Matching workspace-creation retries return the original workspace through a per-owner idempotency key.

## API and data

| Endpoint | Contract |
| --- | --- |
| `POST /v1/auth/web/session` | Gateway-authenticated Web code exchange. Delivers an opaque session ID only to the Web server. |
| `DELETE /v1/auth/web/session` | Invalidates the server session and reports whether Keycloak confirmed sign-out. |
| `GET /v1/me`, `PATCH /v1/me` | Read the signed-in account and update app language, output language and IANA timezone. |
| `GET /v1/workspaces`, `POST /v1/workspaces` | List owned private workspaces using cursor pagination or create one with a UUID idempotency key. |
| `GET /v1/workspaces/{workspace_id}`, `PATCH /v1/workspaces/{workspace_id}` | Read or rename an owned workspace. |
| `PUT /v1/workspaces/{workspace_id}/active` | Persist the selected owned workspace for the account. |

The first Alembic revision, `0001_phase4_accounts`, creates users, workspaces and Web sessions. Users have a unique issuer-and-subject identity. The active workspace uses a composite foreign key tied to the account ID. Web sessions store a hash of the local handle and encrypted provider credentials, with expiration and user indexes. The isolated PostgreSQL app role cannot create schemas or delete users or workspaces. Startup performs no DDL. The original Phase 3 contract is preserved. [Phase 4 OpenAPI](../contracts/openapi.phase4.json) · [Migration](../backend/migrations/versions/0001_phase4_accounts.py)

## Verification

| Area | Observed result |
| --- | --- |
| Backend | Ruff and mypy passed. With `PHASE4_LIVE=1`, all 22 pytest tests passed. The live cases exercised Keycloak Web and Android-client code exchange, invalid credentials and tokens, the tester-role gate, session rotation and invalidation, account preferences, workspace creation replay, cross-account denials and database constraints. The existing Starlette TestClient deprecation warning remains. |
| PostgreSQL | Docker engine was unavailable. The existing PostgreSQL binaries started an isolated, authenticated loopback cluster. Alembic downgrade and upgrade ran while its tables were empty. `alembic current` showed `0001_phase4_accounts` and `alembic check` found no differences. API readiness returned 200 with the application role. An isolated transaction verified first-login provisioning, replay for the same subject, owner visibility and rollback. |
| Web | Type checking, lint, two unit tests and production build passed. With `PHASE4_BROWSER=1`, Chrome passed all four browser tests. These covered protected routes and origin enforcement, Keycloak login and invalid credentials, the Secure HTTP-only cookie, session continuity after reload, workspace operations, profile validation, Urdu RTL on a mobile viewport and logout. |
| Android | `testDebugUnitTest`, `lintDebug` and `assembleDebug` passed with the development configuration. Three JVM tests passed. Lint had zero errors and two existing dependency-update advisories. Build Tools 35.0.0 `apksigner` verified the APK signature. `adb devices -l` listed no device. Browser-based PKCE for the Android client ID passed in the backend integration suite. Device sign-in, encrypted-store persistence and instrumentation were not exercised on Android hardware or an emulator. |
| Provider | Verified official archive checksums and started Keycloak 26.8.2 with Temurin OpenJDK 25.0.5.1+2 under the ignored local directory. The standalone server bound to `127.0.0.1:8088`, imported the test realm and returned S256 in discovery. No Docker or system-wide installation was needed. |

Expected backend commands are `ruff check .`, `ruff format --check .`, `mypy` and `pytest`. The live backend suite uses the same Pytest entry point with `PHASE4_LIVE=1`. Web commands are `npm.cmd run typecheck`, `npm.cmd run lint`, `npm.cmd test`, `npm.cmd run build` and `npm.cmd run test:e2e`. The live browser suite uses `PHASE4_BROWSER=1`. All passwords, client secrets, gateway credentials, the session key and development database credentials are in ignored local files. [Verification setup](../Development-Planning/PHASE_04_LOCAL_IDENTITY.md#verification-commands)

Local results are in `local-data/phase4/backend-live-verification.log`, `web-live-verification.log` and `gradle-verification.log` in the same directory. The signed debug APK at `apps/android/app/build/outputs/apk/debug/app-debug.apk` has SHA-256 `77D09B3C76D07F5676E15CD921DE0DB38F531FC2BBBF52A1FF17C76D5C225308`. The Phase 3 OpenAPI export reproduced byte for byte. A scan of non-ignored files found none of the configured local credential values.

The Phase 4 verification services were stopped after the checks. Their isolated setup and test data are available for restart. The existing PostgreSQL listener on port 5432 remained running.

## Open items and scope

The local setup has no public signup, recovery messaging, identity-field edits, billing, invitations or collaboration. The account page and private workspaces provide the agreed development scope. The hosted Keycloak login uses the default provider language. Production hardening including deployment TLS, CSP, database row-level security, session operations and abuse monitoring remains for later security review. Release device coverage and guest options remain undecided. The workspace update API has synchronous owner-scoped writes. The proposed revision and conflict workflow for later offline synchronization remains pending. No Phase 5 work, deployment, system configuration change, staging or commit was performed.

## Files changed

| Area | Created or updated |
| --- | --- |
| Phase and setup documentation | `AGENTS.md`, `README.md`, `DOCUMENTATION_INDEX.md`, `Development-Planning/LOCAL_DEVELOPMENT.md`, `Development-Planning/PHASE_04_LOCAL_IDENTITY.md`, `Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md`, `Reports/PHASE_04_COMPLETION_REPORT.md` |
| Backend configuration and entry points | `backend/.env.example`, `backend/pyproject.toml`, `backend/requirements-dev.lock`, `backend/src/companion_api/__main__.py`, `backend/src/companion_api/main.py`, `backend/src/companion_api/core/config.py`, `backend/src/companion_api/core/problems.py`, `backend/src/companion_api/api/v1/accounts.py` |
| Backend domain and migration | `backend/src/companion_api/modules/accounts/__init__.py`, `identity.py`, `models.py`, `schemas.py`, `service.py` in the same accounts directory. `backend/migrations/env.py`, `backend/migrations/versions/0001_phase4_accounts.py`, `backend/migrations/versions/README.md` |
| Backend verification and contracts | `backend/tests/test_foundation.py`, `backend/tests/test_phase4_identity.py`, `backend/tests/test_phase4_live.py`, `scripts/export_openapi.py`, `contracts/README.md`, `contracts/openapi.phase4.json` |
| Web routes and styles | `apps/web/.env.example`, `apps/web/next.config.ts`, `apps/web/src/app/globals.css`, `apps/web/src/app/layout.tsx`, `apps/web/src/app/page.tsx`, `apps/web/src/app/foundation/page.tsx`, `apps/web/src/app/sign-in/page.tsx`, `apps/web/src/app/auth/[action]/route.ts`, `apps/web/src/app/(private)/loading.tsx`, `apps/web/src/app/(private)/account/actions.ts`, `form.tsx`, `navigation.tsx`, `page.tsx` in the same account directory, and `apps/web/src/app/(private)/workspaces/page.tsx` |
| Web libraries and tests | `apps/web/src/lib/accounts.ts`, `apps/web/src/lib/account-copy.ts`, `apps/web/tests/browser/accounts.spec.ts`, `apps/web/tests/browser/foundation.spec.ts` |
| Android build and manifest | `apps/android/app/build.gradle.kts`, `apps/android/app/src/main/AndroidManifest.xml`, `apps/android/app/src/debug/AndroidManifest.xml`, `apps/android/app/src/debug/res/xml/phase_four_network.xml` |
| Android components and tests | `apps/android/app/src/main/java/com/ailearningcompanion/foundation/MainActivity.kt`, `accounts/AccountContent.kt`, `accounts/AccountViewModel.kt`, `accounts/AccountsApi.kt`, `accounts/ProtectedAuthStore.kt` in the same foundation directory. `apps/android/app/src/main/res/values/strings.xml`, `apps/android/app/src/main/res/values/account_strings.xml` and both corresponding `values-ur` files. `apps/android/app/src/test/java/com/ailearningcompanion/foundation/accounts/AccountStateTest.kt`. |

Project-local tooling, configuration, fixture users, cluster data, logs and generated artifacts are ignored. New application dependencies are AppAuth for Android 0.11.1, PyJWT 2.15.1 with cryptographic verification, cryptography 49.0.0 for Fernet, and a direct tzdata 2026.6 dependency. HTTPX 0.29.0 moved from test-only to runtime for the provider connection. Existing approved clients, database and framework versions were retained.
