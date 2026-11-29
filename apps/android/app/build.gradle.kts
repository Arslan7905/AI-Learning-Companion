import java.net.URI

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("org.jetbrains.kotlin.plugin.compose")
}

val foundationUrl = providers.environmentVariable("FOUNDATION_API_BASE_URL")
    .orElse(providers.gradleProperty("foundationApiBaseUrl")).orElse("").get()
if (foundationUrl.isNotEmpty()) {
    val endpoint = URI.create(foundationUrl)
    require(endpoint.host != null && endpoint.userInfo == null && endpoint.query == null &&
        endpoint.fragment == null && (endpoint.scheme == "https" ||
        (endpoint.scheme == "http" && endpoint.host in setOf("10.0.2.2", "127.0.0.1")))) {
        "Use an HTTPS or local emulator development endpoint without credentials or query values"
    }
}
val oidcIssuer = providers.environmentVariable("OIDC_ANDROID_ISSUER").orElse("").get()
val oidcClient = providers.environmentVariable("OIDC_ANDROID_CLIENT_ID").orElse("").get()
if (oidcIssuer.isNotEmpty() || oidcClient.isNotEmpty()) {
    val issuer = URI.create(oidcIssuer)
    val api = URI.create(foundationUrl)
    require(issuer.host in setOf("127.0.0.1", "localhost") &&
        issuer.scheme in setOf("http", "https") && issuer.userInfo == null &&
        issuer.query == null && issuer.fragment == null &&
        issuer.path.matches(Regex("/realms/[A-Za-z0-9_-]+")) &&
        oidcClient.matches(Regex("[A-Za-z0-9._-]{1,100}")) &&
        api.host in setOf("127.0.0.1", "localhost") && api.path in setOf("", "/")) {
        "Configure a loopback OIDC realm, public client ID and local API origin"
    }
}

android {
    namespace = "com.ailearningcompanion.foundation"
    compileSdk = providers.gradleProperty("foundationCompileSdk").get().toInt()
    defaultConfig {
        // Development namespace only: final distribution identity remains a future decision.
        applicationId = "com.ailearningcompanion.foundation"
        minSdk = providers.gradleProperty("foundationMinSdk").get().toInt()
        targetSdk = providers.gradleProperty("foundationTargetSdk").get().toInt()
        versionCode = 1
        versionName = "0.1.0"
        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        manifestPlaceholders["appAuthRedirectScheme"] = "com.ailearningcompanion.foundation.debug"
    }
    buildFeatures { compose = true; buildConfig = true }
    buildTypes {
        debug {
            applicationIdSuffix = ".debug"
            buildConfigField("String", "APP_ENV", "\"local\"")
            buildConfigField("String", "API_BASE_URL", "\"$foundationUrl\"")
            buildConfigField("String", "OIDC_ISSUER", "\"$oidcIssuer\"")
            buildConfigField("String", "OIDC_CLIENT_ID", "\"$oidcClient\"")
            manifestPlaceholders["oidcEnabled"] = oidcIssuer.isNotEmpty().toString()
        }
        release {
            isMinifyEnabled = false
            buildConfigField("String", "APP_ENV", "\"production\"")
            // Never inherit a developer endpoint into a release artifact.
            buildConfigField("String", "API_BASE_URL", "\"\"")
            buildConfigField("String", "OIDC_ISSUER", "\"\"")
            buildConfigField("String", "OIDC_CLIENT_ID", "\"\"")
            manifestPlaceholders["oidcEnabled"] = "false"
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    testOptions { unitTests.isReturnDefaultValues = false }
    bundle { language { enableSplit = false } }
    lint { abortOnError = true; checkReleaseBuilds = true }
}
kotlin { jvmToolchain(17) }

dependencies {
    val composeBom = platform("androidx.compose:compose-bom:2025.12.01")
    implementation(composeBom)
    androidTestImplementation(composeBom)
    implementation("androidx.activity:activity-compose:1.11.0")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.compose.ui:ui-tooling-preview")
    implementation("androidx.navigation:navigation-compose:2.9.5")
    implementation("net.openid:appauth:0.11.1")
    debugImplementation("androidx.compose.ui:ui-tooling")
    testImplementation("junit:junit:4.13.2")
    androidTestImplementation("androidx.test.ext:junit:1.3.0")
    androidTestImplementation("androidx.test:runner:1.7.0")
    androidTestImplementation("androidx.compose.ui:ui-test-junit4")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
}
