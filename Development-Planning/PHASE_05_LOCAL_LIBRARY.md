# Phase 05 development library

The library uses the Phase 4 Keycloak test realm, authenticated FastAPI API and isolated PostgreSQL database. Courses appear under the active private workspace. Web and Android use the same storage. No new provider, dependencies or application permissions are needed. [Phase 05 assignment](../phase5.md) · [Phase 04 test services](PHASE_04_LOCAL_IDENTITY.md)

## Run locally

1. Start the approved local Keycloak and PostgreSQL services using the Phase 4 setup.
2. In `backend`, load the ignored migration-role `DATABASE_URL` into the migration process and run `.\.venv\Scripts\python.exe -m alembic upgrade head`. The new head is `0002_phase5_learning`.
3. Grant the isolated Phase 4 application role `SELECT, INSERT, UPDATE` on `courses` and `lectures`. The app uses logical deletion, so the runtime role can work without SQL `DELETE` permission on these tables. Keep its existing account and workspace grants.
4. Launch the backend and Web app as in Phase 4. Sign in with a provisioned test account and open **Courses**. Use **Workspaces** to switch its context. The Android development build exposes **Courses** under the signed-in Account view.

The new migration creates two tables and leaves the applied account migration intact. Downgrading to `0001_phase4_accounts` drops the library tables. Verify downgrade on a disposable database or before creating any library data you want to keep. Apply upgrades separately from app startup. 
   
## Behavior

| Area | Development behavior |
| --- | --- |
| Course metadata | Title, optional description, ordered English/Urdu language hints, optional output-language override, icon and color. The first language is the preferred course language. |
| Lists | Active and archived courses are separate. Course search uses titles within one authorized workspace. Sort by title or recent update. Course detail lists lecture titles in number order, with a stable UUID tie-breaker. Both collections use cursor pagination. |
| Lecture metadata | Title, optional description and calendar date, user-editable positive number/position and optional language overrides. Duplicate display numbers produce a warning and preserve both items. |
| Inheritance | Empty lecture language tags use the course's current language tags. Lecture output inherits the course override or account output preference. App locale controls interface text independently. |
| Archive and deletion | Archive keeps course and lectures accessible from the archive list. Deletion requires deliberate confirmation and a matching revision. A course deletion hides that course and its lectures from normal access. Lecture deletion leaves its course and siblings accessible. OD-07 still governs recovery, purge and retention timing. |
| Ownership | Existing Phase 4 identity remains the source of account identity. Every call verifies workspace ownership or joins through an owned workspace. The composite lecture foreign key enforces the course and workspace association. A private resource outside the owner's scope returns 404. |

## API

The collection path is `/v1/workspaces/{workspace_id}/courses`. Use `GET` and `POST` on the collection and `GET`, `PATCH`, and `DELETE` on an item. The lecture collection adds `/{course_id}/lectures`, with the same methods on collections and items. `PATCH` submits the editable metadata as a form, including title and applicable language or number fields. To reorder, update the lecture number. Omit a course's archive flag to preserve its current value.

- Creation requires a UUID `Idempotency-Key`. Replaying the same scoped request returns the same item. A changed payload or previously deleted item returns 409.
- Updates and deletes require `If-Match` with the quoted numeric revision, obtained from the item or its `ETag`. A missing value returns 428 and a stale one returns 412. The course revision advances when its lecture count changes, so a deletion confirmation cannot silently include newly added lectures.
- Delete requests additionally require `X-Confirm-Delete: yes`. Responses use the existing problem format and workspace scoping.

[Phase 05 OpenAPI](../contracts/openapi.phase5.json) · [Verification and outstanding checks](../Reports/PHASE_05_COMPLETION_REPORT.md)
