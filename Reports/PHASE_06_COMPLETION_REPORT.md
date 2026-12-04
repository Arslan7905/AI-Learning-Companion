# Phase 06 completion report

Recording System, detailed Phase 6 of 29. 2026-11-30, Asia/Karachi. [Assignment](../phase6.md)

**PARTIALLY COMPLETED as of 2026-12-04.** The final Web and backend checks are documented below. ADB found no device on either check, so physical Android microphone capture, interruption and recovery remain unverified. Phase 6 still needs that evidence for final approval.

## Delivered

- **Web** opens recording from owned lecture details or the corresponding link in a course. English and Urdu controls cover acknowledgement, start, pause, resume, stop, saved-audio duration, rename, review, seeking, download, save, discard and interrupted-take recovery. A Web Lock prevents concurrent capture in the same origin. IndexedDB stores checksummed mono PCM chunks and their counters together. The review builds a WAV from the verified chunks.
- **Android** adds recording to the authenticated lecture detail. Foreground microphone capture starts from the visible screen after permission checks. The notification includes a stop action. Capture and state live in the service across activity recreation. AudioRecord feeds AES-GCM-authenticated segments to app-private atomic files. Android Keystore protects each account's key. Review uses a seekable media source and can export a WAV through the system document picker.
- **Backend** adds recording metadata create, list, detail, rename and confirmed logical delete under the owned lecture. Revision checks protect writes. A UUID and payload fingerprint protect creation retries. Phase 4 verifies the session and Phase 5 verifies the full parent path for every call. Audio stays local. If metadata registration fails, the saved audio remains available with an explicit retry.
- **PostgreSQL** revision `0003_phase6_recordings` adds the recording table and a composite foreign key through lecture, course and workspace. The owner comes from the authenticated session. Metadata includes capture times, duration, sample rate, platform, saved or recovered status and a nullable transcript-retention preference. The API returns storage type without internal paths or keys. [Architecture](../Documentation/Architecture/PHASE_06_RECORDING.md) · [OpenAPI](../contracts/openapi.phase6.json)

RECORD-001–007, ANDROID-001, WEB-001 and PRIVACY-004 inform this implementation. Target selection uses the existing course and lecture screens. The stop/review flow takes the TRANS-003 preference for future processing. The Phase 8 processing flow still has to apply or confirm it. Per-market consent language, supported-device and durability thresholds, browser storage limits, retention and purge windows remain under OD-06, OD-07 and OD-10. [Phase 2 acceptance](../Development-Planning/PHASE_02_ACCEPTANCE_CRITERIA.md) · [Open decisions](PHASE_02_OPEN_DECISIONS_AND_RISKS.md)

## Verification

| Area | Actual result |
| --- | --- |
| Backend | Ruff and mypy passed. All 24 pytest cases passed with the real development Keycloak and PostgreSQL services, including Phase 3–5 regression checks. The Phase 6 case checked the recording lifecycle, phase-appropriate status validation, private resource denials, ancestry, retry behavior, revisions and tombstones. The existing Starlette test client deprecation warning remains. |
| Migration | Upgrade, downgrade to Phase 5, re-upgrade, current revision and Alembic schema comparison passed using the isolated PostgreSQL database. The lecture count was preserved. The app role received SELECT, INSERT and UPDATE on the new table. |
| Web browser | All seven Playwright tests passed in installed Chrome using the local application and a synthetic microphone. The recording case covered permission-denial handling, acknowledgement, capture, pause/resume, playback and seek, rename, local save plus metadata registration, reload recovery and confirmed discard. The targeted rerun also passed a simulated IndexedDB quota failure during preflight. An earlier run timed out while the lecture page was still compiling. |
| Android | Ten JVM tests passed. Lint reported zero errors and one usable-space advisory. Debug app and instrumentation APK assembly passed. The debug APK v2 signature verified. `adb devices -l` returned no device. Instrumentation execution, actual microphone capture, permission and notification behavior, call and route interruption, lock screen, force stop, reboot and storage exhaustion remain unverified on hardware. |

Backend verification used `ruff check .`, `ruff format`, `mypy` and `pytest --tb=short` with the existing ignored fixtures and `PHASE4_LIVE=1`. Web typecheck, lint, two unit tests and production build passed. Web integration used `npm.cmd run test:e2e` with `PHASE4_BROWSER=1` and installed Chrome, followed by `npx.cmd playwright test recording.spec.ts`. Android used `gradlew.bat --offline --console=plain --max-workers=4 testDebugUnitTest lintDebug assembleDebug assembleDebugAndroidTest` with the existing JDK 17 and SDK 36, and Build Tools 35.0.0 `apksigner`. Logs are under ignored `local-data/phase6`. The signed debug APK SHA-256 is `3ADA1506076A032BA76D782E210D91983C348CFFB1A4A1131FCFF4A9FAE34009`. No new dependencies were installed.

## Limitations and remaining verification

Recovery applies to committed readable audio. Browser suspension, eviction, storage quota and origin availability can affect recovery. Browser review assembles the WAV in memory. Android uses independent segments and atomic file commits. A lost Keystore key, damaged manifest or inaccessible lecture can prevent normal review. Verification on this host did not measure uninterrupted capture, failure-loss bounds or device support. Review includes local save/discard and explicit export. There is no upload, sharing, sync, transcription or AI processing. Phase 7 was not started.

## File inventory

| Area | Files created or modified |
| --- | --- |
| Documentation and contract | `DOCUMENTATION_INDEX.md`, `Documentation/Architecture/PHASE_06_RECORDING.md`, `Reports/PHASE_06_COMPLETION_REPORT.md`, `contracts/README.md`, `contracts/openapi.phase6.json`, `scripts/export_openapi.py` |
| Backend and migration | `backend/src/companion_api/api/v1/recordings.py`, `backend/src/companion_api/modules/recordings.py`, `backend/src/companion_api/modules/learning/models.py`, `backend/src/companion_api/main.py`, `backend/migrations/env.py`, `backend/migrations/versions/0003_phase6_recordings_recording_metadata.py`, `backend/tests/test_foundation.py`, `backend/tests/test_phase6_live.py` |
| Web | `apps/web/next.config.ts`, `apps/web/public/pcm-recorder.js`, `apps/web/src/lib/recording/store.ts`, `apps/web/tests/browser/recording.spec.ts`, and under `apps/web/src/app/(private)/workspaces/[workspace]/courses/[course]` the files `page.tsx`, `lectures/[lecture]/page.tsx`, `lectures/[lecture]/recorder.tsx` and `lectures/[lecture]/recording-actions.ts` |
| Android | `apps/android/app/src/main/AndroidManifest.xml`. Under `apps/android/app/src/main/java/com/ailearningcompanion/foundation`, `accounts/AccountContent.kt`, `accounts/AccountViewModel.kt`, `learning/LibraryContent.kt`, `recording/CaptureService.kt`, `recording/RecordingPanel.kt`, `recording/RecordingStore.kt`. Under `apps/android/app/src/main/res`, `values/recording_strings.xml` and `values-ur/recording_strings.xml`. |
| Android tests | `apps/android/app/src/test/java/com/ailearningcompanion/foundation/recording/RecordingFormatTest.kt` and `apps/android/app/src/androidTest/java/com/ailearningcompanion/foundation/recording/RecordingStoreTest.kt` |

No files were deleted, staged, committed or pushed. Phase 3–5 reports and database revisions were preserved. The Phase 5 OpenAPI export reproduced byte for byte.

## Final verification on 2026-12-04

- **Web account isolation.** The recorder now rechecks the current session and lecture permission before reading local history or opening, starting or discarding a take. Playback and discard revalidate the stored account and full lecture scope in IndexedDB, and the metadata action checks the capturing account against the current session. A tab that observes an authentication change closes its review, revokes its audio URL and stops active capture. The secure HTTP-only session cookie still controls authentication. Logout preserves the original account's local data.
- **Recording reliability.** Web capture commits each chunk and the manifest counters in one transaction, serializes capture with a Web Lock and verifies chunks by checksum. A stale write cannot recreate a discarded manifest, and a stale discard cannot delete an already-saved take. Metadata creation is idempotent and a failed request leaves the local audio available for explicit retry. Server-side metadata deletion updates the metadata record only. Android uses a foreground service and authenticated, atomic segment files. Finalized takes now record the expected segment count so recovery flags a missing last segment and exposes the readable portions. An instrumentation case covers a missing final segment, and its APK assembly succeeded.
- **Storage protection and limits.** Web IndexedDB uses account and lecture scoping and depends on same-origin, browser-profile and operating-system protections. The application does not encrypt Web audio at rest. Browser suspension can delay detection in an inactive tab. Browser eviction, an inaccessible lecture, corrupt files or a lost Android Keystore key can prevent recovery. Legacy and interrupted Android manifests can lack a final segment count. Recovery covers verified audio that reached storage. Supported devices and durability targets remain under OD-10, consent under OD-06, and retention and purge under OD-07. [Recording architecture](../Documentation/Architecture/PHASE_06_RECORDING.md) · [Open decisions](PHASE_02_OPEN_DECISIONS_AND_RISKS.md)

### Final backend and migration results

`ruff check .` passed, `ruff format --check .` checked **38** files, and mypy checked **27** source files. `pytest --tb=short` passed **24 of 24** tests with the live test flag and isolated development PostgreSQL and Keycloak running. This included **1 Phase 6 live integration case** for metadata lifecycle, retries, ownership and lecture ancestry. The suite reported the existing Starlette TestClient deprecation warning.

In a disposable database, Alembic upgraded through Phase 5 to `0003_phase6_recordings`, downgraded to `0002_phase5_learning`, and upgraded back to head. `alembic current` confirmed the expected revision and `alembic check` showed no schema drift. The disposable database was removed after verification. Existing development data was preserved by the migration check.

### Final Web result

Typecheck, lint and production build passed. The unit suite passed **2 of 2** tests, and the full Playwright suite passed **8 of 8** in installed Chrome with a synthetic microphone and the live development test accounts. The two recording cases covered microphone permission denial, capture/review, a simulated IndexedDB quota failure and the same-profile account switch. The first full run surfaced a cookie-name collision in an existing assertion. The marker was renamed, and the clean full rerun passed, including the HTTP-only cookie check.

| Account-isolation scenario | Observed result |
| --- | --- |
| A saved a take with metadata registration interrupted | Audio remained playable after reload, with identical WAV bytes. An explicit retry registered the metadata. |
| A signed out while a second tab displayed the recording | The second tab closed its review, removed the recording from view and revoked its previous audio URL. The access check returned 401 while signed out. |
| B signed in through the same browser profile | The access check denied A's lecture with 404. Recording history remained empty in B's own lecture. |
| A signed in again | The original lecture history and review returned, with the same WAV bytes as before logout. |

Verification logs are in ignored `local-data/phase6-final/`, including `backend.log`, `web-test-e2e.log`, `web-build.log` and `android.log`.

### Final Android result

`adb devices -l` returned an empty device list before verification and again after the build. Device model and Android version are unavailable. Zero instrumented or physical-device tests were executed. Actual microphone input, runtime permissions, foreground operation under lock, notification Stop, audible playback, seeking, interruption, recreation, process termination and storage failure remain unverified on hardware.

The project-local JDK 17, Android SDK 36 and Build Tools 35.0.0 built both APKs. `testDebugUnitTest` passed all **10** tests with zero skips or failures. `lintDebug` reported **0 errors and 1 warning** (`UsableSpace`). `assembleDebug` and `assembleDebugAndroidTest` passed. The debug APK's v2 signature verified. The final SHA-256 is `F9C81CEA35F3B55528DF27913EB9E8F86A513C36817DEC6EA6B3D3B1915F1D64`. [Debug APK](../apps/android/app/build/outputs/apk/debug/app-debug.apk)

### Manual Android device checklist

Use a physical test device, a provisioned development account and a disposable lecture. Use your own short test phrase. Keep personal recordings and existing app data intact. Record the model, Android version, observed result, whether committed audio recovered, and relevant log timestamps or sanitized errors for each row.

| Step | What to verify |
| --- | --- |
| Install and sign in | Confirm the device with `adb devices -l`. Start the local development services, run `adb reverse tcp:8088 tcp:8088` and `adb reverse tcp:8000 tcp:8000`, install the debug APK with `adb install -r`, and sign in. Open an owned course and lecture. [Local setup](../Development-Planning/PHASE_04_LOCAL_IDENTITY.md) |
| Record with the microphone | Grant microphone permission, acknowledge the recording permission prompt, start, and speak a short test phrase. Wait for the committed-audio counter. Pause, resume and speak a second phrase so playback can distinguish both sections. |
| Lock and stop | Lock the device during the test take. Check that foreground capture and its notification behave as expected. Use the notification's **Stop** action and open the resulting review. |
| Review and persist | Play and seek through the take. Confirm the phrases are audible and the paused interval adds no recorded audio. Save, leave the lecture, and reopen it to check playback again. |
| Interrupt microphone capture | In a fresh disposable take, wait for committed audio, then trigger a supported call or microphone-route interruption. Record the interruption status and replay the previously committed audio. |
| Recreate and terminate | Recreate the activity during a new take, for example using rotation where supported, and verify capture state. In a separate test take with committed audio, force-stop only the debug app with `adb shell am force-stop com.ailearningcompanion.foundation.debug`. Relaunch and check recovery from the same lecture. |
| Check storage failure where safe | Use a controlled spare device with disposable app data. If a low-space failure can be triggered without affecting personal files, verify the error and recover earlier committed audio. Otherwise record this step as unverified. |

### Files changed during final verification

| Area | Files |
| --- | --- |
| Reports and architecture | `Reports/PHASE_06_COMPLETION_REPORT.md`, `Documentation/Architecture/PHASE_06_RECORDING.md` |
| Web authentication and storage | `apps/web/src/app/auth/[action]/route.ts`, `apps/web/src/lib/accounts.ts`, `apps/web/src/lib/recording/session.ts` (new), `apps/web/src/lib/recording/store.ts` |
| Web lecture recorder | Under `apps/web/src/app/(private)/workspaces/[workspace]/courses/[course]/lectures/[lecture]/`, `page.tsx`, `recorder.tsx`, `recording-actions.ts`, and `recording-access/route.ts` (new) |
| Web browser regression | `apps/web/tests/browser/recording.spec.ts` |
| Android source | Under `apps/android/app/src/main/java/com/ailearningcompanion/foundation/recording/`, `CaptureService.kt` and `RecordingStore.kt` |
| Android instrumentation regression | `apps/android/app/src/androidTest/java/com/ailearningcompanion/foundation/recording/RecordingStoreTest.kt` |

Final verification used the existing local services, fixtures and toolchains. No dependencies were added. The existing documentation index already links to this report and the architecture. Existing work was preserved. No files were staged, committed or pushed, and Phase 7 did not begin.
