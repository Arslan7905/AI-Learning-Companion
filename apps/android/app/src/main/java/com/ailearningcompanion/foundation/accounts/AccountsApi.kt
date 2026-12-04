package com.ailearningcompanion.foundation.accounts

import com.ailearningcompanion.foundation.BuildConfig
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONObject

internal data class Account(
    val id: String,
    val activeId: String,
    val locale: String,
    val output: String,
    val timezone: String,
)

internal data class Workspace(val id: String, val name: String)
internal data class WorkspacePage(val items: List<Workspace>, val next: String?)
internal data class AccountData(val account: Account, val active: Workspace, val page: WorkspacePage)
internal class ApiFailure(val status: Int) : Exception()

internal class AccountsApi(private val baseUrl: String = BuildConfig.API_BASE_URL.trimEnd('/')) {
    suspend fun load(token: String, cursor: String? = null): AccountData {
        val account = profile(request("GET", "/v1/me", token))
        val page = workspaces(request("GET", "/v1/workspaces" + (cursor?.let { "?cursor=$it" } ?: ""), token))
        val active = page.items.firstOrNull { it.id == account.activeId }
            ?: workspace(request("GET", "/v1/workspaces/${account.activeId}", token))
        return AccountData(account, active, page)
    }

    suspend fun preferences(token: String, locale: String, output: String, timezone: String): Account =
        profile(request("PATCH", "/v1/me", token, JSONObject().put("locale", locale)
            .put("output_language", output).put("timezone", timezone)))

    suspend fun create(token: String, name: String, key: String) =
        workspace(request("POST", "/v1/workspaces", token, JSONObject().put("name", name), key))

    suspend fun rename(token: String, id: String, name: String) =
        workspace(request("PATCH", "/v1/workspaces/$id", token, JSONObject().put("name", name)))

    suspend fun select(token: String, id: String) =
        profile(request("PUT", "/v1/workspaces/$id/active", token))

    suspend fun endProviderSession(refresh: String): Boolean = withContext(Dispatchers.IO) {
        val connection = connection(BuildConfig.OIDC_ISSUER + "/protocol/openid-connect/logout")
        try {
            connection.requestMethod = "POST"
            connection.doOutput = true
            connection.setRequestProperty("Content-Type", "application/x-www-form-urlencoded")
            val body = "client_id=" + URLEncoder.encode(BuildConfig.OIDC_CLIENT_ID, "UTF-8") +
                "&refresh_token=" + URLEncoder.encode(refresh, "UTF-8")
            connection.outputStream.use { it.write(body.encodeToByteArray()) }
            connection.responseCode == 204
        } finally {
            connection.disconnect()
        }
    }

    suspend fun request(
        method: String, path: String, token: String, body: JSONObject? = null, creationKey: String? = null,
        revision: Int? = null, confirmDelete: Boolean = false,
    ) =
        withContext(Dispatchers.IO) {
            val connection = connection(baseUrl + path)
            try {
                connection.requestMethod = method
                connection.setRequestProperty("Authorization", "Bearer $token")
                connection.setRequestProperty("Accept", "application/json")
                if (creationKey != null) connection.setRequestProperty("Idempotency-Key", creationKey)
                if (revision != null) connection.setRequestProperty("If-Match", "\"$revision\"")
                if (confirmDelete) connection.setRequestProperty("X-Confirm-Delete", "yes")
                if (body != null) {
                    connection.doOutput = true
                    connection.setRequestProperty("Content-Type", "application/json")
                    connection.outputStream.use { it.write(body.toString().encodeToByteArray()) }
                }
                val status = connection.responseCode
                if (status !in 200..299) throw ApiFailure(status)
                if (status == 204) JSONObject()
                else JSONObject(connection.inputStream.bufferedReader(Charsets.UTF_8).use { it.readText() })
            } finally {
                connection.disconnect()
            }
        }

    private fun connection(endpoint: String) = (URL(endpoint).openConnection() as HttpURLConnection).apply {
        instanceFollowRedirects = false
        connectTimeout = 5000
        readTimeout = 5000
    }

    private fun profile(json: JSONObject) = Account(json.getString("id"), json.getString("active_workspace_id"),
        json.getString("locale"), json.getString("output_language"), json.getString("timezone"))

    private fun workspace(json: JSONObject) = Workspace(json.getString("id"), json.getString("name"))

    private fun workspaces(json: JSONObject): WorkspacePage {
        val rows = json.getJSONArray("items")
        val next = if (json.isNull("next_cursor")) null else json.getString("next_cursor")
        return WorkspacePage(List(rows.length()) { workspace(rows.getJSONObject(it)) }, next)
    }
}
