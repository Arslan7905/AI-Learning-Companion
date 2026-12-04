package com.ailearningcompanion.foundation.recording

import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import java.io.File
import java.util.UUID
import org.junit.Assert.assertArrayEquals
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith

@RunWith(AndroidJUnit4::class)
class RecordingStoreTest {
    @Test fun verifiedSegmentsSurviveReopenAndCorruptSiblingIsReported() {
        val context = InstrumentationRegistry.getInstrumentation().targetContext
        val target = RecordingTarget(id(), id(), id(), id())
        val take = Take(target, "Synthetic microphone fixture")
        val bytes = ByteArray(SEGMENT_BYTES) { 20 }
        val store = RecordingStore(context)
        store.create(take)
        try {
            store.segment(take, 0, bytes)
            store.segment(take, 1, bytes)
            store.write(take.copy(state = "review", segments = 2))
            val reopened = RecordingStore(context)
            assertEquals(take.id, reopened.list(target).single().id)
            assertTrue(reopened.list(target.copy(owner = id())).isEmpty())
            assertTrue(reopened.list(target.copy(lecture = id())).isEmpty())
            val encrypted = File(context.noBackupFilesDir, "recordings/${target.owner}/${take.id}/000000001.pcm")
            assertFalse(encrypted.readBytes().contentEquals(bytes))
            encrypted.writeBytes(byteArrayOf(1, 2, 3))
            val review = reopened.playable(take)
            assertTrue(review.damaged)
            assertEquals(1000L, review.durationMs)
            assertTrue(review.source != null)
            val source = requireNotNull(review.source)
            source.use {
                val read = ByteArray(SEGMENT_BYTES)
                assertEquals(SEGMENT_BYTES, it.readAt(44, read, 0, read.size))
                assertArrayEquals(bytes, read)
            }
            assertTrue(encrypted.delete())
            val missingTail = reopened.playable(reopened.list(target).single())
            assertTrue(missingTail.damaged)
            assertEquals(1000L, missingTail.durationMs)
            missingTail.source?.close()
        } finally {
            store.discard(take)
        }
    }

    private fun id() = UUID.randomUUID().toString()
}
