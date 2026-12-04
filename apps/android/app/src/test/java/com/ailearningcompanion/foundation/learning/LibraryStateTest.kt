package com.ailearningcompanion.foundation.learning

import com.ailearningcompanion.foundation.R
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class LibraryStateTest {
    @Test fun courseRequiresAnIndependentPreferredLanguage() {
        val draft = Draft(title = "آرٹ Art")
        assertFalse(draft.valid(lecture = false))
        assertTrue(draft.copy(preferred = "ur", extra = "en", output = "en").valid(lecture = false))
        assertFalse(draft.copy(preferred = "ur", extra = "ur").valid(lecture = false))
        assertFalse(draft.copy(title = " ", preferred = "en").valid(lecture = false))
    }

    @Test fun lectureAllowsCourseLanguageInheritanceAndPositivePosition() {
        val draft = Draft(title = "Lecture", number = "2", date = "2026-11-29")
        assertTrue(draft.valid(lecture = true))
        assertFalse(draft.copy(number = "-1").valid(lecture = true))
        assertFalse(draft.copy(date = "2026-02-29").valid(lecture = true))
        assertFalse(draft.copy(title = "x".repeat(121)).valid(lecture = true))
    }

    @Test fun requestPathsKeepWorkspaceAndCourseAncestry() {
        assertEquals("/v1/workspaces/a/courses", libraryPath("a"))
        assertEquals("/v1/workspaces/a/courses/b/lectures/c", libraryPath("a", "b", "c"))
    }

    @Test fun recoverableErrorsHaveDistinctMessages() {
        assertEquals(R.string.library_missing, libraryError(404))
        assertEquals(R.string.library_stale, libraryError(412))
        assertEquals(R.string.library_invalid, libraryError(422))
        assertEquals(R.string.library_unavailable, libraryError(503))
    }
}
