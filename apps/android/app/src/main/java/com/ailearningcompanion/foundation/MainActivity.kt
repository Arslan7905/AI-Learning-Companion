package com.ailearningcompanion.foundation

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.viewModels
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.dp
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.ailearningcompanion.foundation.accounts.AccountContent
import com.ailearningcompanion.foundation.accounts.AccountViewModel

enum class FoundationRoute(val path: String) {
    Overview("overview"), Scope("scope")
}

class MainActivity : ComponentActivity() {
    private val accounts by viewModels<AccountViewModel>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent { CompanionTheme { FoundationNavigation(accounts) } }
    }
}

@Composable
internal fun FoundationNavigation(accounts: AccountViewModel) {
    val controller = rememberNavController()
    Scaffold { padding ->
        NavHost(controller, startDestination = FoundationRoute.Overview.path,
            modifier = Modifier.padding(padding)) {
            composable(FoundationRoute.Overview.path) {
                FoundationPage(
                    title = stringResource(R.string.foundation_title),
                    body = stringResource(R.string.foundation_body),
                    action = stringResource(R.string.scope_action),
                    onAction = { controller.navigate(FoundationRoute.Scope.path) },
                    additionalAction = {
                        if (BuildConfig.DEBUG) TextButton(onClick = { controller.navigate("accounts") }) {
                            Text(stringResource(R.string.accounts_profile))
                        }
                    }
                )
            }
            composable("accounts") {
                AccountContent(accounts) { controller.popBackStack() }
            }
            composable(FoundationRoute.Scope.path) {
                FoundationPage(
                    title = stringResource(R.string.scope_title),
                    body = stringResource(R.string.scope_body),
                    action = stringResource(R.string.back_action),
                    onAction = { controller.popBackStack() }
                )
            }
        }
    }
}

@Composable
private fun FoundationPage(
    title: String, body: String, action: String, onAction: () -> Unit,
    additionalAction: @Composable () -> Unit = {},
) {
    Column(modifier = Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(24.dp),
        verticalArrangement = Arrangement.spacedBy(24.dp)) {
        Text(stringResource(R.string.app_name), style = MaterialTheme.typography.labelLarge,
            color = MaterialTheme.colorScheme.primary)
        Text(title, style = MaterialTheme.typography.headlineLarge)
        Text(body, style = MaterialTheme.typography.bodyLarge)
        Text(stringResource(R.string.environment_label, BuildConfig.APP_ENV),
            style = MaterialTheme.typography.labelMedium)
        TextButton(onClick = onAction) { Text(action) }
        additionalAction()
    }
}

/** Safe presentation for future recoverable failures; never displays raw exception content. */
@Composable
fun FoundationError(onRetry: () -> Unit) {
    Column(modifier = Modifier.padding(24.dp), verticalArrangement = Arrangement.spacedBy(16.dp)) {
        Text(stringResource(R.string.error_title), style = MaterialTheme.typography.titleLarge)
        Button(onClick = onRetry) { Text(stringResource(R.string.retry_action)) }
    }
}
