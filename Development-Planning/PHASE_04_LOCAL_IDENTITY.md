# Phase 04 local identity and workspace setup

On 2026-11-29 the project owner approved Keycloak for development-only OpenID Connect with test accounts. This resolves the provider choice in D-02 for this local Phase 4 assignment. The production provider, real-user signup, identity verification, password recovery and lost-factor experience, MFA policy, editable identity fields, audience and notices remain open. OD-04 guest capture and claim remain open. The public Phase 3 pages provide browsing without any persistent guest identity. [Assignment](../phase4.md) · [Phase 2 decisions](../Reports/PHASE_02_OPEN_DECISIONS_AND_RISKS.md) · [Pre-development decisions](../PRE_DEVELOPMENT_REPORT.md)

## Local services and configuration

| Service | Current workspace configuration |
| --- | --- |
| Web | Next.js on `http://localhost:3010`. The cookie is always Secure and HTTP-only. Development uses the browser's localhost secure-cookie behavior. |
| FastAPI | Loopback `http://127.0.0.1:8000`. The Web app alone uses a server gateway credential. Android sends its validated access token directly. The backend enables no cross-origin browser API access. |
| Keycloak | Standalone Windows archive with a project-local OpenJDK 25 runtime and `start-dev`. It binds `127.0.0.1:8088` with a single canonical issuer. Its embedded database stores only Keycloak's test realm data. |
| PostgreSQL | Standalone Phase 4 cluster under `local-data/phase4/postgres`, bound to `127.0.0.1:55434`. The application uses PostgreSQL with a separate migration role. The existing Windows database service is outside this setup. |
| Android | The JDK 17 and SDK 36 toolchain from Phase 3. Build-time debug variables are loaded from the ignored local setup. The release build has blank development endpoints. |

The local realm import, bootstrap environment, test fixtures, migration URL and Android build settings live in ignored `local-data/phase4`. Backend values are in ignored `backend/.env` and Next server values are in ignored `apps/web/.env.local`. The templates contain only variable names. Web and Android use their own distinct client IDs. Their realm clients require S256 PKCE and exact callbacks. The Web callback is `http://localhost:3010/auth/callback` and the Android debug callback is `com.ailearningcompanion.foundation.debug://oauth/callback`. The Web client is confidential, Android is public, and the confidential API client provides token introspection. Each interactive client adds the API audience through a mapper and limits role scope to the tester role. Their implicit and direct password grants are disabled. The introspection client has no user login or service-account grant.

Set up a dedicated test realm with self-registration, reset and verification disabled. Add only synthetic accounts and grant the `phase4-tester` role to permitted accounts. Keycloak keeps the test credentials and authenticates them through its browser login. The app creates a local user and initial private workspace atomically on the first approved sign-in. Provision additional test identities in the development realm; the app has no public registration form.

## Run the prepared workspace

Run local services in separate PowerShell sessions. Use an authorized PostgreSQL installation's `pg_ctl.exe` for the project-local data directory. Start the prepared instance only when it is stopped.

```powershell
pg_ctl.exe -D "D:/AI-Learning-Companion/local-data/phase4/postgres" -l "D:/AI-Learning-Companion/local-data/phase4/postgres.log" -o "-p 55434 -h 127.0.0.1" -w start
```

For the prepared Keycloak archive, run `.\local-data\phase4\start-keycloak.ps1` from the workspace root. It loads the ignored environment in its process, locates OpenJDK 25 and copies the prepared realm into the distribution's `data/import` before running `bin\kc.bat start-dev --import-realm`. Subsequent manual starts may omit the import flag and bootstrap credentials. Use the local realm issuer configured for the application and restrict the server to loopback.

From `backend`, run `.\.venv\Scripts\python.exe -m companion_api`. From `apps/web`, run `npm.cmd run dev -- --port 3010` and open `http://localhost:3010/workspaces`. Use the credentials of a provisioned test account from the ignored fixture file. For a fresh development database, run `alembic upgrade head` in a dedicated process with the migrator's URL. Grant the application role schema usage and table-level `SELECT, INSERT, UPDATE` on users/workspaces and `SELECT, INSERT, UPDATE, DELETE` on Web sessions. Keep the app login separate from the migration role.

To build Android, load the Phase 3 Android toolchain and import the process variables `OIDC_ANDROID_ISSUER`, `OIDC_ANDROID_CLIENT_ID` and `FOUNDATION_API_BASE_URL` from the ignored local Android environment. Run `gradlew.bat testDebugUnitTest lintDebug assembleDebug` from `apps/android`. On an authorized connected test device or emulator, set up `adb reverse tcp:8088 tcp:8088` and `adb reverse tcp:8000 tcp:8000` before opening Account from the Android overview. The debug network configuration allows cleartext for the two exact loopback host names. The release build disables the development account entry point and callback.

## Session and authorization behavior

- Web signs in with Authorization Code and PKCE. Its callback checks state, issuer and nonce. FastAPI exchanges the code as the confidential Web client and verifies the ID token's signature and claims. A browser receives an opaque session identifier in a Secure, HTTP-only, host-only SameSite Lax cookie. PostgreSQL stores a digest of the identifier and encrypted provider credentials. Refresh is serialized per session. The Web proxy applies an exact origin check to state-changing forms and actions.
- Android opens the system browser through AppAuth using Authorization Code and PKCE. The application keeps provider credentials in an AES-GCM encrypted atomic file outside backups and uses an Android Keystore key. AppAuth refreshes the token and writes rotated credentials before the next protected request. Sign-out clears local state and requests revocation at the provider.
- FastAPI introspects active access tokens and checks the issuer, API audience, authorized client, exact token type, scope, expiration and tester role. Identity is keyed by issuer and subject. Workspace queries restrict ownership before loading, editing or switching resources. The database constrains the active workspace to the same owner. A different account receives 404 for a private workspace ID.
- Workspace creation requires a per-account UUID idempotency key. Repeating a matching request returns the same workspace. Reusing the key for different input returns 409.

## Verification commands

Run the default backend checks and opt into provider tests with `PHASE4_LIVE=1` and the ignored test-fixture environment loaded while the API, PostgreSQL and Keycloak are running. The Playwright provider flow uses `PHASE4_BROWSER=1`, the same fixtures and the Web origin above. The Android connected tests additionally require an available device or emulator. [Verification report](../Reports/PHASE_04_COMPLETION_REPORT.md)

Production identity review, public registration, stronger abuse controls, recovery and operational deployment remain for authorized decisions and security review. This development configuration uses loopback services and test data only. [Keycloak standalone setup](https://www.keycloak.org/getting-started/getting-started-zip) · [Keycloak OIDC endpoints](https://www.keycloak.org/securing-apps/oidc-layers) · [AppAuth for Android](https://github.com/openid/AppAuth-Android)
