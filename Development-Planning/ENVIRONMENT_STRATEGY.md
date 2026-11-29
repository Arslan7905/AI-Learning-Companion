# Environment strategy

Planning only; no services, accounts, containers, cloud resources or deployments created. Follows [architecture](../Documentation/Architecture/SYSTEM_ARCHITECTURE.md), [security](../Documentation/Security-Privacy/SECURITY_AND_PRIVACY.md) and [lifecycle](../Documentation/Database-Design/DATA_LIFECYCLE.md).

| Environment | Purpose/configuration | Data, secrets and access | Deployment considerations |
| --- | --- | --- | --- |
| Local development | Future developer-run clients/API and optional local test dependencies; explicit local configuration | Synthetic/consented fixtures; isolated database/bucket namespace per developer; ignored .env/.local-data; least-privilege local credentials | No shared/production credentials, automatic cloud fallback or current application setup commands; Docker optional until approved local service work |
| Testing | Automated unit/integration/API/E2E/evaluation runs with pinned test settings | Ephemeral isolated databases/buckets/queues per run; short-lived test credentials from CI secret store; no real recordings or production backups by default | Deterministic seeds/reset; sandbox external provider tests explicitly gated, bounded and billed only with approval; retain sanitized results |
| Staging | Production-like release candidate verification, migrations/load/restore/deletion drills | Separate cloud account/project or equivalently strong approved boundary, identities, databases, buckets, queues and keys; approved test/consented data only | Same immutable application version/config schema intended for release with distinct secrets; restricted release team; sandbox payments; provider calls bounded/authorized |
| Production | Real users under approved market/legal/privacy policies | Dedicated identities/keys/data; managed secret storage, audited least privilege and tightly restricted support; no developer-wide source-content access | Approved region/host, backups/PITR, deletion replay, alerts/spend controls, incident/rollback owners and explicit release authorization |

## Separation rules

Never share production database credentials, buckets, Redis namespaces alone as a substitute for security isolation, signing keys or identity clients with nonproduction. Use separate origins/cookie boundaries and identity audiences to avoid accepting a staging token in production. All storage targets must be explicit; missing configuration fails closed. Staging must not silently use a real payment gateway or production AI credential. Developer/test exports and telemetry never include customer sources by default.

External AI may process private content only under approved provider terms and explicit workflow acknowledgement; model training is excluded by default. Tests use mocks for deterministic paths and clearly labeled, consented provider benchmarks separately. Test credentials are still secrets. Logs and crash reports follow content-redaction rules in every environment, not only production.

`.env.example` is a blank, tracked vocabulary proposal; there is no runtime loader/schema yet. A future settings schema validates required fields/environment and rejects dangerous cross-environment targets. Do not place secret material in public Web variables or bake it into Android bundles. Local .env is ignored; staging/production secrets are injected at runtime through approved secret management with rotation and environment-specific access.

## Future release and recovery

Build artifacts must identify commit/dependency versions without containing secrets. Promote the same reviewed immutable artifact where technically applicable; environment-specific endpoints/secrets remain external. Run database changes additively and validate old/new client compatibility before rollout. Rollback cannot assume destructive migration reversal; preserve source media/drafts and use tested restore/corrective migrations. Production backup restoration replays deletion journals before access is reopened. Only approved residency/region locations may receive backups or failover copies.

Use distinct access roles: developer local/test, release operator staging, restricted production deployer, audited support metadata access, and emergency access with expiry/review. Record ownership, access review cadence, incident contacts, restoration evidence and approved retention before launch. Numeric windows/objectives remain canonical in lifecycle/quality documents rather than being redefined here.

## Current readiness

Git and local document/runtime checks are available. Docker client exists but engine is unreachable; no engine was started. Android/JDK/SDK tools were not detected; no installation/SDK licenses or virtualization changes were attempted. Node/Python dependency compatibility is not frozen. These do not block preparation documents, but gate their dependent future builds/tests. See [audit](../Reports/PHASE_01_ENVIRONMENT_AUDIT.md). Cloud regions/vendors, identity, AI and billing remain decisions from the pre-development register; this assignment makes none of those selections.
