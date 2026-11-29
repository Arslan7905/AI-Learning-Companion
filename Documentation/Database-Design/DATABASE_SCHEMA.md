# Logical database schema

Status: proposed relational design; no SQL/migrations created. UUID primary keys, UTC timestamps, optimistic integer revisions and explicit workspace ancestry are defaults. [API](../Architecture/API_SPECIFICATION.md) owns wire shapes; [lifecycle](DATA_LIFECYCLE.md) owns retention.

## Entities

| Entity | Important fields and constraints |
| --- | --- |
| users | identity_subject unique with issuer, locale, timezone, output_language, account_state; never store provider password |
| devices / user_sessions | user_id, device public identifier, refresh/session hash, last_seen, revoked_at; unique device/user |
| workspaces / memberships | workspace owner_user_id, kind, revision; membership unique workspace/user, role owner/editor/viewer, state, grant_revision |
| invitations | workspace, recipient identity/email hash where feasible, role, scope, token hash, expires_at, accepted_at; single-use |
| courses | workspace_id, title, language_tags nonempty, icon/color, archived_at, revision |
| lectures | course_id, workspace_id, title, display_number, language_tags, output_language, restricted flag, revision |
| professional_sessions | workspace_id, type, title, display_number, language_tags, output_language, revision |
| course_grants / lecture_grants | principal membership, resource ID, permission, grant_revision; scope must match workspace; restricted lectures require explicit permission |
| materials | workspace_id, lecture_id XOR professional_session_id, kind audio/pdf, storage_state, source_revision, retention_policy, deleted_at; exactly one parent |
| recordings | material_id unique FK, capture_device_id, started_at, duration_ms, manifest_hash, gaps, status, retain_transcript |
| audio_segments | recording_id, ordinal, time_start/end, hash, size, object_ref, codec; unique recording/ordinal; positive time/size; immutable committed bytes |
| upload_sessions / upload_parts | material_id, owner, expires_at, expected_size/hash, status; part number/checksum/verified bytes unique session/part |
| transcripts / transcript_revisions / transcript_segments | recording_id, retained policy; immutable revision text with segment offsets/language/speaker/uncertainty; bounds within media timeline |
| extraction_pages | material_id, source_revision, physical_page, page_label, text/object_ref, method, status; unique material/revision/page |
| note_documents / note_versions | parent scope, title, active_version_id; immutable snapshot body, origin ai/user/restored, parent_version_id, run_id, output_language; active pointer must belong to document |
| source_anchors | material/source revision, page or media time bounds, optional bounding region; anchor type enforces valid fields |
| artifact_citations | note_version/chat_message/study_item reference XOR, source_anchor_id, statement_kind; no dangling unrelated scope |
| processing_jobs / job_stages | requested_by, scope, logical key unique, input snapshot, state, cancellation/deletion epoch; stage key, lease, attempts, prompt/model version, usage |
| source_chunks / embeddings | source type/id/revision, workspace/course/lecture/session, text reference, provenance, index_version; embedding model/dimension unique per chunk/model/index |
| chat_threads / chat_messages | creator, fixed lecture/course/session scope XOR, role, body, model/run, citation metadata, deleted_at |
| study_sets / study_items / study_attempts / card_reviews | source set/version, item type/prompt/answer/citations; attempts and reviews user-scoped with client event UUID unique |
| subscriptions / plan_entitlements | billing account/workspace, provider customer/subscription ID unique, status, effective period, versioned limits |
| usage_reservations / usage_ledger / credit_lots | logical operation unique, reserved/settled/reversed units, pricing version; immutable ledger, balance derived; lots track expiry only if approved |
| payment_events | provider/event ID unique, signature validation result, processing status; restricted raw retention |
| sync_operations / change_events / tombstones | principal/device/operation ID unique, request hash/result, ordered server sequence, entity revision, deleted epoch |
| outbox_events | transaction-created event, state, attempts, next_attempt; publish with idempotent consumer |
| export_jobs / deletion_requests | requester, scope snapshot, status, manifest, expiry; verified confirmation, legal-hold status, purge receipts |
| consent_events / audit_events | actor, purpose/policy version/time, grant/revoke; security action metadata without source content |

Transcript segment text is persisted only when retention is enabled. Transient non-retained text belongs in encrypted expiring processing artifacts, not these retained tables or embeddings. All later features may add tables in their phase; Phase 1 establishes ancestry, identity, media, sync, deletion and job foundations without implementing later AI/billing behavior.

## Relationships

```mermaid
erDiagram
  USER ||--o{ MEMBERSHIP : holds
  WORKSPACE ||--o{ MEMBERSHIP : grants
  WORKSPACE ||--o{ COURSE : contains
  COURSE ||--o{ LECTURE : contains
  WORKSPACE ||--o{ PROFESSIONAL_SESSION : contains
  LECTURE ||--o{ MATERIAL : holds
  PROFESSIONAL_SESSION ||--o{ MATERIAL : holds
  MATERIAL ||--o| RECORDING : specializes
  RECORDING ||--o{ AUDIO_SEGMENT : contains
  RECORDING ||--o| TRANSCRIPT : optionally_retains
  LECTURE ||--o{ NOTE_DOCUMENT : holds
  NOTE_DOCUMENT ||--o{ NOTE_VERSION : preserves
  MATERIAL ||--o{ SOURCE_ANCHOR : identifies
  SOURCE_ANCHOR ||--o{ ARTIFACT_CITATION : supports
```

## Integrity and indexing

Use composite foreign keys including workspace_id to prevent cross-workspace parent references. Centralize effective course/lecture ACL predicates; PostgreSQL row-level security is additional protection, with transaction-scoped principal context and non-owner application role. Connection-pool reset tests are mandatory. Workers apply the same authorization and source-epoch checks as API requests.

Index all FK lookup columns, active parent+updated sequence, workspace/user membership, job state+next_attempt/lease, segment recording+ordinal, changes principal/workspace+sequence and tombstone entity ID. Use partial active-row indexes where measured. Course full-text search and vector indexes must filter authorized scope before exposing candidates. Benchmark pgvector HNSW against exact search and filtered recall; do not assume approximate indexes return enough authorized results. Embedding dimension changes require separate model/index versions.

Default no hard cascading deletion of user content. Deletion workflow records tombstones and schedules explicit derivative/object cleanup; metadata rows required for integrity can retain minimal unavailable-source anchors without text. Financial/security records have separately approved legal retention and must minimize personal data. Account erasure cannot blindly cascade legally retained ledger entries; pseudonymize eligible fields and report exceptions.

Migrations are additive first: nullable fields/backfill/validate before enforcing constraints, versioned clients, backup and restore verification. Never drop source columns in the same rollout that introduces replacements. Local Room/IndexedDB schemas have independent versioned migrations, tested against unsynced data. No migrations are executed at this preparation stage.
