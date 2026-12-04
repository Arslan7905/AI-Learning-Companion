package com.ailearningcompanion.foundation.accounts

import android.content.res.Configuration
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLayoutDirection
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.ailearningcompanion.foundation.R
import com.ailearningcompanion.foundation.learning.LibraryContent
import java.util.Locale

@Composable
internal fun AccountContent(model: AccountViewModel, back: () -> Unit) {
    val state by model.state.collectAsState()
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) {
        model.completeSignIn(it.data)
    }
    val baseContext = LocalContext.current
    val baseConfiguration = LocalConfiguration.current
    val locale = state.data?.account?.locale
    val configuration = remember(locale, baseConfiguration) {
        Configuration(baseConfiguration).apply { locale?.let { setLocale(Locale.forLanguageTag(it)) } }
    }
    val context = remember(locale, baseContext, configuration) {
        if (locale == null) baseContext else baseContext.createConfigurationContext(configuration)
    }
    val inheritedDirection = LocalLayoutDirection.current
    val direction = when (locale) {
        "ur" -> LayoutDirection.Rtl
        "en" -> LayoutDirection.Ltr
        else -> inheritedDirection
    }
    CompositionLocalProvider(LocalContext provides context, LocalConfiguration provides configuration,
        LocalLayoutDirection provides direction) {
        Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)) {
            TextButton(onClick = back) { Text(stringResource(R.string.back_action)) }
            if (state.busy) LinearProgressIndicator(Modifier.fillMaxWidth())
            state.message?.let { message ->
                Text(stringResource(message),
                    modifier = Modifier.semantics { liveRegion = LiveRegionMode.Polite },
                    color = if (state.messageIsError) MaterialTheme.colorScheme.error else MaterialTheme.colorScheme.primary)
            }
            val data = state.data
            if (data != null) {
                WorkspaceAndProfile(model, state, data)
            } else {
                Text(stringResource(R.string.accounts_signin), style = MaterialTheme.typography.headlineLarge)
                if (!state.configured) {
                    Text(stringResource(R.string.accounts_unconfigured))
                } else if (state.canRetry) {
                    Button(onClick = model::retry, enabled = !state.busy) { Text(stringResource(R.string.retry_action)) }
                    TextButton(onClick = model::signOut, enabled = !state.busy) { Text(stringResource(R.string.accounts_signout)) }
                } else {
                    Text(stringResource(R.string.accounts_test_only))
                    Button(onClick = { model.signIn(launcher::launch) }, enabled = !state.busy) {
                        Text(stringResource(R.string.accounts_keycloak))
                    }
                }
            }
        }
    }
}

@Composable
private fun WorkspaceAndProfile(model: AccountViewModel, state: AccountScreen, data: AccountData) {
    val account = data.account
    val enabled = !state.busy
    var showProfile by remember(account.id) { mutableStateOf(false) }
    var showLibrary by remember(account.id, data.active.id) { mutableStateOf(false) }
    if (showLibrary) {
        LibraryContent(model, account.id, data.active) { showLibrary = false }
        return
    }
    androidx.compose.foundation.layout.FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        TextButton(onClick = { showProfile = !showProfile }) {
            Text(stringResource(if (showProfile) R.string.accounts_workspaces else R.string.accounts_profile))
        }
        TextButton(onClick = model::signOut, enabled = enabled) { Text(stringResource(R.string.accounts_signout)) }
        TextButton(onClick = { showLibrary = true }, enabled = enabled) { Text(stringResource(R.string.library_courses)) }
    }
    if (showProfile) {
        Profile(model, account, enabled)
        return
    }
    Text(stringResource(R.string.accounts_workspaces), style = MaterialTheme.typography.headlineLarge)
    Text(stringResource(R.string.accounts_active_workspace, data.active.name))
    if (state.canRetry) {
        TextButton(onClick = model::retry, enabled = enabled) { Text(stringResource(R.string.retry_action)) }
    }
    if (data.page.items.isEmpty()) Text(stringResource(R.string.accounts_no_workspaces))
    data.page.items.forEach { workspace ->
        androidx.compose.runtime.key(workspace.id) {
            var editing by remember { mutableStateOf(false) }
            var name by remember(workspace.name) { mutableStateOf(workspace.name) }
            HorizontalDivider()
            Text(workspace.name, style = MaterialTheme.typography.titleMedium)
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                if (workspace.id != account.activeId) {
                    TextButton(onClick = { model.select(workspace.id) }, enabled = enabled) {
                        Text(stringResource(R.string.accounts_select_workspace))
                    }
                } else {
                    Text(stringResource(R.string.accounts_active), modifier = Modifier.padding(top = 12.dp))
                }
                TextButton(onClick = { editing = !editing }, enabled = enabled) {
                    Text(stringResource(if (editing) R.string.accounts_close else R.string.accounts_rename))
                }
            }
            if (editing) {
                WorkspaceName(name, { name = it }, enabled)
                Button(onClick = { model.rename(workspace.id, name) }, enabled = enabled) {
                    Text(stringResource(R.string.accounts_save_name))
                }
            }
        }
    }
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        TextButton(onClick = model::firstPage, enabled = enabled) { Text(stringResource(R.string.accounts_first_page)) }
        data.page.next?.let { next ->
            TextButton(onClick = { model.nextPage(next) }, enabled = enabled) {
                Text(stringResource(R.string.accounts_next_page))
            }
        }
    }
    HorizontalDivider()
    var newName by remember { mutableStateOf("") }
    LaunchedEffect(state.message) {
        if (state.message == R.string.accounts_created) newName = ""
    }
    Text(stringResource(R.string.accounts_create_private), style = MaterialTheme.typography.titleMedium)
    WorkspaceName(newName, { newName = it }, enabled)
    Button(onClick = { model.create(newName) }, enabled = enabled) { Text(stringResource(R.string.accounts_create)) }
}

@Composable
private fun WorkspaceName(name: String, change: (String) -> Unit, enabled: Boolean) {
    OutlinedTextField(value = name, onValueChange = change, enabled = enabled, singleLine = true,
        modifier = Modifier.fillMaxWidth(), label = { Text(stringResource(R.string.accounts_workspace_name)) })
}

@Composable
private fun Profile(model: AccountViewModel, account: Account, enabled: Boolean) {
    var locale by remember(account.locale) { mutableStateOf(account.locale) }
    var output by remember(account.output) { mutableStateOf(account.output) }
    var timezone by remember(account.timezone) { mutableStateOf(account.timezone) }
    Text(stringResource(R.string.accounts_profile), style = MaterialTheme.typography.headlineLarge)
    Text(stringResource(R.string.accounts_account_id, account.id))
    LanguageChoice(R.string.accounts_app_language, locale, { locale = it }, enabled)
    LanguageChoice(R.string.accounts_output_language, output, { output = it }, enabled)
    OutlinedTextField(value = timezone, onValueChange = { timezone = it }, singleLine = true, enabled = enabled,
        modifier = Modifier.fillMaxWidth(), label = { Text(stringResource(R.string.accounts_timezone)) },
        supportingText = { Text(stringResource(R.string.accounts_timezone_example)) })
    Button(onClick = { model.preferences(locale, output, timezone) }, enabled = enabled) {
        Text(stringResource(R.string.accounts_save_preferences))
    }
    Text(stringResource(R.string.accounts_usage_unavailable))
}

@Composable
private fun LanguageChoice(label: Int, chosen: String, choose: (String) -> Unit, enabled: Boolean) {
    Text(stringResource(label), style = MaterialTheme.typography.titleSmall)
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        if (chosen == "en") {
            Button(onClick = { choose("en") }, enabled = enabled) { Text("English") }
            TextButton(onClick = { choose("ur") }, enabled = enabled) { Text("اردو") }
        } else {
            TextButton(onClick = { choose("en") }, enabled = enabled) { Text("English") }
            Button(onClick = { choose("ur") }, enabled = enabled) { Text("اردو") }
        }
    }
}
