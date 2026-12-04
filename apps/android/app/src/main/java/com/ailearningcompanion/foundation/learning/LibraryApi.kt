package com.ailearningcompanion.foundation.learning

import com.ailearningcompanion.foundation.accounts.AccountsApi
import java.net.URLEncoder
import java.time.LocalDate
import org.json.JSONArray
import org.json.JSONObject

internal data class Entry(
    val id: String,
    val title: String,
    val description: String,
    val languages: List<String>,
    val output: String?,
    val revision: Int,
)

internal data class Course(
    val entry: Entry, val count: Int, val archived: Boolean, val icon: String, val color: String,
)

internal data class Lecture(
    val entry: Entry, val number: Int, val date: String?, val duplicate: Boolean,
    val effectiveLanguages: List<String>, val effectiveOutput: String,
)

internal data class LibraryPage<T>(val items: List<T> = emptyList(), val next: String? = null)

internal data class LibraryFilter(val query: String = "", val archived: Boolean = false, val recent: Boolean = false)

internal data class Draft(
    val title: String = "", val description: String = "", val preferred: String = "",
    val extra: String = "", val output: String = "", val number: String = "1", val date: String = "",
    val icon: String = "book", val color: String = "indigo", val archived: Boolean = false,
) {
    fun valid(lecture: Boolean): Boolean {
        val normalized = title.trim()
        val knownLanguages = setOf("", "en", "ur")
        return normalized.isNotEmpty() && normalized.codePointCount(0, normalized.length) <= 120 &&
            description.codePointCount(0, description.length) <= 2000 &&
            preferred in knownLanguages && extra in knownLanguages && output in knownLanguages &&
            (preferred.isEmpty() || extra != preferred) &&
            if (lecture) (number.toIntOrNull() ?: 0) in 1..99999 &&
                (date.isBlank() || runCatching { LocalDate.parse(date.trim()).year in 1..9999 }.getOrDefault(false))
            else preferred.isNotEmpty()
    }

    fun payload(lecture: Boolean, editing: Boolean): JSONObject = JSONObject()
        .put("title", title.trim()).put("description", description.trim())
        .put("language_tags", JSONArray(listOf(preferred, extra).filter(String::isNotEmpty)))
        .put("output_language", output.ifBlank { null } ?: JSONObject.NULL)
        .apply {
            if (lecture) {
                put("display_number", number.toInt())
                put("lecture_date", date.trim().ifBlank { null } ?: JSONObject.NULL)
            } else {
                put("icon", icon).put("color", color)
                if (editing) put("archived", archived)
            }
        }

    companion object {
        fun from(course: Course) = from(course.entry).copy(
            icon = course.icon, color = course.color, archived = course.archived,
        )

        fun from(lecture: Lecture) = from(lecture.entry).copy(
            number = lecture.number.toString(), date = lecture.date.orEmpty(),
        )

        private fun from(entry: Entry) = Draft(
            title = entry.title, description = entry.description, preferred = entry.languages.getOrElse(0) { "" },
            extra = entry.languages.getOrElse(1) { "" }, output = entry.output.orEmpty(),
        )
    }
}

internal fun libraryPath(workspace: String, course: String? = null, lecture: String? = null): String {
    val base = "/v1/workspaces/$workspace/courses"
    val parent = if (course == null) base else "$base/$course"
    return if (lecture == null) parent else "$parent/lectures/$lecture"
}

internal class LibraryApi(private val workspace: String, private val transport: AccountsApi = AccountsApi()) {
    suspend fun courses(token: String, filter: LibraryFilter, cursor: String?) =
        page(transport.request("GET", libraryPath(workspace) +
            query(filter.query, cursor, "archived=${filter.archived}&sort=${if (filter.recent) "recent" else "title"}"), token), ::course)

    suspend fun course(token: String, id: String) =
        course(transport.request("GET", libraryPath(workspace, id), token))

    suspend fun lectures(token: String, course: String, search: String, cursor: String?) =
        page(transport.request("GET", libraryPath(workspace, course) + "/lectures" + query(search, cursor), token), ::lecture)

    suspend fun lecture(token: String, course: String, id: String) =
        lecture(transport.request("GET", libraryPath(workspace, course, id), token))

    suspend fun saveCourse(token: String, value: Draft, old: Course?, key: String?) =
        course(transport.request(if (old == null) "POST" else "PATCH",
            libraryPath(workspace, old?.entry?.id), token, value.payload(false, old != null),
            creationKey = key, revision = old?.entry?.revision))

    suspend fun saveLecture(token: String, course: String, value: Draft, old: Lecture?, key: String?): Lecture {
        val path = if (old == null) libraryPath(workspace, course) + "/lectures"
        else libraryPath(workspace, course, old.entry.id)
        return lecture(transport.request(if (old == null) "POST" else "PATCH", path, token,
            value.payload(true, old != null), creationKey = key, revision = old?.entry?.revision))
    }

    suspend fun delete(token: String, course: String, item: Entry, lecture: Boolean) {
        transport.request("DELETE", libraryPath(workspace, course, item.id.takeIf { lecture }), token,
            revision = item.revision, confirmDelete = true)
    }

    private fun query(text: String, cursor: String?, filters: String = ""): String {
        val parts = listOfNotNull(
            filters.takeIf(String::isNotEmpty),
            text.trim().takeIf(String::isNotEmpty)?.let { "q=" + URLEncoder.encode(it, "UTF-8") },
            cursor?.let { "cursor=" + URLEncoder.encode(it, "UTF-8") },
        )
        return if (parts.isEmpty()) "" else parts.joinToString("&", prefix = "?")
    }

    private fun course(json: JSONObject) = Course(
        entry(json), json.getInt("lecture_count"), !json.isNull("archived_at"),
        json.getString("icon"), json.getString("color"),
    )

    private fun lecture(json: JSONObject) = Lecture(
        entry(json), json.getInt("display_number"), json.nullable("lecture_date"), json.getBoolean("duplicate_number"),
        json.words("effective_language_tags"), json.getString("effective_output_language"),
    )

    private fun entry(json: JSONObject) = Entry(
        json.getString("id"), json.getString("title"), json.getString("description"),
        json.words("language_tags"), json.nullable("output_language"), json.getInt("revision"),
    )

    private fun JSONObject.nullable(name: String) = if (isNull(name)) null else getString(name)

    private fun JSONObject.words(name: String): List<String> {
        val rows = getJSONArray(name)
        return List(rows.length()) { rows.getString(it) }
    }

    private fun <T> page(json: JSONObject, decode: (JSONObject) -> T): LibraryPage<T> {
        val rows = json.getJSONArray("items")
        return LibraryPage(List(rows.length()) { decode(rows.getJSONObject(it)) }, json.nullable("next_cursor"))
    }
}
