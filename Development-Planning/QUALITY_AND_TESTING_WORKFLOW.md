# Quality and testing workflow

This operational supplement tells future phases how to use the existing [testing and quality strategy](Testing-Strategy/TESTING_AND_QUALITY.md). That document remains authoritative for test targets; no second competing test framework, threshold list or CI system is introduced here. Current [phase1.md](../phase1.md) requires environment/configuration validation, not application implementation or a test harness.

## Per-phase evidence workflow

Before coding, map each approved phase requirement to measurable acceptance, relevant test layer, fixture/device/environment, expected result and evidence owner. Preserve requirement IDs where available. Confirm baseline and new tests distinguish regression, mocks and real integrations. Choose test libraries only with the component/toolchain decision; no testing dependency was installed in preparation.

| Layer | Required future evidence |
| --- | --- |
| Unit | Deterministic domain/state/ACL/revision/metering/timeline tests; name boundary and failure cases, not only happy paths |
| Integration | Real approved database/object/queue contracts, outbox/retry/recovery, parser/provider adapter boundaries; mocks labeled |
| API | Valid/invalid payloads, auth/tenant/lecture isolation, idempotency, revisions, paging, signing and deletion races |
| Database | Constraints, transaction rollback, migrations on representative old versions and unsynced clients, backup/restore/deletion replay; no destructive production testing |
| End-to-end | Assigned user journeys, preserved drafts/media, failure actions and cross-client behavior with explicit expected outcomes |
| Android device | Real named devices/OS/OEMs, low space/permissions, lock/power/calls/routes, crash/force-stop/recovery; emulator-only results insufficient for hardware reliability |
| Web browser | Named supported browser/OS versions, capture codecs, IndexedDB/quota/eviction and suspension limits; keyboard/RTL/accessibility |
| Recording reliability | Checksums/manifests of committed segments before/after injected failures, tail-loss/gap measurement and maximum-duration captures |
| Offline/sync | Drops, retries/reordering/replays, stale cursors/deletes/revoked grants, conflict copies and cross-platform convergence |
| AI/ASR/PDF | Consented versioned bilingual/cohort fixtures, model/prompt/source versions, WER/CER, extraction coverage, citations/groundedness/retrieval and human adjudication |
| Security/privacy | Secret/dependency/license review, injection/IDOR/CSRF/XSS, access revocation, secure logs and retention/export/purge evidence |
| Performance | Named hardware/network/load/data mix, latency/queue/battery/storage and cost; compare measured results with approved targets |

Accessibility and English/Urdu coverage apply to relevant UI releases. Production privacy/recovery gates cannot be replaced with screenshot demos or a high code-coverage percentage.

## Execution and failure handling

Run appropriate fast checks during increments, then phase-required integration/E2E/device/provider checks before handoff. Record exact commands and exit codes; for hardware/provider runs record device/OS, dataset, model, prompt and environment versions, measurement and artifact location. Do not copy secrets/content into evidence. A passed mock is not a real provider result; a CLI --version is not a working Docker engine or an Android build.

On failure, preserve evidence and drafts/media, identify cause, correct within approved scope, then rerun affected checks. Report unrelated baseline failures separately. Do not disable, weaken or omit mandatory tests to obtain a passing report. If a tool/device/credential/approval is unavailable, mark the dependent test **unverified**, explain why and the next action. Never claim tests passed unless executed.

## Completion decision

- **COMPLETED:** all current-scope required deliverables and checks verified; explicitly deferred future dependencies remain clearly separated.
- **PARTIALLY COMPLETED:** required current-scope work/checks remain incomplete or unverified; identify impact and next action.
- **BLOCKED:** a critical condition prevents meaningful completion; identify what must change.

Each report includes completed tasks, created/modified files, introduced technologies/dependencies, actual checks/results, known problems, unresolved decisions, postponed work and no-next-phase confirmation. Phase success requires acceptance evidence and review, not the existence of code. Stop after handoff for user approval; a passing report does not authorize later work.

## Preparation-phase validation

Check pre-existing file hashes unchanged; required new files exist; local Markdown links resolve; templates contain no real secrets; Git root/main/no remote/no commit/no staging; positive and negative ignore examples; EditorConfig syntax/conventions; no application modules/manifests/migrations/services; actual installed tool versions and failures documented. These are checks performed through existing CLI/Python, not an application testing system. Device/application/AI/performance tests are intentionally not executed because nothing is implemented or provisioned.
