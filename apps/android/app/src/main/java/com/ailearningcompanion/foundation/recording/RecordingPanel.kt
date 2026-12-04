package com.ailearningcompanion.foundation.recording

import android.Manifest
import android.content.pm.PackageManager
import android.media.MediaPlayer
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Checkbox
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.core.app.NotificationManagerCompat
import com.ailearningcompanion.foundation.R
import com.ailearningcompanion.foundation.accounts.AccountViewModel
import com.ailearningcompanion.foundation.accounts.AccountsApi
import com.ailearningcompanion.foundation.learning.libraryPath
import java.time.Instant
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

@Composable
internal fun RecordingPanel(model: AccountViewModel, target: RecordingTarget, lectureTitle: String) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val store = remember(context) { RecordingStore(context.applicationContext) }
    val api = remember { AccountsApi() }
    val status by CaptureService.state.collectAsState()
    val own = status?.take?.target == target
    val active = status?.mode?.let { it != CaptureMode.DONE } == true
    var rows by remember(target) { mutableStateOf<List<Take>>(emptyList()) }
    var title by remember(target) { mutableStateOf(lectureTitle) }
    var consent by remember(target) { mutableStateOf(false) }
    var review by remember(target) { mutableStateOf<Take?>(null) }
    var audio by remember(target) { mutableStateOf<ReviewAudio?>(null) }
    var message by remember(target) { mutableStateOf<Int?>(null) }
    var busy by remember(target) { mutableStateOf(false) }
    var confirm by remember(target) { mutableStateOf(false) }

    suspend fun reload() { rows = withContext(Dispatchers.IO) { store.list(target) } }

    suspend fun open(take: Take) {
        val available = withContext(Dispatchers.IO) { store.playable(take) }
        val interrupted = take.state == "capturing" || take.state == "interrupted"
        val end = if (take.state == "capturing" && available.lastWrite != null)
            maxOf(Instant.parse(take.started), Instant.ofEpochMilli(available.lastWrite)).toString() else take.ended
        review = take.copy(ended = end, recovered = take.recovered || interrupted || available.damaged)
        title = take.title
        audio = available
        message = when {
            available.damaged -> R.string.recording_damaged
            interrupted -> R.string.recording_interrupted
            available.source == null -> R.string.recording_empty_audio
            else -> null
        }
    }

    fun run(operation: suspend () -> Unit) {
        if (busy) return
        busy = true
        scope.launch {
            try {
                operation()
            } catch (error: CancellationException) {
                throw error
            } catch (_: Exception) {
                message = R.string.recording_storage_error
            } finally {
                busy = false
            }
        }
    }

    fun start() {
        if (active || title.isBlank()) return
        if (!NotificationManagerCompat.from(context).areNotificationsEnabled()) {
            message = R.string.recording_notifications
            return
        }
        message = if (CaptureService.start(context, Take(target, title.trim()))) null else R.string.recording_mic_error
    }

    val microphone = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) start() else message = R.string.recording_mic_error
    }

    fun microphoneThenStart() {
        if (ContextCompat.checkSelfPermission(context, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) start()
        else microphone.launch(Manifest.permission.RECORD_AUDIO)
    }

    val notifications = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) microphoneThenStart() else message = R.string.recording_notifications
    }
    val export = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("audio/wav")) { uri ->
        val take = review
        if (uri != null && take != null) run {
            withContext(Dispatchers.IO) {
                val source = checkNotNull(store.playable(take).source)
                source.use { wave ->
                    checkNotNull(context.contentResolver.openOutputStream(uri)).use { stream ->
                        val bytes = ByteArray(16384)
                        var offset = 0L
                        while (offset < wave.size) {
                            val count = wave.readAt(offset, bytes, 0, bytes.size)
                            check(count > 0)
                            stream.write(bytes, 0, count)
                            offset += count
                        }
                    }
                }
            }
            message = R.string.recording_exported
        }
    }

    LaunchedEffect(target, status?.take?.id, status?.mode == CaptureMode.DONE) {
        reload()
        val finished = status
        if (own && finished?.mode == CaptureMode.DONE && finished.frames > 0 && review == null) {
            open(finished.take)
            finished.problem?.let { message = it }
        } else if (own && finished?.mode == CaptureMode.DONE) finished.problem?.let { message = it }
    }

    HorizontalDivider()
    Text(stringResource(R.string.recording_heading), style = MaterialTheme.typography.titleLarge)
    Text(stringResource(R.string.recording_local_help))
    message?.let { Text(stringResource(it), color = MaterialTheme.colorScheme.primary) }
    val selected = review
    if (own && active) {
        status?.let {
            val label = when (it.mode) {
                CaptureMode.STARTING -> R.string.recording_starting
                CaptureMode.PAUSED -> R.string.recording_paused
                CaptureMode.SAVING -> R.string.recording_saving
                else -> R.string.recording_active
            }
            Text(stringResource(label))
            Text(stringResource(R.string.recording_duration, it.frames / SAMPLE_RATE))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (it.mode == CaptureMode.RECORDING || it.mode == CaptureMode.PAUSED) {
                    Button(onClick = { CaptureService.control(context, if (it.mode == CaptureMode.RECORDING) CaptureMode.PAUSED else CaptureMode.RECORDING) }) {
                        Text(stringResource(if (it.mode == CaptureMode.RECORDING) R.string.recording_pause else R.string.recording_resume))
                    }
                    Button(onClick = { CaptureService.control(context, CaptureMode.SAVING) }) { Text(stringResource(R.string.recording_stop)) }
                }
            }
        }
    } else if (!active || selected != null) {
        OutlinedTextField(title, { if (it.length <= 120) title = it }, modifier = Modifier.fillMaxWidth(),
            enabled = !busy && selected?.state != "saved", singleLine = true,
            label = { Text(stringResource(R.string.recording_title)) })
        if (selected == null) {
            FlowRow {
                Checkbox(consent, { consent = it }, enabled = !busy)
                Text(stringResource(R.string.recording_consent))
            }
            Button(onClick = {
                if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(context,
                        Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
                    notifications.launch(Manifest.permission.POST_NOTIFICATIONS)
                } else microphoneThenStart()
            }, enabled = !busy && consent && title.isNotBlank()) { Text(stringResource(R.string.recording_start)) }
        }
    } else {
        Text(stringResource(R.string.recording_other_active))
    }
    if (selected != null && !active) {
        Text(stringResource(R.string.recording_review), style = MaterialTheme.typography.titleMedium)
        val available = audio
        if (available != null) {
            Text(stringResource(R.string.recording_duration, available.durationMs / 1000))
            available.source?.let { Player(it, available.durationMs, selected.id) }
        }
        if (selected.state != "saved") {
            Text(stringResource(R.string.recording_retention))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                for ((choice, label) in listOf(null to R.string.recording_later, true to R.string.recording_keep, false to R.string.recording_omit)) {
                    FilterChip(selected.retain == choice, { review = selected.copy(retain = choice) },
                        label = { Text(stringResource(label)) }, enabled = !busy)
                }
            }
        }
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            if ((!selected.registered || selected.state != "saved") && available?.source != null) {
                Button(enabled = !busy && title.isNotBlank(), onClick = { run {
                    val saved = selected.copy(title = title.trim(), state = "saved")
                    withContext(Dispatchers.IO) { store.write(saved) }
                    review = saved
                    val registered = try {
                        model.libraryRequest(target.workspace) { token ->
                            api.request("POST", libraryPath(target.workspace, target.course, target.lecture) + "/recordings",
                                token, saved.metadata(maxOf(1, available.durationMs)))
                        }
                        true
                    } catch (error: CancellationException) {
                        throw error
                    } catch (_: Exception) {
                        false
                    }
                    if (registered) {
                        val updated = saved.copy(registered = true)
                        withContext(Dispatchers.IO) { store.write(updated) }
                        review = updated
                    }
                    reload()
                    message = if (registered) R.string.recording_saved else R.string.recording_pending_metadata
                } }) { Text(stringResource(R.string.recording_save)) }
            }
            if (selected.state != "saved") TextButton(onClick = { confirm = true }, enabled = !busy) {
                Text(stringResource(R.string.recording_discard))
            }
            if (available?.source != null) TextButton(onClick = { export.launch(selected.title + ".wav") }, enabled = !busy) {
                Text(stringResource(R.string.recording_export))
            }
            TextButton(onClick = { review = null; audio = null; title = lectureTitle; message = null }, enabled = !busy) {
                Text(stringResource(R.string.accounts_close))
            }
        }
    }
    Text(stringResource(R.string.recording_history), style = MaterialTheme.typography.titleMedium)
    if (rows.isEmpty()) Text(stringResource(R.string.recording_empty))
    for (row in rows) {
        TextButton(enabled = !busy && !active, onClick = { run { open(row) } }) {
            Text(if (row.state == "capturing" || row.state == "interrupted")
                stringResource(R.string.recording_recover, row.title) else row.title)
        }
    }
    if (confirm && selected != null) AlertDialog(
        onDismissRequest = { confirm = false },
        title = { Text(stringResource(R.string.recording_discard)) },
        text = { Text(stringResource(R.string.recording_confirm)) },
        confirmButton = { TextButton(onClick = {
            confirm = false
            run {
                audio = null
                withContext(Dispatchers.IO) { store.discard(selected) }
                review = null; title = lectureTitle; message = null
                reload()
            }
        }) { Text(stringResource(R.string.recording_discard)) } },
        dismissButton = { TextButton(onClick = { confirm = false }) { Text(stringResource(R.string.library_cancel)) } },
    )
}

@Composable
private fun Player(source: android.media.MediaDataSource, duration: Long, take: String) {
    var player by remember(source, take) { mutableStateOf<MediaPlayer?>(null) }
    var position by remember(source, take) { mutableFloatStateOf(0f) }
    var playing by remember(source, take) { mutableStateOf(false) }
    var failed by remember(source, take) { mutableStateOf(false) }
    DisposableEffect(source, take) {
        val media = MediaPlayer()
        try {
            media.setDataSource(source)
            media.setOnCompletionListener { playing = false; position = 0f }
            media.setOnErrorListener { _, _, _ -> failed = true; true }
            media.setOnPreparedListener { player = it }
            media.prepareAsync()
        } catch (_: Exception) {
            failed = true
        }
        onDispose { player = null; media.release() }
    }
    LaunchedEffect(playing, player) {
        while (playing && player != null && !failed) {
            position = player?.currentPosition?.toFloat() ?: 0f
            delay(200)
        }
    }
    if (failed) Text(stringResource(R.string.recording_damaged))
    else {
        Button(enabled = player != null, onClick = {
            if (playing) player?.pause() else player?.start()
            playing = !playing
        }) { Text(stringResource(if (playing) R.string.recording_pause else R.string.recording_play)) }
        Slider(value = position.coerceIn(0f, duration.toFloat()), onValueChange = {
            position = it
            player?.seekTo(it.toLong(), MediaPlayer.SEEK_CLOSEST)
        }, valueRange = 0f..maxOf(1f, duration.toFloat()), enabled = player != null)
    }
}
