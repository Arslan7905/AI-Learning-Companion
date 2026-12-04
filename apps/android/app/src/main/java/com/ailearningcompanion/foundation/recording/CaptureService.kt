package com.ailearningcompanion.foundation.recording

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.media.AudioFormat
import android.media.AudioRecord
import android.media.MediaRecorder
import android.os.Build
import android.os.IBinder
import androidx.core.app.NotificationCompat
import androidx.core.app.ServiceCompat
import androidx.core.content.ContextCompat
import com.ailearningcompanion.foundation.MainActivity
import com.ailearningcompanion.foundation.R
import java.io.IOException
import java.nio.ByteBuffer
import java.nio.ByteOrder
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow

internal enum class CaptureMode { STARTING, RECORDING, PAUSED, SAVING, DONE }

internal data class CaptureStatus(
    val take: Take, val mode: CaptureMode, val frames: Long = 0, val problem: Int? = null,
)

internal class CaptureService : Service() {
    @Volatile private var wanted = CaptureMode.RECORDING
    private var worker: Thread? = null

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        when (intent?.action) {
            START -> if (worker == null && mutable.value?.mode == CaptureMode.STARTING) {
                val take = checkNotNull(mutable.value).take
                try {
                    ServiceCompat.startForeground(this, NOTIFICATION, notification(false),
                        if (Build.VERSION.SDK_INT >= 30) ServiceInfo.FOREGROUND_SERVICE_TYPE_MICROPHONE else 0)
                    wanted = CaptureMode.RECORDING
                    worker = Thread({ capture(take) }, "companion-capture").apply { start() }
                } catch (_: RuntimeException) {
                    mutable.value = CaptureStatus(take, CaptureMode.DONE, problem = R.string.recording_mic_error)
                    stopSelf(startId)
                }
            }
            PAUSE -> if (worker != null && wanted == CaptureMode.RECORDING) wanted = CaptureMode.PAUSED
            RESUME -> if (worker != null && wanted == CaptureMode.PAUSED) wanted = CaptureMode.RECORDING
            STOP -> if (worker != null) wanted = CaptureMode.SAVING
            else -> if (worker == null) stopSelf(startId)
        }
        return START_NOT_STICKY
    }

    override fun onDestroy() {
        wanted = CaptureMode.SAVING
        super.onDestroy()
    }

    private fun notification(paused: Boolean): Notification {
        val manager = getSystemService(NotificationManager::class.java)
        manager.createNotificationChannel(NotificationChannel(CHANNEL, getString(R.string.recording_channel),
            NotificationManager.IMPORTANCE_LOW))
        val open = PendingIntent.getActivity(this, 0, Intent(this, MainActivity::class.java),
            PendingIntent.FLAG_IMMUTABLE)
        val stop = PendingIntent.getService(this, 1, Intent(this, CaptureService::class.java).setAction(STOP),
            PendingIntent.FLAG_IMMUTABLE)
        return NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(android.R.drawable.ic_btn_speak_now).setContentIntent(open)
            .setContentTitle(getString(if (paused) R.string.recording_paused else R.string.recording_active))
            .setOngoing(true).setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .addAction(android.R.drawable.ic_menu_close_clear_cancel, getString(R.string.recording_stop), stop)
            .build()
    }

    private fun record(): AudioRecord {
        if (ContextCompat.checkSelfPermission(this, Manifest.permission.RECORD_AUDIO) != PackageManager.PERMISSION_GRANTED) {
            throw SecurityException("Microphone unavailable")
        }
        val buffer = AudioRecord.getMinBufferSize(SAMPLE_RATE, AudioFormat.CHANNEL_IN_MONO, AudioFormat.ENCODING_PCM_16BIT)
        check(buffer > 0)
        val recorder = AudioRecord(MediaRecorder.AudioSource.MIC, SAMPLE_RATE, AudioFormat.CHANNEL_IN_MONO,
            AudioFormat.ENCODING_PCM_16BIT, maxOf(buffer, 4000))
        try {
            check(recorder.state == AudioRecord.STATE_INITIALIZED)
            recorder.startRecording()
            check(recorder.recordingState == AudioRecord.RECORDSTATE_RECORDING)
            return recorder
        } catch (error: RuntimeException) {
            recorder.release()
            throw error
        }
    }

    private fun capture(take: Take) {
        val store = RecordingStore(this)
        val samples = ShortArray(1600)
        val segment = ByteBuffer.allocate(SEGMENT_BYTES).order(ByteOrder.LITTLE_ENDIAN)
        var recorder: AudioRecord? = null
        var route: Int? = null
        var index = 0
        var frames = 0L
        var created = false
        var storageFailed = false
        var problem: Int? = null

        fun commit() {
            if (segment.position() == 0) return
            try {
                store.segment(take, index, segment.array().copyOf(segment.position()))
                index++
                frames += segment.position() / 2
                segment.clear()
                mutable.value = CaptureStatus(take, wanted, frames)
            } catch (error: Exception) {
                storageFailed = true
                throw error
            }
        }

        fun release() {
            val current = recorder ?: return
            recorder = null
            runCatching { current.stop() }
            current.release()
        }

        try {
            store.create(take)
            created = true
            while (wanted != CaptureMode.SAVING) {
                if (wanted == CaptureMode.PAUSED) {
                    if (recorder != null) {
                        commit()
                        release()
                        getSystemService(NotificationManager::class.java).notify(NOTIFICATION, notification(true))
                        mutable.value = CaptureStatus(take, CaptureMode.PAUSED, frames)
                    }
                    Thread.sleep(50)
                    continue
                }
                val current = recorder ?: record().also {
                    recorder = it
                    route = null
                    getSystemService(NotificationManager::class.java).notify(NOTIFICATION, notification(false))
                    mutable.value = CaptureStatus(take, CaptureMode.RECORDING, frames)
                }
                val count = current.read(samples, 0, samples.size, AudioRecord.READ_BLOCKING)
                if (count <= 0) throw IllegalStateException("Microphone read failed")
                if (Build.VERSION.SDK_INT >= 29 && current.activeRecordingConfiguration?.isClientSilenced == true) {
                    throw IllegalStateException("Microphone silenced")
                }
                val device = current.routedDevice?.id
                if (route != null && device != null && device != route) throw IllegalStateException("Microphone route changed")
                if (device != null) route = device
                for (i in 0 until count) {
                    segment.putShort(samples[i])
                    if (!segment.hasRemaining()) commit()
                }
            }
        } catch (_: Exception) {
            problem = if (storageFailed || !created) R.string.recording_storage_error else R.string.recording_mic_error
        } finally {
            release()
            if (created && !storageFailed && runCatching { commit() }.isFailure) problem = R.string.recording_storage_error
            val final = take.finished(if (problem == null) "review" else "interrupted",
                if (problem == null) null else if (storageFailed || !created) "storage" else "microphone")
                .copy(segments = index)
            if (created && runCatching { store.write(final) }.isFailure) problem = R.string.recording_storage_error
            mainExecutorCompat {
                stopForeground(STOP_FOREGROUND_REMOVE)
                mutable.value = CaptureStatus(final, CaptureMode.DONE, frames, problem)
                worker = null
                stopSelf()
            }
        }
    }

    private fun mainExecutorCompat(action: () -> Unit) = ContextCompat.getMainExecutor(this).execute(action)

    companion object {
        private const val CHANNEL = "capture"
        private const val NOTIFICATION = 106
        private const val START = "recording.start"
        private const val PAUSE = "recording.pause"
        private const val RESUME = "recording.resume"
        private const val STOP = "recording.stop"
        private val mutable = MutableStateFlow<CaptureStatus?>(null)
        val state = mutable.asStateFlow()

        fun start(context: Context, take: Take): Boolean {
            val previous = mutable.value
            if (previous != null && previous.mode != CaptureMode.DONE) return false
            mutable.value = CaptureStatus(take, CaptureMode.STARTING)
            return try {
                ContextCompat.startForegroundService(context, Intent(context, CaptureService::class.java).setAction(START))
                true
            } catch (_: RuntimeException) {
                mutable.value = CaptureStatus(take, CaptureMode.DONE, problem = R.string.recording_mic_error)
                false
            }
        }

        fun control(context: Context, mode: CaptureMode) {
            val action = when (mode) {
                CaptureMode.RECORDING -> RESUME
                CaptureMode.PAUSED -> PAUSE
                CaptureMode.SAVING -> STOP
                else -> return
            }
            context.startService(Intent(context, CaptureService::class.java).setAction(action))
        }
    }
}
