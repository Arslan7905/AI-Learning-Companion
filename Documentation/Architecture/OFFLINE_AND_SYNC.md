# Offline, recording and synchronization

Status: proposed engineering contract. PR-10/11 reliability is a release gate. See [lifecycle](../Database-Design/DATA_LIFECYCLE.md) for canonical windows and [API](API_SPECIFICATION.md) for transport.

## Local stores and capabilities

Android uses Room for manifests, drafts, outbox, checkpoints and sync cursors; audio uses app-private encrypted files, not database blobs. Atomic file finalize plus transactional manifest entry marks a segment committed. Keystore-protected keys and explicit backup exclusions protect media; secure logout/account switching isolates stores. IndexedDB stores Web metadata, blobs and drafts; request persistent storage where available and display quota/eviction limitations. Service workers may cache the application shell, never authenticated responses without deliberate partitioning and purge rules.

Signed-in users can record, replay local audio, edit downloaded notes and queue metadata changes offline. On-device ASR/basic processing are capability dependent; local generative help is optional. Advanced cloud AI, new sharing, billing and server-confirmed deletion require connectivity. Guest buffering is temporary and expires per lifecycle; account creation is necessary for durable library saving and synchronization.

## Durable capture and failure handling

Propose independently decodable 5-second Android segments with flush/finalize/manifest commit after each; benchmark battery/storage and boundary gaps before freezing codec/segment size. Candidate AAC-LC mono capture preserves input sample metadata; ASR conversion is a derived artifact, never overwrites originals. Codec restart can produce gaps: measure and expose them; do not promise lossless boundaries without device evidence. A single container with periodic callbacks is insufficient if fragments require a missing header.

Capture runs in a user-started foreground microphone service while permitted. WorkManager handles deferred transfer/reconciliation, not microphone recording. Android while-in-use restrictions constrain starting mic services from background; start from visible user action, declare correct permissions/type and maintain required notification. Validate calls, audio-focus changes, wired/Bluetooth routes, lock screen, power saving, thermal limits, OEM task termination, low storage and permission revocation. Mark discontinuities rather than faking continuous audio. [Official restrictions](https://developer.android.com/develop/background-work/services/fgs/restrictions-bg-start).

On restart scan committed manifests and temporary files, verify checksum/duration, salvage decodable tails, quarantine corrupt fragments and show recovered-review. Never discard verified segments when finalization fails. A force stop, device failure or storage exhaustion can prevent capture/commit; the recovery promise covers committed data under tested conditions, not all physical failures. Propose ≤5 seconds normal uncommitted Android exposure, measured as a test target.

Web uses MediaRecorder only after supported MIME/permission/storage checks. Data callbacks may be delayed and individual chunks need not be playable; preserve codec initialization and ordered chunks, test reconstruction after tab crash. Page suspension, close, eviction and OS termination limit durability/background recording. Warn visibly and offer Android for long unattended capture. No automatic reliable Web background mic claim. See [W3C recording specification](https://www.w3.org/TR/mediastream-recording/).

## Sync protocol

1. Generate random UUIDs locally; assign device ID and monotonic device operation sequence. Account/workspace IDs come from authenticated ownership, never blindly trusted client fields.
2. Persist local change and outbox atomically. Each operation has operation UUID, entity ID, base server revision, payload hash and dependency IDs. Send in parent-before-child order with exponential backoff/jitter; manual retry remains available.
3. Server authorizes, applies version preconditions and records operation result plus change event in one transaction. Replayed operation UUID with same hash returns original result; different hash returns conflict. Server-side entity IDs/revisions prevent duplicate creations even after operation-key expiry.
4. Media upload creates a scoped upload session. Ask server for verified parts, send missing parts with checksums, finalize manifest, then server checks size/checksum/ownership. Mark synced only after verified completion. Expired signed URLs renew the session; never recapture audio.
5. Pull ordered changes using opaque account/device-scoped cursor and page limit. Atomically apply page and persist next cursor. A server-issued workspace change sequence is ordered; timestamps alone cannot order changes.
6. Tombstones defeat stale updates. Unknown/expired cursor returns `resync_required`; perform full authorized snapshot before replaying pending writes. Client cannot resurrect a deleted UUID. Proposed tombstone horizon is in lifecycle.
7. Reconcile queued/leased jobs when online. SQL job ledger is durable truth; request-key/source-revision deduplication prevents duplicate outputs and ledger charges.

## Conflict rules

| Data | Resolution |
| --- | --- |
| Note body/transcript correction | Keep both revisions; user merges or chooses; preserve losing copy |
| Scalar title/language/settings | Compare base revision; show both values on conflict; no silent overwrite |
| Media | Immutable IDs/checksums; differing bytes use a new material ID |
| Membership, billing, retention policy | Server-authoritative; offline client records request, cannot grant access |
| Delete versus edit | Tombstone wins; offer explicit copy into new authorized entity only after review |
| Quiz attempts/personal reviews | Append-only client attempt UUIDs; deduplicate; recompute derived progress |

Never use device wall-clock time as conflict authority. Show pending, uploading, verifying, synced, failed, conflict and deleted states separately. Quota exhaustion pauses upload/processing without removing local audio. Wi-Fi-only preference is respected; guest buffers never auto-upload.

## Recovery evidence

Fault tests must cover crash before/after segment commit, database/file mismatch, duplicate operations, reordered pages, network drop per part, expired links, revoked access during generation, deleted parent with stale device, queue loss and restore from backups. Success means checksum-identical committed audio and no unauthorized resurrection, not merely a green status badge. [Quality strategy](../../Development-Planning/Testing-Strategy/TESTING_AND_QUALITY.md) defines gates.
