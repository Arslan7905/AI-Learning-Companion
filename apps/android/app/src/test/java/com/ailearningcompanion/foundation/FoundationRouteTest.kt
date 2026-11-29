package com.ailearningcompanion.foundation

import org.junit.Assert.assertEquals
import org.junit.Test

class FoundationRouteTest {
    @Test fun foundationRoutesDoNotExposeProductFeatures() {
        assertEquals(setOf("overview", "scope"), FoundationRoute.entries.map { it.path }.toSet())
    }
}
