# User flows

Status: review draft. Applies to Android and Web; [screens](../UI-UX/SCREEN_SPECIFICATIONS.md) own presentation and [features](FEATURE_SPECIFICATION.md) own behavior.

## Onboarding and guest conversion

1. Select English or Urdu and Student or Professional preference; show that both modes remain available.
2. Choose account sign-in/creation or temporary guest trial. Explain guest expiry and lack of cloud sync before recording.
3. Signed-in user accepts applicable notices, verifies identity, and receives a private workspace. No training opt-in is preselected.
4. Request mic permission at first Record, rather than signup. Decline leaves library usable.
5. Guest stops to review; immediate export, discard or account creation is offered. Account creation explicitly claims temporary buffers into the new private workspace with stable IDs; replay does not duplicate them. Cancel leaves the expiry warning and local export available.

## Create course and capture

1. Dashboard → New course → title, at least one language, optional icon/color → Save.
2. Record → course/lecture number, speech hints, output language, retention and processing options → consent check → Start.
3. Preflight passes; recording starts with visible timer and durable-save status. Pause/resume creates timeline boundaries.
4. Stop → finalize local segments → review playback, errors/gaps, title and target.
5. Save-only keeps audio; Process confirms provider transfer/estimated usage and schedules authorized work. Offline requests show queued, not completed.
6. Internet returns → resume upload from verified parts → job status → generated artifact preview. Retry is idempotent.
7. If interrupted, reopen → recovery card → inspect recovered segments/gaps → review/export/process. Never resume microphone without user action.

## Upload and notes

1. Course → lecture → Add material → select PDF → validation/quarantine → extraction status.
2. Unsupported/encrypted/scanned-only input offers instructions or a later OCR option; no invented extraction success.
3. Choose source set, output language and note forms → estimate → Generate.
4. Preview citations and uncertainty → Save new version or keep candidate. Existing notes remain active until explicit promotion.
5. Edit draft → Save new version. Replace requires confirmation; stale base opens both revisions. Restore creates a new snapshot; delete version previews consequences.
6. Correct unclear transcript text → save revision → dependent artifacts show stale → optional regeneration, never silent replacement.

## Study and AI questions

1. Open lecture chat or course chat; confirm scope chip and authorized source count.
2. Ask question → retrieval → grounded response/citations or insufficient-evidence state.
3. Select timestamp or PDF page; if source was deleted show unavailable without hidden content.
4. Generate flashcards/quiz from selected sources → edit → start review/attempt → show explanation and sources → update personal progress.
5. Offline access serves already downloaded artifacts and drafts; advanced AI requests remain pending until online. Missing local material offers download when connected.

## Professional session

1. Switch mode → workspace → New session → meeting/seminar/conference/workshop, languages and consent.
2. Record or upload supported media through the same durable capture/review contract.
3. Choose transcript retention and minutes/summary/decisions/actions → preview.
4. Correct speaker labels, action owners and dates; unknowns remain unset. Save version and deliberately share with named members. No external assignments occur automatically.

## Collaboration and revoked access

1. Owner → Sharing → named recipient, role and course/lecture scope → preview → invite.
2. Recipient authenticates → accepts unexpired invitation → sees only granted content.
3. Editor changes note offline; concurrent change produces conflict copies at reconnect.
4. Owner revokes access → cancel active scoped jobs, invalidate subsequent URLs/requests and retrieval caches; connected client removes inaccessible cached records.
5. Offline client may retain previously downloaded bytes until reconnect; disclose this limit before sharing. Export copies already delivered cannot be recalled.

## Retention, export, deletion and billing

1. Material menu → storage/retention → remove local copy or delete item. Preview independent retained derivatives and citation consequences.
2. Course/account deletion requires stronger confirmation; pending jobs are cancelled and stale devices cannot resurrect tombstoned data.
3. Export → select authorized scope/formats → asynchronous snapshot → expiring authenticated download. Failed items are listed in manifest.
4. Upgrade/credits → display currency, taxes, renewal/expiry terms and estimate → hosted checkout → pending entitlement until verified webhook. Cancellation preserves data subject to disclosed storage policy.

For proposed expiry windows and legal holds see [lifecycle](../Database-Design/DATA_LIFECYCLE.md). For flows involving quota, permission denial, storage exhaustion or provider outage, retain drafts/media and present a specific recovery action plus a support-safe error ID.
