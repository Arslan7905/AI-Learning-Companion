package com.ailearningcompanion.foundation.accounts

import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class AccountStateTest {
    @Test fun localFieldsValidateMixedLanguageAndDoNotAcceptBlankNames() {
        assertTrue(validWorkspaceName("  Urdu اردو  "))
        assertTrue(validWorkspaceName("🙂".repeat(100)))
        assertFalse(validWorkspaceName("🙂".repeat(101)))
        assertFalse(validWorkspaceName(" "))
        assertFalse(validWorkspaceName("one\ntwo"))
    }

    @Test fun startupAndSessionExpiryHaveSeparateStatesFromRetryableProblems() {
        assertTrue(AccountScreen(configured = true).busy)
        assertFalse(AccountScreen(configured = false).busy)
        assertTrue(requiresSignIn(401))
        assertFalse(requiresSignIn(403))
        assertFalse(requiresSignIn(503))
    }
}
