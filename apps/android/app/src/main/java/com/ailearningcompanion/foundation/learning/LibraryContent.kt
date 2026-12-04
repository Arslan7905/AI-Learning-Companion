package com.ailearningcompanion.foundation.learning

import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.Button
import androidx.compose.material3.Checkbox
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.pluralStringResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.dp
import com.ailearningcompanion.foundation.R
import com.ailearningcompanion.foundation.accounts.AccountViewModel
import com.ailearningcompanion.foundation.accounts.ApiFailure
import com.ailearningcompanion.foundation.accounts.Workspace
import com.ailearningcompanion.foundation.recording.RecordingPanel
import com.ailearningcompanion.foundation.recording.RecordingTarget
import java.util.UUID
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch

private sealed interface Screen {
    data class Courses(val page: LibraryPage<Course>, val cursor: String?) : Screen
    data class Lectures(val course: Course, val page: LibraryPage<Lecture>, val cursor: String?) : Screen
    data class Detail(val course: Course, val lecture: Lecture) : Screen
}

internal fun libraryError(status: Int?) = when (status) {
    404 -> R.string.library_missing
    409 -> R.string.library_conflict
    412, 428 -> R.string.library_stale
    400, 422 -> R.string.library_invalid
    else -> R.string.library_unavailable
}

@Composable
internal fun LibraryContent(model: AccountViewModel, owner: String, workspace: Workspace, back: () -> Unit) {
    val api = remember(workspace.id) { LibraryApi(workspace.id) }
    val scope = rememberCoroutineScope()
    var screen by remember(workspace.id) { mutableStateOf<Screen?>(null) }
    var filter by remember(workspace.id) { mutableStateOf(LibraryFilter()) }
    var lectureSearch by remember(workspace.id) { mutableStateOf("") }
    var busy by remember(workspace.id) { mutableStateOf(false) }
    var error by remember(workspace.id) { mutableStateOf<Int?>(null) }
    var success by remember(workspace.id) { mutableStateOf<Int?>(null) }
    var lastRead by remember(workspace.id) { mutableStateOf<suspend (String) -> Screen>({ Screen.Courses(api.courses(it, LibraryFilter(), null), null) }) }

    fun perform(read: suspend (String) -> Screen, message: Int? = null) {
        if (busy) return
        busy = true
        error = null
        success = null
        scope.launch {
            try {
                screen = model.libraryRequest(workspace.id, read)
                success = message
            } catch (failure: CancellationException) {
                throw failure
            } catch (failure: Exception) {
                error = libraryError((failure as? ApiFailure)?.status)
            } finally {
                busy = false
            }
        }
    }

    fun read(read: suspend (String) -> Screen) {
        if (!busy) {
            lastRead = read
            perform(read)
        }
    }

    suspend fun courses(token: String, cursor: String? = null) =
        Screen.Courses(api.courses(token, filter, cursor), cursor)

    suspend fun lectures(token: String, course: Course, cursor: String? = null) =
        Screen.Lectures(course, api.lectures(token, course.entry.id, lectureSearch, cursor), cursor)

    fun openCourse(id: String, cursor: String? = null) = read { token ->
        lectures(token, api.course(token, id), cursor)
    }

    fun detail(parent: Course, id: String) = read { token ->
        Screen.Detail(parent, api.lecture(token, parent.entry.id, id))
    }

    BackHandler {
        if (!busy) {
            when (val current = screen) {
                is Screen.Detail -> openCourse(current.course.entry.id)
                is Screen.Lectures -> read { courses(it) }
                else -> back()
            }
        }
    }

    LaunchedEffect(workspace.id) { read { courses(it) } }
    TextButton(onClick = back, enabled = !busy) { Text(stringResource(R.string.accounts_workspaces)) }
    Text(stringResource(R.string.library_workspace, workspace.name), color = MaterialTheme.colorScheme.primary)
    if (busy) LinearProgressIndicator(Modifier.fillMaxWidth())
    val status = error ?: success
    if (status != null) {
        Text(stringResource(status), modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite },
            color = if (error != null) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary)
    }
    if (error != null) TextButton(onClick = { perform(lastRead) }, enabled = !busy) {
        Text(stringResource(R.string.retry_action))
    }

    when (val current = screen) {
        null -> Unit
        is Screen.Courses -> {
            Text(stringResource(R.string.library_courses), style = MaterialTheme.typography.headlineLarge)
            LibrarySearch(filter.query, busy) { search ->
                filter = filter.copy(query = search)
                read { courses(it) }
            }
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                FilterChip(selected = filter.archived, onClick = {
                    filter = filter.copy(archived = !filter.archived)
                    read { courses(it) }
                }, label = { Text(stringResource(R.string.library_archived_courses)) }, enabled = !busy)
                FilterChip(selected = filter.recent, onClick = {
                    filter = filter.copy(recent = !filter.recent)
                    read { courses(it) }
                }, label = { Text(stringResource(R.string.library_recent)) }, enabled = !busy)
            }
            if (current.page.items.isEmpty()) {
                Text(stringResource(when {
                    filter.query.isNotBlank() -> R.string.library_no_matches
                    filter.archived -> R.string.library_no_archived
                    else -> R.string.library_no_courses
                }))
            }
            current.page.items.forEach { course ->
                HorizontalDivider()
                TextButton(onClick = {
                    lectureSearch = ""
                    openCourse(course.entry.id)
                }, enabled = !busy) { Text(course.entry.title, style = MaterialTheme.typography.titleMedium) }
                if (course.entry.description.isNotBlank()) Text(course.entry.description)
                Text(stringResource(R.string.library_count, course.count))
                Text(languageNames(course.entry.languages))
            }
            LibraryPaging(current.cursor, current.page.next, busy) { page -> read { courses(it, page) } }
            if (!filter.archived) EntryEditor(R.string.library_add_course, false, busy = busy) { draft, key ->
                perform({ token ->
                    val saved = api.saveCourse(token, draft, null, key)
                    val load: suspend (String) -> Screen = { lectures(it, api.course(it, saved.entry.id)) }
                    lastRead = load
                    lectureSearch = ""
                    load(token)
                }, R.string.library_saved)
            }
        }
        is Screen.Lectures -> {
            val parent = current.course
            TextButton(onClick = { read { courses(it) } }, enabled = !busy) { Text(stringResource(R.string.library_back_courses)) }
            Text(parent.entry.title, style = MaterialTheme.typography.headlineLarge)
            if (parent.archived) Text(stringResource(R.string.library_archived))
            if (parent.entry.description.isNotBlank()) Text(parent.entry.description)
            Text(languageNames(parent.entry.languages))
            Text(stringResource(R.string.library_count, parent.count))
            Text(stringResource(R.string.library_lectures), style = MaterialTheme.typography.titleLarge)
            LibrarySearch(lectureSearch, busy) { search ->
                lectureSearch = search
                openCourse(parent.entry.id)
            }
            if (current.page.items.isEmpty()) {
                Text(stringResource(if (lectureSearch.isBlank()) R.string.library_no_lectures else R.string.library_no_matches))
            }
            current.page.items.forEach { lecture ->
                TextButton(onClick = { detail(parent, lecture.entry.id) }, enabled = !busy) {
                    Text(stringResource(R.string.library_numbered_title, lecture.number, lecture.entry.title))
                }
                if (lecture.duplicate) Text(stringResource(R.string.library_duplicate))
            }
            LibraryPaging(current.cursor, current.page.next, busy) { openCourse(parent.entry.id, it) }
            EntryEditor(R.string.library_add_lecture, true, busy = busy) { draft, key ->
                perform({ token ->
                    val saved = api.saveLecture(token, parent.entry.id, draft, null, key)
                    val load: suspend (String) -> Screen = {
                        Screen.Detail(api.course(it, parent.entry.id), api.lecture(it, parent.entry.id, saved.entry.id))
                    }
                    lastRead = load
                    load(token)
                }, R.string.library_saved)
            }
            EntryEditor(R.string.library_edit_course, false, parent.entry, Draft.from(parent), busy) { draft, _ ->
                perform({ token -> lectures(token, api.saveCourse(token, draft, parent, null)) }, R.string.library_saved)
            }
            DeleteEntry(R.string.library_delete_course, parent.count, parent.entry.revision, busy) {
                perform({ token ->
                    api.delete(token, parent.entry.id, parent.entry, false)
                    val load: suspend (String) -> Screen = { courses(it) }
                    lastRead = load
                    load(token)
                }, R.string.library_deleted)
            }
        }
        is Screen.Detail -> {
            val lecture = current.lecture
            val course = current.course
            RecordingPanel(model, RecordingTarget(owner, workspace.id, course.entry.id, lecture.entry.id), lecture.entry.title)
            TextButton(onClick = { openCourse(course.entry.id) }, enabled = !busy) { Text(stringResource(R.string.library_back_course)) }
            Text(course.entry.title, color = MaterialTheme.colorScheme.primary)
            Text(lecture.entry.title, style = MaterialTheme.typography.headlineLarge)
            if (lecture.entry.description.isNotBlank()) Text(lecture.entry.description)
            Text(stringResource(R.string.library_position, lecture.number))
            lecture.date?.let { Text(it) }
            Text(languageNames(lecture.effectiveLanguages))
            Text(stringResource(R.string.library_effective_output, languageNames(listOf(lecture.effectiveOutput))))
            if (lecture.duplicate) Text(stringResource(R.string.library_duplicate))
            EntryEditor(R.string.library_edit_lecture, true, lecture.entry, Draft.from(lecture), busy) { draft, _ ->
                perform({ token ->
                    Screen.Detail(course, api.saveLecture(token, course.entry.id, draft, lecture, null))
                }, R.string.library_saved)
            }
            DeleteEntry(R.string.library_delete_lecture, null, lecture.entry.revision, busy) {
                perform({ token ->
                    api.delete(token, course.entry.id, lecture.entry, true)
                    val load: suspend (String) -> Screen = { lectures(it, api.course(it, course.entry.id)) }
                    lastRead = load
                    load(token)
                }, R.string.library_deleted)
            }
        }
    }
}

@Composable
private fun LibrarySearch(current: String, busy: Boolean, search: (String) -> Unit) {
    var text by remember(current) { mutableStateOf(current) }
    OutlinedTextField(text, { if (it.length <= 120) text = it }, enabled = !busy, singleLine = true,
        modifier = Modifier.fillMaxWidth(), label = { Text(stringResource(R.string.library_search)) })
    TextButton(onClick = { search(text) }, enabled = !busy) { Text(stringResource(R.string.library_apply)) }
}

@Composable
private fun LibraryPaging(cursor: String?, next: String?, busy: Boolean, change: (String?) -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        if (cursor != null) TextButton(onClick = { change(null) }, enabled = !busy) { Text(stringResource(R.string.accounts_first_page)) }
        if (next != null) TextButton(onClick = { change(next) }, enabled = !busy) { Text(stringResource(R.string.accounts_next_page)) }
    }
}

@Composable
private fun EntryEditor(
    label: Int, lecture: Boolean, entry: Entry? = null, initial: Draft = Draft(), busy: Boolean,
    save: (Draft, String?) -> Unit,
) {
    var opened by remember(entry?.id, entry?.revision) { mutableStateOf(false) }
    var draft by remember(entry?.id, entry?.revision) { mutableStateOf(initial) }
    var attempted by remember(entry?.id, entry?.revision) { mutableStateOf(false) }
    var intent by remember { mutableStateOf<Pair<Draft, String>?>(null) }
    TextButton(onClick = { opened = !opened }, enabled = !busy) {
        Text(stringResource(if (opened) R.string.accounts_close else label))
    }
    if (!opened) return
    Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
        LibraryField(R.string.library_title, draft.title, { draft = draft.copy(title = it) }, busy)
        LibraryField(R.string.library_description, draft.description, { draft = draft.copy(description = it) }, busy, false)
        if (lecture) {
            LibraryField(R.string.library_number, draft.number, { draft = draft.copy(number = it) }, busy)
            LibraryField(R.string.library_date, draft.date, { draft = draft.copy(date = it) }, busy)
        }
        Languages(if (lecture) R.string.library_content_language else R.string.library_preferred,
            draft.preferred, lecture, busy) { draft = draft.copy(preferred = it) }
        Languages(R.string.library_extra_language, draft.extra, true, busy) { draft = draft.copy(extra = it) }
        Languages(R.string.library_output, draft.output, true, busy) { draft = draft.copy(output = it) }
        if (!lecture) {
            Choice(R.string.library_icon, draft.icon, busy,
                mapOf("book" to R.string.library_book, "bookmark" to R.string.library_bookmark, "school" to R.string.library_school)
            ) { draft = draft.copy(icon = it) }
            Choice(R.string.library_color, draft.color, busy,
                mapOf("indigo" to R.string.library_indigo, "emerald" to R.string.library_emerald, "amber" to R.string.library_amber)
            ) { draft = draft.copy(color = it) }
            if (entry != null) FlowRow {
                Checkbox(draft.archived, { draft = draft.copy(archived = it) }, enabled = !busy)
                Text(stringResource(R.string.library_archived))
            }
        }
        if (attempted && !draft.valid(lecture)) Text(stringResource(R.string.library_invalid), color = MaterialTheme.colorScheme.error)
        Button(onClick = {
            attempted = true
            if (draft.valid(lecture)) {
                if (entry == null && intent?.first != draft) intent = draft to UUID.randomUUID().toString()
                save(draft, if (entry == null) intent?.second else null)
            }
        }, enabled = !busy) { Text(stringResource(if (entry == null) label else R.string.library_save)) }
    }
}

@Composable
private fun DeleteEntry(label: Int, count: Int?, revision: Int, busy: Boolean, delete: () -> Unit) {
    var opened by remember(revision) { mutableStateOf(false) }
    if (!opened) {
        TextButton(onClick = { opened = true }, enabled = !busy) { Text(stringResource(label)) }
        return
    }
    Text(if (count == null) stringResource(R.string.library_delete_lecture_preview)
        else pluralStringResource(R.plurals.library_delete_course_preview, count, count))
    Text(stringResource(R.string.library_restore_unavailable))
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        TextButton(onClick = { opened = false }, enabled = !busy) { Text(stringResource(R.string.library_cancel)) }
        Button(onClick = delete, enabled = !busy) { Text(stringResource(R.string.library_confirm)) }
    }
}

@Composable
private fun LibraryField(label: Int, value: String, change: (String) -> Unit, busy: Boolean, single: Boolean = true) {
    OutlinedTextField(value, change, enabled = !busy, singleLine = single, modifier = Modifier.fillMaxWidth(),
        label = { Text(stringResource(label)) })
}

@Composable
private fun Languages(label: Int, value: String, optional: Boolean, busy: Boolean, change: (String) -> Unit) {
    val languages = mapOf("en" to R.string.library_english, "ur" to R.string.library_urdu)
    Choice(label, value, busy, if (optional) mapOf("" to R.string.library_default) + languages else languages, change)
}

@Composable
private fun Choice(label: Int, value: String, busy: Boolean, choices: Map<String, Int>, change: (String) -> Unit) {
    Text(stringResource(label), style = MaterialTheme.typography.titleSmall)
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        choices.forEach { (key, name) ->
            FilterChip(selected = key == value, onClick = { change(key) }, enabled = !busy,
                label = { Text(stringResource(name)) })
        }
    }
}

@Composable
private fun languageNames(codes: List<String>): String {
    val en = stringResource(R.string.library_english)
    val ur = stringResource(R.string.library_urdu)
    return codes.joinToString(" · ") { if (it == "ur") ur else en }
}
