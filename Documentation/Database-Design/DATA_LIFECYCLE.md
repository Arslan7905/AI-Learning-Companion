# Data lifecycle

Status: proposed operational policies for review, not finalized legal retention. This document is the sole numeric retention authority. Applies to every derivative, cache, object version, embedding and provider copy. [Security](../Security-Privacy/SECURITY_AND_PRIVACY.md) owns legal/vendor gates.

## Policy register

| Data | Proposed default | Deletion/recovery behavior |
| --- | --- | --- |
| Signed-in local audio/drafts | Keep until deliberate local removal or disclosed storage policy; never auto-remove sole unsynced copy | Local removal confirms verified cloud copy or warns of sole-copy loss |
| Guest recovery buffers | Until export/discard/account claim, max 24 hours; cleanup on next available execution | No cloud upload; warn at capture/review; OS may clear sooner |
| Cloud audio/PDF/notes/retained transcript | Retain until user deletion; policy changes require notice | Independent item controls and explicit derivative purge option |
| Non-retained transcript and transient processing files | Delete immediately after successful downstream stages, maximum 24 hours after creation even on failure | No transcript vectors; checkpoint expires and reprocessing may need audio again; provider must satisfy window |
| Trash | Up to 30 days for user-deleted ordinary materials, excluded from retrieval immediately | Restore only if parent/account/access still active; user can request purge sooner |
| Account deletion | Disable access and dispatch immediately; live-system purge target within 30 days | No ordinary trash restoration; verified cancellation before irreversible purge only if supported and disclosed |
| Live derivative purge | Inaccessibility immediate at server authorization layer; physical live cleanup target within 24 hours | Includes indexes, snippets, caches and source copies; monitor lag and failures |
| Backups | Rolling maximum 35 days, encrypted/access restricted | Deletions reapplied before restored service becomes available; no selective restore into active access |
| Export objects | Delete within 24 hours of completion | Authenticated one-use token max 15 minutes; regenerate after expiry |
| Unfinished upload parts | Expire after 7 days inactivity | Keep client original; restart a new verified upload session |
| Sync tombstones/operation history | At least 90 days; devices inactive beyond 90 days require full resync | Minimal deleted ID/epoch registry prevents UUID resurrection beyond detailed-history expiry |
| Idempotency transport keys | 7 days | Domain operation/job/financial uniqueness outlives transport key |
| Privacy-minimized operational logs | 30 days | No raw audio, transcript, document, prompts, tokens or signed URLs |
| Security audit / financial / consent records | Legal/business retention schedule unresolved | Before launch approve purpose, duration, access and pseudonymization; never unlimited by default |

These are targets subject to approval and contractual fit. Ordinary backup expiry is distinct from live erasure. Vendor inability to delete transient content within the proposed window blocks that provider unless the policy is explicitly reviewed and changed. Legal holds are restricted, documented exceptions; inform users as legally permitted, do not silently retain all data.

## Creation, processing and versions

Creation assigns immutable IDs and source revision hashes; commit local audio before uploading. Cloud completion verifies bytes before declaring availability. Each processing run pins source revisions and records derived-artifact relationships. User corrections create revisions; stale artifacts get a visible badge and optional regeneration. Generation never modifies the active note implicitly. Replacing/restoring creates an immutable new snapshot; intentional user deletion may remove any version including the original AI output after confirmation.

Audio, transcript, notes, PDFs and study artifacts have independent controls. Deleting transcript purges its retained text, correction revisions, searchable chunks and vectors; existing notes remain unless selected for deletion. Audio timestamp references can remain usable if audio survives. If audio is deleted, minimal source ID/time anchor can display unavailable without preserving transcript text. PDF deletion removes its extracted text and vectors, while saved notes may retain user-visible cited quotations. Explain these derivative effects before deletion and offer “delete derived artifacts too.” Never keep hidden source text under a citation after source purge.

## Delete, restore and synchronization

1. Reauthorize scope and obtain appropriate confirmation/step-up for destructive parent/account actions.
2. Transactionally mark deletion epoch, cancel pending jobs, publish tombstone and deny new reads/download issuance/retrieval. Already issued short-lived object URLs may remain valid until expiry; use proxy/object revocation for stricter scopes.
3. Invalidate source/index/grant caches and remove searchable content immediately. Trash is accessible only through explicit restore UI, not chat.
4. Traverse declared derivatives and objects; apply user's independent/derivative-purge choice. Purge transient content on its shorter clock even if a job fails.
5. Retry failed cleanup with receipts and alerts. Track provider deletion acknowledgements and exceptions. Do not call deletion complete while required live copies remain.
6. Sync tombstones to devices. Offline caches cannot be erased remotely while disconnected; clear on reconnect/revocation. Lost devices and exported copies are disclosed limits.
7. Backup restore replays deletion journal before opening traffic. Minimal deletion registry cannot contain source content.

Restore during ordinary trash window returns only authorized, non-purged material. A deleted parent must be restored explicitly first; stale client operations cannot restore either. Rebuild retrieval indexes from surviving sources, never from old embeddings containing erased content.

## Export and ownership

Export at account, workspace, course, lecture/session or selected-material scope. Snapshot authorization/source revisions at creation and recheck at download. Bundle selected audio/PDF originals, UTF-8 Markdown and sanitized HTML notes, JSON metadata/transcripts/study items, versions, languages, timestamps, anchors and manifest checksums. Flag inaccessible/deleted/missing sources and extraction limits. Do not include other members' private review history, secrets or provider credentials. Exports are async, size-bounded streams/parts with progress and cancellation. Export failure does not delete originals.

Proposed operational media caps: 4-hour/1-GiB recording per capture (warn before stopping safely), 100-MiB/500-page PDF. Local low-storage handling can stop earlier. These are safety defaults, separate from commercial limits; verify real encoders, mobile memory and parser behavior before release. Changing them requires cost/performance evidence and synchronized API/UI updates.
