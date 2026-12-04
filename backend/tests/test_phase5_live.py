"""Exercise the learning hierarchy against Phase 4 Keycloak and development PostgreSQL."""

from uuid import uuid4

import httpx
import pytest
from psycopg.errors import ForeignKeyViolation
from test_phase4_live import API, auth, db_connection, developer_native_tokens, fixtures
from test_phase4_live import pytestmark as live_gate

from companion_api.core.config import Settings

pytestmark = live_gate


def key() -> dict[str, str]:
    return {"Idempotency-Key": str(uuid4())}


def revision(row: dict) -> dict[str, str]:
    return {"If-Match": f'"{row["revision"]}"'}


def test_course_and_lecture_crud_and_workspace_isolation() -> None:
    settings = Settings()
    first = developer_native_tokens(settings, *fixtures("TEST"))
    other = developer_native_tokens(settings, *fixtures("OTHER"))
    name = f"Phase 5 اردو {uuid4().hex[:8]}"
    with (
        httpx.Client(
            base_url=API, headers=auth(first["access_token"]), timeout=12, trust_env=False
        ) as owner,
        httpx.Client(
            base_url=API, headers=auth(other["access_token"]), timeout=12, trust_env=False
        ) as outsider,
    ):
        active = owner.get("/v1/me").json()["active_workspace_id"]
        own_scope = f"/v1/workspaces/{active}"
        courses = own_scope + "/courses"
        assert outsider.get(courses).status_code == 404
        assert httpx.get(API + courses, timeout=8, trust_env=False).status_code == 401
        assert (
            owner.post(
                courses, headers=key(), json={"title": name, "language_tags": []}
            ).status_code
            == 422
        )
        assert (
            owner.post(
                courses, headers=key(), json={"title": name, "language_tags": ["ur", "ur"]}
            ).status_code
            == 422
        )
        payload = {
            "title": name,
            "description": "Mixed languages",
            "language_tags": ["ur", "en"],
            "output_language": "en",
            "color": "emerald",
            "icon": "school",
        }
        course_key = key()
        result = owner.post(courses, headers=course_key, json=payload)
        assert result.status_code == 201, result.json()
        course = result.json()
        for field, value in payload.items():
            assert course[field] == value
        assert owner.post(courses, headers=course_key, json=payload).json()["id"] == course["id"]
        assert (
            owner.post(
                courses, headers=course_key, json={**payload, "title": "Different"}
            ).status_code
            == 409
        )
        course_url = courses + "/" + course["id"]
        child_url = course_url + "/lectures"
        assert owner.get(course_url).headers["etag"] == '"1"'
        assert outsider.get(course_url).status_code == 404
        assert (
            outsider.post(
                child_url, headers=key(), json={"title": "Unauthorized", "display_number": 1}
            ).status_code
            == 404
        )
        assert owner.get(courses, params={"q": name}).json()["items"][0]["title"] == name
        missing_course = courses + "/" + str(uuid4())
        assert owner.get(missing_course).status_code == 404

        lecture_body = {
            "title": "Lecture اردو",
            "description": "Outline",
            "display_number": 2,
            "lecture_date": "2026-11-29",
        }
        lecture_key = key()
        response = owner.post(child_url, headers=lecture_key, json=lecture_body)
        assert response.status_code == 201, response.json()
        lecture = response.json()
        assert lecture["language_tags"] == [] and lecture["effective_language_tags"] == ["ur", "en"]
        assert lecture["effective_output_language"] == "en"
        assert (
            owner.post(child_url, headers=lecture_key, json=lecture_body).json()["id"]
            == lecture["id"]
        )
        duplicate = owner.post(
            child_url, headers=key(), json={**lecture_body, "title": "Same number"}
        ).json()
        assert duplicate["id"] != lecture["id"] and duplicate["duplicate_number"]
        lesson_url = child_url + "/" + lecture["id"]
        assert owner.get(lesson_url).json()["duplicate_number"]
        first_page = owner.get(child_url, params={"limit": 1}).json()
        assert first_page["next_cursor"]
        second_page = owner.get(
            child_url, params={"limit": 1, "cursor": first_page["next_cursor"]}
        ).json()
        assert first_page["items"][0]["id"] != second_page["items"][0]["id"]
        assert outsider.get(lesson_url).status_code == 404
        assert (
            outsider.patch(lesson_url, headers=revision(lecture), json=lecture_body).status_code
            == 404
        )
        confirm = {"X-Confirm-Delete": "yes"}
        assert (
            outsider.delete(lesson_url, headers={**revision(lecture), **confirm}).status_code == 404
        )
        assert owner.delete(course_url, headers={**revision(course), **confirm}).status_code == 412
        assert owner.patch(lesson_url, json=lecture_body).status_code == 428
        edits = {
            **lecture_body,
            "title": "Moved first",
            "display_number": 1,
            "language_tags": ["en"],
            "output_language": "ur",
        }
        changed = owner.patch(lesson_url, headers=revision(lecture), json=edits).json()
        assert (
            changed["effective_language_tags"] == ["en"]
            and changed["effective_output_language"] == "ur"
        )
        assert owner.get(child_url).json()["items"][0]["id"] == lecture["id"]
        assert owner.get(child_url, params={"q": "moved"}).json()["items"][0]["id"] == lecture["id"]

        sibling_course = owner.post(
            courses, headers=key(), json={**payload, "title": name + " sibling"}
        ).json()
        wrong_parent = courses + "/" + sibling_course["id"] + "/lectures/" + lecture["id"]
        assert owner.get(wrong_parent).status_code == 404
        assert owner.patch(wrong_parent, headers=revision(changed), json=edits).status_code == 404
        assert (
            owner.delete(wrong_parent, headers={**revision(changed), **confirm}).status_code == 404
        )

        workspace = owner.post("/v1/workspaces", headers=key(), json={"name": name}).json()["id"]
        different_scope = f"/v1/workspaces/{workspace}"
        different_courses = different_scope + "/courses"
        assert owner.get(different_courses + "/" + course["id"]).status_code == 404
        assert owner.post(different_courses, headers=key(), json=payload).status_code == 409
        try:
            assert owner.put(different_scope + "/active").status_code == 200
            own_new = owner.post(different_courses, headers=key(), json=payload)
            assert own_new.status_code == 201
            assert own_new.json()["workspace_id"] == workspace
            assert owner.post(courses, headers=key(), json=payload).status_code == 409
        finally:
            assert owner.put(own_scope + "/active").status_code == 200

        current_course = owner.get(course_url).json()
        with db_connection(settings) as connection, pytest.raises(ForeignKeyViolation):
            connection.execute(
                "UPDATE lectures SET workspace_id=%s WHERE id=%s", (workspace, lecture["id"])
            )

        archive_payload = {**payload, "title": name + " revised", "archived": True}
        archived = owner.patch(
            course_url, headers=revision(current_course), json=archive_payload
        ).json()
        assert archived["archived_at"] and archived["lecture_count"] == 2
        assert owner.get(courses, params={"q": archive_payload["title"]}).json()["items"] == []
        assert (
            owner.get(courses, params={"archived": True, "q": archive_payload["title"]}).json()[
                "items"
            ][0]["id"]
            == course["id"]
        )
        assert owner.get(child_url).status_code == 200
        assert owner.delete(lesson_url, headers=revision(changed)).status_code == 400
        assert owner.get(lesson_url).status_code == 200
        assert owner.delete(lesson_url, headers={**revision(changed), **confirm}).status_code == 204
        assert owner.get(lesson_url).status_code == 404
        assert owner.post(child_url, headers=lecture_key, json=lecture_body).status_code == 409
        assert owner.get(child_url + "/" + duplicate["id"]).status_code == 200
        assert (
            owner.delete(course_url, headers={**revision(archived), **confirm}).status_code == 412
        )
        current_course = owner.get(course_url).json()
        assert current_course["lecture_count"] == 1
        assert (
            owner.delete(course_url, headers={**revision(current_course), **confirm}).status_code
            == 204
        )
        assert owner.get(course_url).status_code == 404
        assert owner.get(child_url + "/" + duplicate["id"]).status_code == 404
        assert owner.post(courses, headers=course_key, json=payload).status_code == 409
        assert owner.get(courses + "/" + sibling_course["id"]).status_code == 200
        with db_connection(settings) as connection:
            assert connection.execute(
                "SELECT deleted_at IS NOT NULL FROM courses WHERE id=%s", (course["id"],)
            ).fetchone() == (True,)
            assert connection.execute(
                "SELECT course_id::text FROM lectures WHERE id=%s", (duplicate["id"],)
            ).fetchone() == (course["id"],)
