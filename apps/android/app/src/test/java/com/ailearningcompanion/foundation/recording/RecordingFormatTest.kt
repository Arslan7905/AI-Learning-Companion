package com.ailearningcompanion.foundation.recording

import java.nio.ByteBuffer
import java.nio.ByteOrder
import org.junit.Assert.assertEquals
import org.junit.Assert.assertThrows
import org.junit.Test

class RecordingFormatTest {
    @Test fun waveHeaderDescribesMonoPcmAndPayloadSize() {
        val header = waveHeader(32000)
        val view = ByteBuffer.wrap(header).order(ByteOrder.LITTLE_ENDIAN)
        assertEquals(44, header.size)
        assertEquals("RIFF", header.decodeToString(0, 4))
        assertEquals("WAVE", header.decodeToString(8, 12))
        assertEquals(32036, view.getInt(4))
        assertEquals(1.toShort(), view.getShort(22))
        assertEquals(SAMPLE_RATE, view.getInt(24))
        assertEquals(16.toShort(), view.getShort(34))
        assertEquals(32000, view.getInt(40))
    }

    @Test fun targetRejectsUnscopedFilesystemIdentifiers() {
        assertThrows(IllegalArgumentException::class.java) {
            RecordingTarget("../other-account", "workspace", "course", "lecture")
        }
    }

    @Test fun oversizedWaveIsRejected() {
        assertThrows(IllegalArgumentException::class.java) { waveHeader(Long.MAX_VALUE) }
    }
}
