package com.ailearningcompanion.foundation

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

private val FoundationColors = lightColorScheme(
    primary = Color(0xFF4338CA), onPrimary = Color.White,
    background = Color(0xFFF8FAFC), onBackground = Color(0xFF0F172A),
    surface = Color.White, onSurface = Color(0xFF0F172A),
    secondary = Color(0xFF475569), error = Color(0xFFB91C1C)
)

@Composable
fun CompanionTheme(content: @Composable () -> Unit) {
    MaterialTheme(colorScheme = FoundationColors, content = content)
}
