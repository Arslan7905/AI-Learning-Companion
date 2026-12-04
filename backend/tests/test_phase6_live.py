"""Recording metadata checks against the isolated development realm and PostgreSQL."""

from uuid import uuid4

import httpx
from test_phase4_live import API, auth, developer_native_tokens, fixtures
from test_phase4_live import pytestmark as live_gate

from companion_api.core.config import Settings

pytestmark = live_gate


def test_recording_metadata_lifecycle() -> None:
    settings = Settings()
    first = developer_native_tokens(settings, *fixtures("TEST"))
    other = developer_native_tokens(settings, *fixtures("OTHER"))
    with (
        httpx.Client(base_url=API, headers=auth(first["access_token"]), timeout=12) as owner,
        httpx.Client(base_url=API, headers=auth(other["access_token"]), timeout=12) as outsider,
    ):
        workspace = owner.get("/v1/me").json()["active_workspace_id"]
        courses = f"/v1/workspaces/{workspace}/courses"
        course = owner.post(
            courses,
            headers={"Idempotency-Key": str(uuid4())},
            json={"title": "Recording fixture", "language_tags": ["en"]},
        ).json()
        lectures = f"{courses}/{course['id']}/lectures"
        lecture = owner.post(
            lectures,
            headers={"Idempotency-Key": str(uuid4())},
            json={"title": "Recording fixture", "display_number": 1},
        ).json()
        path = f"{lectures}/{lecture['id']}/recordings"
        payload = {
            "id": str(uuid4()),
            "title": "Fixture",
            "started_at": "2026-11-30T00:00:00Z",
            "ended_at": "2026-11-30T00:00:02Z",
            "duration_ms": 2000,
            "sample_rate": 48000,
            "origin": "web",
            "status": "recovered",
            "retain_transcript": False,
        }
        assert owner.post(path, json={**payload, "duration_ms": 0}).status_code == 422
        assert owner.post(path, json={**payload, "status": "capturing"}).status_code == 422
        assert owner.post(path, json={**payload, "path": "not accepted"}).status_code == 422
        assert (
            owner.post(lectures + "/" + str(uuid4()) + "/recordings", json=payload).status_code
            == 404
        )
        assert outsider.post(path, json=payload).status_code == 404
        created = owner.post(path, json=payload)
        assert created.status_code == 201
        assert created.json()["audio_storage"] == "device_only"
        assert created.json()["retain_transcript"] is False
        assert owner.post(path, json=payload).json()["id"] == payload["id"]
        assert owner.post(path, json={**payload, "title": "Changed payload"}).status_code == 409
        item = path + "/" + payload["id"]
        assert outsider.get(path).status_code == 404
        assert outsider.get(item).status_code == 404
        assert outsider.patch(item, json={"title": "Forbidden"}).status_code == 404
        assert outsider.delete(item).status_code == 404
        assert owner.get(path).json()["items"][0]["id"] == payload["id"]
        etag = owner.get(item).headers["ETag"]
        assert owner.patch(item, json={"title": "Missing revision"}).status_code == 428
        assert (
            owner.patch(item, headers={"If-Match": etag}, json={"title": "Renamed"}).status_code
            == 200
        )
        assert (
            owner.delete(item, headers={"If-Match": etag, "X-Confirm-Delete": "yes"}).status_code
            == 412
        )
        updated = owner.get(item)
        assert updated.json()["title"] == "Renamed"
        revision = {"If-Match": updated.headers["ETag"]}
        assert owner.delete(item, headers=revision).status_code == 400
        assert (
            owner.delete(item, headers={**revision, "X-Confirm-Delete": "yes"}).status_code == 204
        )
        assert owner.post(path, json=payload).status_code == 409
        assert owner.get(path).json()["items"] == []
