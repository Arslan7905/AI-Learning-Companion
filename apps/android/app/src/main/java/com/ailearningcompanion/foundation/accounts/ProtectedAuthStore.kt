package com.ailearningcompanion.foundation.accounts

import android.content.Context
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.AtomicFile
import java.io.File
import java.security.KeyStore
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec
import net.openid.appauth.AuthState

internal class ProtectedAuthStore(context: Context) {
    private val file = AtomicFile(File(context.noBackupFilesDir, "oidc-session"))
    private val keyAlias = "companion.phase4.oidc"
    private val keystore get() = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }

    fun load(): AuthState? {
        if (!file.baseFile.exists() && !File(file.baseFile.path + ".bak").exists()) return null
        val encrypted = file.readFully()
        require(encrypted.size in 29..65536)
        val key = keystore.getKey(keyAlias, null) as? SecretKey ?: return null
        val cipher = Cipher.getInstance("AES/GCM/NoPadding")
        cipher.init(Cipher.DECRYPT_MODE, key, GCMParameterSpec(128, encrypted, 0, 12))
        return AuthState.jsonDeserialize(cipher.doFinal(encrypted, 12, encrypted.size - 12).decodeToString())
    }

    fun save(state: AuthState) {
        val key = keystore.getKey(keyAlias, null) as? SecretKey
            ?: KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore").run {
                init(
                    KeyGenParameterSpec.Builder(
                        keyAlias, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT,
                    ).setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                        .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                        .setKeySize(256).build(),
                )
                generateKey()
            }
        val cipher = Cipher.getInstance("AES/GCM/NoPadding").apply { init(Cipher.ENCRYPT_MODE, key) }
        check(cipher.iv.size == 12)
        val bytes = cipher.iv + cipher.doFinal(state.jsonSerializeString().encodeToByteArray())
        val stream = file.startWrite()
        try {
            stream.write(bytes)
            file.finishWrite(stream)
        } catch (error: Exception) {
            file.failWrite(stream)
            throw error
        }
    }

    fun clear() {
        file.delete()
        keystore.deleteEntry(keyAlias)
    }
}
