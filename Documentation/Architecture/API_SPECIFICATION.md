# API specification

Status: proposed REST contract, `/v1`, JSON UTF-8. This is documentation, not an implemented OpenAPI contract. Phase 1 must produce the validated OpenAPI artifact before client integration. See [schema](../Database-Design/DATABASE_SCHEMA.md), [sync](OFFLINE_AND_SYNC.md) and [security](../Security-Privacy/SECURITY_AND_PRIVACY.md).

## Conventions and authentication

Resource IDs are UUIDs; times are UTC RFC3339, durations/anchors integer milliseconds, language tags BCP-47. User-facing timezone affects display only. List requests use opaque `cursor`, `limit` default 25, max 100; responses contain `items` and `next_cursor`. Allowlisted filters/sorts only. Success uses 200/201, async commands 202 with job URL, deletion 202 with deletion ID, bodyless completion 204. Errors use `application/problem+json` with type, title, status, code, detail, request_id and field errors; never stacks/provider text or content snippets.

OIDC authorization-code + PKCE for Android; Web uses HttpOnly Secure SameSite session cookies via same-origin proxy, CSRF protection on mutations and no tokens in localStorage. API accepts validated short-lived access tokens; verify issuer, audience, expiry and scopes. Rotate refresh credentials, support device/session revocation. Every resource action checks workspace and scope; possession of an object ID is never authority. Hidden cross-tenant resources return 404. Guest has no cloud persistence credential.

`Idempotency-Key` is mandatory for creation/processing/payment/export commands and sync pushes. Same principal/key/request hash replays result; differing hash → 409. Proposed key retention: 7 days, with permanent domain uniqueness for financial events/logical jobs and operation IDs through the sync horizon. Updates require `If-Match` revision; missing → 428, stale → 412 with current revision and safe conflict metadata. No sensitive payload in URLs.

## Resource catalog

Paths below follow `/v1`; nested collections establish scope. Individual resource endpoints still verify full ancestry. `CRUD` means POST collection, GET collection/item, PATCH item and DELETE item where allowed; all deletions follow lifecycle policy.

| Endpoints | Input/output essentials | Phase and permission |
| --- | --- | --- |
| `GET/PATCH /me`; `GET /me/sessions`; `DELETE /me/sessions/{id}` | locale, timezone, output language; device sessions/revocation | 1 self |
| `POST /me/exports`; `POST /me/deletion-requests`; `GET /deletion-requests/{id}` | scope/formats; step-up proof; operation status | 1 self; expand data types each phase |
| CRUD `/workspaces`, `/workspaces/{id}/courses` | title, mode-independent workspace type; course languages/icon/color | 1 owner/editor; workspace delete owner |
| CRUD `/courses/{id}/lectures`, `/workspaces/{id}/sessions` | title, number; session type/languages/output language | lectures 1; professional 4 |
| `POST /lectures/{id}/recordings` or `/sessions/{id}/recordings`; `GET /recordings/{id}` | client ID, manifest hash, duration, gaps, retention; upload state | 1 lecture; 4 session |
| `POST /materials/uploads`; `GET /uploads/{id}`; `POST /uploads/{id}/parts/sign`; `POST /uploads/{id}/complete`; `DELETE /uploads/{id}` | authorized parent, media kind, MIME, size/hash; restricted URLs, part state; verified final manifest | audio 1; PDF 2 |
| `GET /materials/{id}`; `GET /materials/{id}/download`; `DELETE /materials/{id}` | metadata; short-lived URL only after reauthorization; delete scope/derivative choice | 1+ content role |
| `POST /processing/estimates`; `POST /recordings/{id}/processing-requests`; `POST /lectures/{id}/processing-requests`; `POST /sessions/{id}/processing-requests`; `GET /jobs/{id}`; `POST /jobs/{id}/cancel`; `POST /jobs/{id}/retry` | authorized source revisions, output types/language, retain transcript, transfer acknowledgement; bounded estimate and stage progress/cost; lecture/session paths support mixed PDF/audio | 2 lecture; 4 session; job foundations 1 |
| `GET /recordings/{id}/transcript`; `PATCH /transcripts/{id}`; `DELETE /transcripts/{id}` | segment corrections and base revision; ephemeral text is not exposed after processing expiry | 2 content role |
| `POST /lectures/{id}/notes`; `POST /sessions/{id}/notes`; `GET /notes/{id}`; `PATCH /notes/{id}`; `DELETE /notes/{id}` | title, active version; PATCH title/pointer only | 2 lecture; 4 session; editor |
| `GET/POST /notes/{id}/versions`; `POST /notes/{id}/versions/{vid}/restore`; `DELETE /notes/{id}/versions/{vid}` | immutable body blocks, provenance, base revision, action save/replace with confirmation | 2 editor |
| `POST /lectures/{id}/chat/threads`; `POST /courses/{id}/chat/threads`; `POST /sessions/{id}/chat/threads`; `POST /chat/threads/{id}/messages`; `DELETE /chat/threads/{id}` | scope fixed at creation, question, evidence flags; async job/citations | 3 lecture/course; 4 session |
| `GET /courses/{id}/search`; `GET /courses/{id}/index-status` | query, authorized lecture filters; paged snippets/source revisions | 3 viewer+ |
| `POST /lectures/{id}/study-sets`; `GET/PATCH/DELETE /study-sets/{id}`; `POST /study-sets/{id}/attempts` | card/quiz sources/language, generated items; attempt UUID/answers | 3 editor; attempts self |
| `GET /sync/changes`; `POST /sync/operations`; `POST /sync/snapshots` | cursor; operation batches/base revisions; resync snapshot token | 1 device-scoped |
| `GET/POST /workspaces/{id}/invitations`; `POST /invitations/{id}/accept`; `GET/PATCH/DELETE /workspaces/{id}/members/{uid}`; `PUT /courses/{id}/grants`; `PUT /lectures/{id}/grants` | recipient, role, expiry, restricted scope; grant revision | 4 owner |
| `GET /billing/plans`; `GET /billing/usage`; `POST /billing/checkout-sessions`; `POST /billing/cancellations`; `POST /billing/credit-purchases` | server price ID/currency, usage estimate; hosted checkout link | 4 owner/self |
| `POST /webhooks/payments/{provider}` | signed raw event, unique provider event ID; no client auth substitute | 4 signature + replay protection |
| `GET /admin/operations`; `POST /admin/access-requests` | aggregate operations, time-limited scoped support access | 4 privileged role, audit |

Recordings are audio materials with segment manifests; generic material deletion handles recording/PDF independently. Retention changes use `PATCH /materials/{id}` with allowed policy fields (no binary replacement). `POST /exports` accepts authorized workspace/course/lecture/material selections; `GET /exports/{id}` returns status and expiring authenticated download when complete. All stage and child endpoints reject parents in deletion state.

`GET /workspaces/{id}/trash` lists only authorized recoverable items. `POST /materials/{id}/restore`, `POST /notes/{id}/restore` and `POST /courses/{id}/restore` restore eligible ordinary trash items after parent/access checks; they cannot restore purged data or a deleted account. These differ from note-version restore, which creates a new snapshot inside an active note. Explicit purge uses `POST /deletion-requests` with authorized scope and `purge_now: true`, confirmation and appropriate step-up. Policies never let a client shorten a required legal hold or broaden access.

## Example contract shapes

Illustrative payloads are specifications, not executable application code.

Processing request: `source_revisions: [{material_id, revision}]`, `outputs: [detailed_notes, revision_notes]`, `output_language: ur`, `retain_transcript: false`, `cloud_processing_acknowledged: true`, `estimate_id`. Response: `job_id`, `status: queued`, `reserved_units`, `status_url`. Expired estimate → 409 `estimate_expired`; do not silently increase authorization.

Note version request: `base_note_revision`, `parent_version_id`, `body_blocks`, `action: save_new|replace`, `replace_confirmed`. Replace requires confirmation and matching base; response includes new version ID and note revision. Restore likewise creates a new immutable version.

Sync operation: `operation_id`, `device_id`, `device_sequence`, `entity_type`, `entity_id`, `base_revision`, `dependencies`, `payload`. Batch returns per-operation applied/replayed/conflict/rejected; a child whose parent failed is `dependency_failed`, not falsely applied. Push max 100 operations; media bytes never go in sync JSON. Proposed JSON body cap 1 MiB. Media limits are centralized in lifecycle.

## Errors and asynchronous semantics

| Status/code | Client action |
| --- | --- |
| 400 invalid_request; 422 validation_failed | Correct fields; preserve draft |
| 401 session_expired; 403 permission_denied | Reauthenticate or explain denial; do not auto retry writes |
| 404 not_found; 410 deleted/resync_required | Remove inaccessible cache or full resync; do not recreate UUID |
| 409 conflict/quota_exceeded/idempotency_mismatch | Show conflict/usage action; retain local media |
| 412 revision_mismatch; 428 precondition_required | Fetch revision and explicit conflict resolution |
| 413 too_large; 415 unsupported_media | Supported-size/format guidance |
| 429 rate_limited; 503 temporarily_unavailable | Honor Retry-After with bounded jitter |

Propose signed upload/download URLs ≤5 minutes, one-use export token ≤15 minutes and invitation expiry 7 days. URLs are bearer capabilities until expiry, so sensitive downloads may use an authorization proxy where immediate revocation is required. Retry only safe/idempotent operations. WebSocket loss cannot lose authoritative updates; polling/pull recovers them. Error and endpoint contract tests must cover every permission boundary and stale revision.
