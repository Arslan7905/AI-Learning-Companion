# Testing and quality strategy

Status: proposed acceptance baseline. Targets below are engineering release gates to validate, not guaranteed marketing claims. Phase owners record measured evidence and approve any threshold changes before relaxing a gate. [Requirements](../../Documentation/Product-Blueprint/PRODUCT_REQUIREMENTS.md) supply trace IDs; [phase documents](../DEVELOPMENT_ROADMAP.md) supply scope.

## Verification layers

| Layer | Required coverage/evidence |
| --- | --- |
| Unit | Domain transitions, timeline/gaps, hashes, revision preconditions, effective ACL, quota/ledger math, retention deadlines and language normalization |
| Integration | SQL constraints/migrations/RLS, object multipart/checksums, outbox/Redis loss/reconcile, parser sandbox, OIDC/provider adapters and deletion propagation |
| API/contracts | Schema validation, idempotency/hash mismatch, paging/cursor expiry, 401/403/404, tenant/lecture IDOR, stale revisions, upload signing and job cancellation |
| End-to-end | Onboarding→record→review→sync→notes→citations→export/delete; guest claim; professional/collaboration/payment journeys as delivered |
| Android device | Physical low/mid/high-memory devices; minimum API/current and intervening supported APIs, at least two OEMs; emulator results supplement hardware |
| Web browser | Current and previous stable Chrome/Edge/Firefox; Safari current where available including mobile limitations; indexed storage/quota and supported codecs |
| Offline/sync | Airplane mode, drop per upload part, reorder/duplicate ops, clock skew, revoked access, expired cursor, stale parent deletes and conflicting drafts |
| Recording fault injection | Crash at each file/manifest boundary, process death/reboot/force stop, calls/route changes/lock/power/thermal/space/permission issues, corrupted tail |
| AI/ASR | Bilingual human-reviewed source fixtures; WER/CER/code-switch cohorts, uncertainty, citation support, groundedness, teacher versus AI distinction |
| PDF/visual | Digital text, tables, Urdu, rotated pages, corrupt/encrypted/scanned/oversized files, decompression bombs; visual/OCR/equation fixtures in Phase 5 |
| Security | Dependency/secret/static/dynamic scans, prompt injection, SQL/XSS/CSRF/SSRF, sandbox escape, token revoke, tenant filtering and signed-URL leakage |
| Performance | Upload resume, recording battery/space, queue saturation, slow networks, permission-filtered retrieval, metering and cloud spend |
| Accessibility | Keyboard/screen reader/TalkBack, 200% text, RTL/mixed scripts, contrast, reduced motion and status announcements |

## Priority release gates

1. Recording: checksum-identical recovery of every committed segment across all supported injected failures. Proposed Android uncommitted exposure ≤5 seconds under normal storage; report measured tail loss and any codec boundary gap, never hide it. Run 30-minute, 2-hour and proposed 4-hour maximum captures, including locked-screen physical devices. Any unexplained committed-audio loss blocks release.
2. Sync/data: replay each operation and completion at least 3 times with one logical result/charge; randomized drop/reorder/conflict scenarios converge with no silent note loss or resurrection. Verify export checksums and cross-version migrations with unsynced drafts.
3. Privacy: zero unauthorized rows/snippets/anchors/download grants in adversarial tenant/course/restricted-lecture fixtures, including connection-pool reuse and job completion after revoke. Zero private content in standard logs. Independent deletion removes active indexes/caches and meets lifecycle targets; backup restore does not resurrect deleted content.
4. AI beta proposal: ≥100 consented audio clips, at least 30 each English and Urdu plus 30 code-switched, and ≥50 lecture/document question sets; publish cohort composition/limitations. Initial clean-speech WER candidate thresholds ≤20% English and ≤30% Urdu, code-switch ≤35%; measure CER and domain-term errors separately. Noisy cohorts reported separately; failure cannot be concealed in an overall average. Product may approve capability warnings or improvement work, never silently invent a passed score.
5. Retrieval/generation: ≥90% recall@8 on annotated answerable questions; ≥95% sampled cited claims supported, ≥90% factual sourced claims with citations, 100% tested nonexistent/out-of-range anchors rejected. Include unanswerable/conflicting questions and prompt injection; any severe fabricated decision/action attribution or unauthorized evidence is a blocker. Human bilingual adjudication resolves grading uncertainty.
6. PDF: on a reviewed ≥30-file digital-text corpus, ≥98% nonblank ground-truth text pages produce page-anchored text or explicit failure; no silent omission of failed pages. Scanned-only files show unsupported/OCR-needed state until a tested OCR path ships.
7. Accessibility: all primary journeys keyboard/TalkBack accessible, normal text contrast ≥4.5:1 and 200% text without lost controls. Critical stop/save/recovery controls must remain reachable.
8. Security: no unresolved critical/high exploitable findings. Verified session revoke, least privilege, dependency/license review and legal/provider approvals precede public use.

## Proposed performance and operations targets

Measure on a named baseline device/network and reproducible dataset. API metadata p95 ≤500ms excluding external identity/AI and bulk bytes at initial load of 100 concurrent active users; document exact mix before test. Record-start UI response ≤1 second after permission/preflight on baseline Android, without claiming actual mic capture before successful start. Local audio commit latency and gaps are measured independently. Cloud processing reports queue/stage time and cost rather than a universal completion guarantee. Test worker saturation/backpressure with a 10× queued-work burst and ensure API/capture remain usable.

Proposed post-launch availability target 99.5% monthly for metadata API, database RPO ≤15 minutes and service RTO ≤4 hours subject to budget/host approval. These do not cover unsynced local media and are not contractual SLAs. Run database/object/deletion-journal restore drill before production and after material recovery changes. Alert on recording commit failures, queue age, spend cap, deletion lag, auth anomalies and backup failure.

## Evidence and completion

Use synthetic or explicitly consented fixtures, never production recordings copied into test by default. Keep versioned test IDs, anonymized provenance and expected outputs. Separate deterministic mocks from real-device/provider measurements. CI must run relevant unit/integration/contract checks; device/AI evaluations may be release jobs with retained evidence. Do not use coverage percentage as a substitute for failure scenarios. Record passed, failed, not run and blocked distinctly. Every phase maps PR IDs to actual evidence and leaves no mandatory unchecked gate in its definition of done.

No application tests were run during documentation preparation because no implementation exists. Documentation checks are reported separately in [pre-development report](../../PRE_DEVELOPMENT_REPORT.md).
