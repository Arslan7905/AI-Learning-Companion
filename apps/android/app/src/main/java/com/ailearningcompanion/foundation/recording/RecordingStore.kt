package com.ailearningcompanion.foundation.recording

import android.content.Context
import android.media.MediaDataSource
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.AtomicFile
import java.io.File
import java.io.IOException
import java.nio.ByteBuffer
import java.nio.ByteOrder
import java.security.KeyStore
import java.time.Instant
import java.util.UUID
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec
import org.json.JSONObject

internal const val SAMPLE_RATE = 16000
internal const val SEGMENT_BYTES = SAMPLE_RATE * 2

internal data class RecordingTarget(val owner: String, val workspace: String, val course: String, val lecture: String) {
    init { listOf(owner, workspace, course, lecture).forEach { require(UUID.fromString(it).toString() == it) } }
}

internal data class Take(
    val target: RecordingTarget, val title: String, val id: String = UUID.randomUUID().toString(),
    val started: String = Instant.now().toString(), val ended: String = started,
    val state: String = "capturing", val retain: Boolean? = null, val recovered: Boolean = false,
    val registered: Boolean = false, val issue: String? = null, val segments: Int? = null,
) {
    fun metadata(duration: Long) = JSONObject().put("id", id).put("title", title)
        .put("started_at", started).put("ended_at", ended).put("duration_ms", duration)
        .put("sample_rate", SAMPLE_RATE).put("origin", "android")
        .put("status", if (recovered) "recovered" else "saved")
        .put("retain_transcript", retain ?: JSONObject.NULL)

    fun finished(state: String, issue: String? = null): Take {
        val now = Instant.now()
        val began = Instant.parse(started)
        return copy(ended = maxOf(now, began).toString(), state = state, issue = issue, recovered = issue != null)
    }

    fun manifest() = metadata(1).put("workspace", target.workspace).put("course", target.course)
        .put("lecture", target.lecture).put("state", state).put("registered", registered)
        .put("recovered", recovered).put("issue", issue ?: JSONObject.NULL)
        .put("segments", segments ?: JSONObject.NULL)
}

internal class RecordingStore(context: Context) {
    private val base = File(context.noBackupFilesDir, "recordings")
    private val keys get() = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }

    private fun folder(target: RecordingTarget) = File(base, target.owner)
    private fun folder(take: Take): File {
        require(UUID.fromString(take.id).toString() == take.id)
        return File(folder(take.target), take.id)
    }

    private fun key(owner: String): SecretKey = synchronized(keyLock) {
        val name = "companion.recording.$owner"
        keys.getKey(name, null) as? SecretKey ?: KeyGenerator.getInstance("AES", "AndroidKeyStore").run {
            init(KeyGenParameterSpec.Builder(name, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM).setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .setKeySize(256).build())
            generateKey()
        }
    }

    private fun encrypt(take: Take, file: File, value: ByteArray) {
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.ENCRYPT_MODE, key(take.target.owner))
        cipher.updateAAD("${take.id}/${file.name}".encodeToByteArray())
        val encrypted = cipher.iv + cipher.doFinal(value)
        val atomic = AtomicFile(file)
        val stream = atomic.startWrite()
        try {
            stream.write(encrypted)
            stream.fd.sync()
            atomic.finishWrite(stream)
        } catch (failure: Exception) {
            atomic.failWrite(stream)
            throw failure
        }
    }

    private fun decrypt(owner: String, id: String, file: File): ByteArray {
        val raw = AtomicFile(file).readFully()
        require(raw.size in 29..(SEGMENT_BYTES + 64))
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, key(owner), GCMParameterSpec(128, raw, 0, 12))
        cipher.updateAAD("$id/${file.name}".encodeToByteArray())
        return cipher.doFinal(raw, 12, raw.size - 12)
    }

    fun create(take: Take) {
        val dir = folder(take)
        if (!dir.mkdirs()) throw IOException("Recording folder could not be reserved")
        write(take)
    }

    fun write(take: Take) = encrypt(take, File(folder(take), "manifest"), take.manifest().toString().encodeToByteArray())

    fun segment(take: Take, index: Int, audio: ByteArray) {
        val dir = folder(take)
        if (dir.usableSpace < audio.size + 64000L) throw IOException("Recording storage is full")
        val file = File(dir, index.toString().padStart(9, '0') + ".pcm")
        if (file.exists()) throw IOException("Recording segment already exists")
        encrypt(take, file, audio)
    }

    fun list(target: RecordingTarget): List<Take> {
        val takes = folder(target).listFiles()?.mapNotNull { dir ->
            try {
                val json = JSONObject(decrypt(target.owner, dir.name, File(dir, "manifest")).decodeToString())
                val stored = RecordingTarget(target.owner, json.getString("workspace"), json.getString("course"), json.getString("lecture"))
                if (stored != target) return@mapNotNull null
                Take(stored, json.getString("title"), dir.name, json.getString("started_at"),
                    json.getString("ended_at"), json.getString("state"),
                    if (json.isNull("retain_transcript")) null else json.getBoolean("retain_transcript"),
                    json.getBoolean("recovered"), json.getBoolean("registered"),
                    if (json.isNull("issue")) null else json.getString("issue"),
                    if (json.isNull("segments")) null else json.getInt("segments"))
            } catch (_: Exception) {
                null
            }
        }
        return takes.orEmpty().sortedByDescending(Take::started)
    }

    fun discard(take: Take) {
        check(folder(take).deleteRecursively()) { "Could not remove the recording" }
    }

    fun playable(take: Take): ReviewAudio {
        val files = folder(take).listFiles().orEmpty().filter { it.name.matches(Regex("[0-9]{9}\\.pcm")) }.sortedBy(File::getName)
        var offset = 44L
        var damaged = take.segments?.let { it != files.size } ?: false
        val pieces = mutableListOf<Piece>()
        files.forEachIndexed { index, file ->
            if (!file.name.startsWith(index.toString().padStart(9, '0'))) damaged = true
            try {
                val audio = decrypt(take.target.owner, take.id, file)
                require(audio.isNotEmpty() && audio.size <= SEGMENT_BYTES && audio.size % 2 == 0)
                pieces += Piece(file, offset, audio.size)
                offset += audio.size
            } catch (_: Exception) {
                damaged = true
            }
        }
        fun read(file: File) = decrypt(take.target.owner, take.id, file)
        return ReviewAudio(if (offset == 44L) null else EncryptedWave(pieces, offset, ::read),
            (offset - 44L) * 1000L / (2L * SAMPLE_RATE), damaged, files.lastOrNull()?.lastModified())
    }

    companion object { private val keyLock = Any() }
}

internal data class ReviewAudio(val source: MediaDataSource?, val durationMs: Long, val damaged: Boolean, val lastWrite: Long?)
private data class Piece(val file: File, val start: Long, val size: Int)

internal fun waveHeader(size: Long): ByteArray {
    require(size in 0..0xffff_ff00)
    return ByteBuffer.allocate(44).order(ByteOrder.LITTLE_ENDIAN).apply {
        put("RIFF".encodeToByteArray()); putInt((size + 36).toInt())
        put("WAVEfmt ".encodeToByteArray()); putInt(16); putShort(1); putShort(1)
        putInt(SAMPLE_RATE); putInt(SAMPLE_RATE * 2); putShort(2); putShort(16)
        put("data".encodeToByteArray()); putInt(size.toInt())
    }.array()
}

private class EncryptedWave(
    private val pieces: List<Piece>, private val length: Long, private val decrypt: (File) -> ByteArray,
) : MediaDataSource() {
    private val header = waveHeader(length - 44)
    private var cached: Pair<File, ByteArray>? = null

    @Synchronized
    override fun readAt(position: Long, buffer: ByteArray, offset: Int, size: Int): Int {
        if (size == 0) return 0
        if (position < 0 || position >= length) return -1
        if (position < 44) {
            val count = minOf(size, 44 - position.toInt())
            header.copyInto(buffer, offset, position.toInt(), position.toInt() + count)
            return count
        }
        val search = pieces.binarySearch { it.start.compareTo(position) }
        val piece = pieces[if (search >= 0) search else -search - 2]
        val raw = cached?.takeIf { it.first == piece.file }?.second
            ?: decrypt(piece.file).also { cached = piece.file to it }
        val begin = (position - piece.start).toInt()
        val count = minOf(size, piece.size - begin)
        raw.copyInto(buffer, offset, begin, begin + count)
        return count
    }

    override fun getSize() = length
    @Synchronized override fun close() { cached = null }
}
