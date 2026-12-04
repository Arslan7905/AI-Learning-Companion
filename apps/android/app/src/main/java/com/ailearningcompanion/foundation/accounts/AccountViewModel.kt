package com.ailearningcompanion.foundation.accounts

import android.app.Application
import android.content.Intent
import androidx.core.net.toUri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.ailearningcompanion.foundation.BuildConfig
import com.ailearningcompanion.foundation.R
import com.ailearningcompanion.foundation.recording.CaptureMode
import com.ailearningcompanion.foundation.recording.CaptureService
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.util.UUID
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext
import net.openid.appauth.AppAuthConfiguration
import net.openid.appauth.AuthState
import net.openid.appauth.AuthorizationRequest
import net.openid.appauth.AuthorizationResponse
import net.openid.appauth.AuthorizationService
import net.openid.appauth.AuthorizationServiceConfiguration
import net.openid.appauth.ResponseTypeValues
import net.openid.appauth.connectivity.ConnectionBuilder

internal data class AccountScreen(
    val configured: Boolean,
    val busy: Boolean = configured,
    val data: AccountData? = null,
    val canRetry: Boolean = false,
    val message: Int? = null,
    val messageIsError: Boolean = false,
)

internal fun validWorkspaceName(name: String): Boolean =
    name.trim().let { it.isNotEmpty() && it.codePointCount(0, it.length) <= 100 && it.none(Char::isISOControl) }

internal fun requiresSignIn(status: Int): Boolean = status == 401

private class SignInRequired : Exception()

internal class AccountViewModel(application: Application) : AndroidViewModel(application) {
    private val issuer = BuildConfig.OIDC_ISSUER.toUri()
    private val client = BuildConfig.OIDC_CLIENT_ID
    private val configured = BuildConfig.DEBUG && client.isNotEmpty() && BuildConfig.API_BASE_URL.isNotEmpty()
    private val storage = ProtectedAuthStore(application)
    private val api = AccountsApi()
    private val connectionBuilder = ConnectionBuilder { request ->
        if (request.scheme != issuer.scheme || request.authority != issuer.authority || request.userInfo != null) {
            throw IOException("Unexpected identity endpoint")
        }
        (URL(request.toString()).openConnection() as HttpURLConnection).apply {
            instanceFollowRedirects = false
            connectTimeout = 5000
            readTimeout = 5000
        }
    }
    private val service: AuthorizationService? = if (configured) AuthorizationService(
        application,
        AppAuthConfiguration.Builder().setConnectionBuilder(connectionBuilder)
            .setSkipIssuerHttpsCheck(issuer.scheme == "http").build(),
    ) else null
    private val screen = MutableStateFlow(AccountScreen(configured))
    val state = screen.asStateFlow()
    private var authState: AuthState? = null
    private var persistedRefresh: String? = null
    private var cursor: String? = null
    private var pendingCreation: Pair<String, String>? = null

    init {
        if (configured) viewModelScope.launch {
            try {
                authState = withContext(Dispatchers.IO) { storage.load() }
                persistedRefresh = authState?.refreshToken
                if (authState != null) reload()
                else screen.value = AccountScreen(configured, busy = false)
            } catch (error: Exception) {
                handleError(error)
            }
        }
    }

    fun signIn(launch: (Intent) -> Unit) {
        if (!configured || screen.value.busy) return
        updateBusy()
        viewModelScope.launch {
            try {
                val configuration = discover()
                val request = AuthorizationRequest.Builder(
                    configuration, client, ResponseTypeValues.CODE,
                    "com.ailearningcompanion.foundation.debug://oauth/callback".toUri(),
                ).setScope("openid").setPrompt("login").build()
                launch(checkNotNull(service).getAuthorizationRequestIntent(request))
            } catch (error: Exception) {
                handleError(error, R.string.accounts_signin_failed)
            }
        }
    }

    fun completeSignIn(result: Intent?) {
        val response = result?.let(AuthorizationResponse::fromIntent)
        if (response == null) {
            screen.value = AccountScreen(configured, busy = false,
                message = R.string.accounts_signin_cancelled, messageIsError = true)
            return
        }
        viewModelScope.launch {
            try {
                val newState = AuthState(response, null)
                suspendCancellableCoroutine { continuation ->
                    checkNotNull(service).performTokenRequest(response.createTokenExchangeRequest()) { tokens, error ->
                        if (!continuation.isActive) return@performTokenRequest
                        if (tokens == null || error != null) {
                            continuation.resumeWithException(SignInRequired())
                        } else {
                            newState.update(tokens, null)
                            continuation.resume(Unit)
                        }
                    }
                }
                withContext(Dispatchers.IO) { storage.save(newState) }
                authState = newState
                persistedRefresh = newState.refreshToken
                reload()
            } catch (error: Exception) {
                handleError(error, R.string.accounts_signin_failed)
            }
        }
    }

    fun retry() = runRequest { reload() }
    fun firstPage() = runRequest { cursor = null; reload() }
    fun nextPage(next: String) = runRequest { cursor = next; reload() }

    suspend fun <T> libraryRequest(workspace: String, request: suspend (String) -> T): T {
        if (screen.value.data?.active?.id != workspace) throw ApiFailure(409)
        try {
            return request(accessToken())
        } catch (error: Exception) {
            if (error is SignInRequired || (error is ApiFailure && requiresSignIn(error.status))) {
                handleError(error)
            }
            throw error
        }
    }

    fun preferences(locale: String, output: String, timezone: String) = runRequest {
        api.preferences(accessToken(), locale, output, timezone)
        reload(R.string.accounts_saved)
    }

    fun create(name: String) = workspaceEdit(name) {
        val normalized = name.trim()
        val key = pendingCreation?.takeIf { it.first == normalized }?.second ?: UUID.randomUUID().toString()
        pendingCreation = normalized to key
        api.create(accessToken(), normalized, key)
        cursor = null
        reload(R.string.accounts_created)
        pendingCreation = null
    }

    fun rename(id: String, name: String) = workspaceEdit(name) {
        api.rename(accessToken(), id, name.trim())
        reload(R.string.accounts_saved)
    }

    fun select(id: String) = runRequest {
        api.select(accessToken(), id)
        reload(R.string.accounts_switched)
    }

    fun signOut() = runRequest {
        val refresh = authState?.refreshToken
        val cleared = try {
            forget()
            true
        } catch (error: Exception) {
            if (error is CancellationException) throw error
            false
        }
        val confirmed = try {
            refresh == null || api.endProviderSession(refresh)
        } catch (error: IOException) {
            false
        }
        screen.value = AccountScreen(configured, busy = false,
            message = when {
                !cleared && !confirmed -> R.string.accounts_signout_unconfirmed
                confirmed -> R.string.accounts_signed_out
                else -> R.string.accounts_signed_out_local
            },
            messageIsError = !cleared && !confirmed)
    }

    private suspend fun discover(): AuthorizationServiceConfiguration = suspendCancellableCoroutine { continuation ->
        val uri = issuer.buildUpon().appendPath(".well-known").appendPath("openid-configuration").build()
        AuthorizationServiceConfiguration.fetchFromUrl(uri, { configuration, _ ->
            if (!continuation.isActive) return@fetchFromUrl
            if (configuration?.discoveryDoc?.issuer == issuer.toString() &&
                configuration.authorizationEndpoint.authority == issuer.authority &&
                configuration.tokenEndpoint.authority == issuer.authority &&
                configuration.authorizationEndpoint.scheme == issuer.scheme &&
                configuration.tokenEndpoint.scheme == issuer.scheme
            ) {
                continuation.resume(configuration)
            } else {
                continuation.resumeWithException(IOException("Invalid local identity discovery response"))
            }
        }, connectionBuilder)
    }

    private suspend fun accessToken(): String {
        val current = authState ?: throw SignInRequired()
        val token = suspendCancellableCoroutine { continuation ->
            current.performActionWithFreshTokens(checkNotNull(service)) { access, _, error ->
                if (!continuation.isActive) return@performActionWithFreshTokens
                when {
                    access != null && error == null -> continuation.resume(access)
                    error?.error == "invalid_grant" || !current.isAuthorized ->
                        continuation.resumeWithException(SignInRequired())
                    else -> continuation.resumeWithException(IOException("Session refresh unavailable"))
                }
            }
        }
        if (current.refreshToken != persistedRefresh) {
            withContext(Dispatchers.IO) { storage.save(current) }
            persistedRefresh = current.refreshToken
        }
        return token
    }

    private suspend fun reload(message: Int? = null) {
        val data = api.load(accessToken(), cursor)
        screen.value = AccountScreen(configured, busy = false, data = data, message = message)
    }

    private fun workspaceEdit(name: String, work: suspend () -> Unit) {
        if (screen.value.busy) return
        if (!validWorkspaceName(name)) {
            screen.value = screen.value.copy(message = R.string.accounts_invalid_name, messageIsError = true)
            return
        }
        runRequest(work)
    }

    private fun runRequest(work: suspend () -> Unit) {
        if (screen.value.busy) return
        updateBusy()
        viewModelScope.launch {
            try {
                work()
            } catch (error: Exception) {
                handleError(error)
            }
        }
    }

    private fun updateBusy() {
        screen.value = screen.value.copy(busy = true, message = null, messageIsError = false)
    }

    private suspend fun forget() {
        val capture = CaptureService.state.value
        if (capture != null && capture.mode != CaptureMode.DONE) {
            CaptureService.control(getApplication(), CaptureMode.SAVING)
        }
        authState = null
        persistedRefresh = null
        cursor = null
        pendingCreation = null
        screen.value = AccountScreen(configured, busy = true)
        withContext(Dispatchers.IO) { storage.clear() }
    }

    private suspend fun handleError(error: Exception, fallback: Int = R.string.accounts_unavailable) {
        if (error is CancellationException) throw error
        if (error is SignInRequired || (error is ApiFailure && requiresSignIn(error.status))) {
            try {
                forget()
            } catch (storageError: Exception) {
                if (storageError is CancellationException) throw storageError
            }
            screen.value = AccountScreen(configured, busy = false, messageIsError = true,
                message = if (fallback == R.string.accounts_signin_failed) fallback else R.string.accounts_expired)
            return
        }
        val message = when ((error as? ApiFailure)?.status) {
            422 -> R.string.accounts_invalid
            404 -> R.string.accounts_workspace_unavailable
            else -> fallback
        }
        screen.value = screen.value.copy(busy = false, message = message, messageIsError = true,
            canRetry = authState != null)
    }

    override fun onCleared() {
        service?.dispose()
        super.onCleared()
    }
}
