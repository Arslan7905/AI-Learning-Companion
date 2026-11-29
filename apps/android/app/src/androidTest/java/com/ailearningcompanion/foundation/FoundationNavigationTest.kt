package com.ailearningcompanion.foundation

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import org.junit.Rule
import org.junit.Test

class FoundationNavigationTest {
    @get:Rule val rule = createAndroidComposeRule<MainActivity>()

    @Test fun navigateToScopeAndBack() {
        val context = rule.activity
        rule.onNodeWithText(context.getString(R.string.scope_action)).performClick()
        rule.onNodeWithText(context.getString(R.string.scope_title)).assertIsDisplayed()
        rule.onNodeWithText(context.getString(R.string.back_action)).performClick()
        rule.onNodeWithText(context.getString(R.string.foundation_title)).assertIsDisplayed()
    }
}
