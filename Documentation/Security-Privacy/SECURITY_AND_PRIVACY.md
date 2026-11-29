# Security and privacy

Status: proposed control baseline; legal applicability and launch jurisdictions require qualified review. This is a design, not a compliance certification. Implements PR-09,12–14; [lifecycle](../Database-Design/DATA_LIFECYCLE.md) owns retention windows.

## Trust boundaries and threats

Protected assets: audio, source text/PDFs, notes, identity, membership, tokens, encryption keys and financial events. Threat actors include unauthenticated attackers, malicious collaborators, compromised clients/devices, injected documents, compromised dependencies and excessive internal access. Crossings: device→API, API→database/object store, worker→provider, payment→webhook and support→user metadata.

| Threat | Required control and verification |
| --- | --- |
| Cross-tenant/lecture disclosure | Central ancestry/grant authorization, row-level security defense, filtered retrieval, negative IDOR tests including citations/exports/jobs |
| Stolen session | OIDC PKCE, short-lived access, refresh rotation/revocation, HttpOnly Web cookies, Android protected token store, step-up for account deletion/billing changes |
| CSRF/XSS | SameSite cookies plus CSRF tokens/origin validation; strict CSP; sanitize rendered notes/HTML/PDF text; never execute model output |
| Upload malware/parser exploit | MIME sniffing, size/page/decompression caps, quarantine, malware scanning, isolated parser with no outbound network and bounded CPU/memory/time |
| Source prompt injection | Treat evidence as data; no source-driven tool use; structured output validation; adversarial retrieval fixtures |
| Signed URL leakage | Private buckets, short expiry, scoped keys, redact logs; proxy when immediate authorization is necessary |
| Queue replay/cost abuse | Idempotency, stage leases, durable reservations/ledger, rate/concurrency limits and budget circuit breakers |
| Lost device/cache | App-private encrypted Android storage, protected keys, account separation, remote session revoke and reconnect cleanup; browser protection is limited by active origin/device compromise |
| Insider/provider misuse | Least privilege, approved processors, no-training defaults, audited time-limited support access and consent controls |
| Backup resurrection | Deletion journal replay and restore drills before traffic |

## Identity and permission model

Managed OIDC preferred; vendor decision precedes real accounts. Validate issuer/audience/expiry, rotate sessions and offer MFA through provider capability. Never implement ad hoc cryptography or store passwords unnecessarily. Account enumeration and reset abuse protections must be tested. Service credentials use least privilege and separate rotation; no application uses database owner credentials.

| Operation | Owner | Editor within grant | Viewer within grant |
| --- | --- | --- | --- |
| Read/download/export permitted content | Yes | Yes | Yes; explicit sharing preview discloses export capability |
| Create/edit/regenerate permitted content | Yes | Yes | No |
| Delete content/versions in granted scope | Yes | Yes with confirmation | No |
| Invite/change grants/billing/delete workspace | Yes | No | No |
| Personal attempts/chat history | Own records; no automatic access to others' private records | Own | Own |

Owner must always exist; ownership transfer requires acceptance before removing the last owner. Workspace access is necessary but not sufficient: course grants and restricted-lecture grants apply. Private workspaces are owner-only. New grants cannot broaden access implicitly through course chat. Every job checks actor rights when queued, dispatched and published. Worker credentials do not bypass user scope. Removal denies future server access immediately, but cannot recall exported/offline copies already delivered.

## Encryption and secrets

TLS 1.2 minimum with modern TLS 1.3 preferred. Managed encryption at rest for database, backups and objects with key rotation and restricted KMS roles. Android app-private files encrypted using reviewed platform primitives and Keystore-protected key wrapping; Room encryption choice must undergo library/migration review rather than assuming Room encrypts itself. Browser IndexedDB has no independent hardware-backed encryption guarantee; minimize cached content and clearly describe shared-device risk. Cloud AI requires server-readable content; do not market end-to-end encryption. Secrets are supplied through environment configuration backed by secret management, never committed, logged or sent to clients.

## AI privacy and consent

Default excludes recordings/documents and derived private content from model training. Provider selection must verify contractual and product settings, retention, subprocessors, region and deletion support; an internal toggle cannot enforce a vendor promise by itself. Do not ship improvement opt-in until purpose, eligible content, withdrawal, data lineage, retention and vendor terms are approved. Consent must be explicit, separate, unbundled, versioned and revocable for future use; explain inability to untrain a previously trained model where relevant. Never retroactively infer consent from continued use.

Show recording notice/acknowledgement before capture. It records a user's acknowledgement, not proof all participants legally consented. Support visible recording status and professional policy guidance. International recording, workplace, education and copyright requirements vary; legal review determines market-specific notices and permitted uses. Do not claim a universal one-party/all-party rule.

International launch review must cover controller/processor roles, legal basis, data subject rights, sensitive information, children's data, transfers, processor agreements, breach response, retention and residency. [European Commission guidance](https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en) provides the GDPR starting point; [FTC children's privacy guidance](https://www.ftc.gov/business-guidance/privacy-security/childrens-privacy) addresses US COPPA. Applicability depends on users/operations; these sources do not establish global compliance. Recommend adult-only early beta pending explicit product/legal approval; do not silently exclude future younger students from scope.

## Operations and release controls

Audit role changes, privileged access, exports/deletions, consent and billing without document text. Logs exclude prompts, transcripts, keys, tokens, payment details and signed URLs. Incident runbook must identify triage owner, containment/revocation, evidence preservation, processor escalation, affected-data analysis and jurisdiction-specific notification review. Financial transactions use hosted checkout; do not store card data. Dependency scanning, secret scanning, parser sandbox tests, tenant isolation and restore drills are launch gates. Security exceptions need owner, expiry and compensating controls; unresolved critical/high exploitable flaws block release. See [quality](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md).
