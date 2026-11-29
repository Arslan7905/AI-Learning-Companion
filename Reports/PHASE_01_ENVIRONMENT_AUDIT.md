# Phase 01 environment audit

Date: 2026-11-24, Asia/Karachi. Scope: [Codex Development Environment, Phase 1 of 29](../phase1.md), not the broader Foundation/Recording plan. Audit only; no tools installed/upgraded and no global settings changed.

## Detection method and limitations

Executed command resolution/version probes in PowerShell; checked standard Windows installation/uninstall registry entries, Android/Java paths on C: and D:, user Android SDK/JDK locations, and JAVA_HOME/ANDROID_HOME/ANDROID_SDK_ROOT. Those three variables are unset. Checked Python launcher inventory and Docker client/server connectivity. No exhaustive full-disk search was performed. “Not detected” means unavailable on PATH and absent from the inspected locations/registry; it does not prove no portable copy exists elsewhere. Microsoft's registered .NET Android manifest is not evidence of a complete native Android SDK.

## Verified inventory

| Tool | Installed/usable status and observed version | Compatibility requirement | Needed now? | Problem / recommended action |
| --- | --- | --- | --- | --- |
| Git and Git CLI | Usable, `git version 2.53.0.windows.1`; `C:\Program Files\Git\cmd\git.exe` | Existing CLI sufficient for local repository preparation | Yes | Repository initialized on main; no upgrade required by this task |
| GitHub CLI (`gh`) | Not detected on PATH or relevant installed-software entries; version unavailable | Only required for an authorized GitHub workflow | No | Optional official Windows installer/WinGet later; do not install/login/create remote now |
| Node.js | Usable `v24.14.0`; `C:\Program Files\nodejs\node.exe`; runtime smoke passed | Existing architecture requires supported Node LTS matching future Next.js/dependency pins; exact combination unfrozen | Audit now; Web build later | Recheck current patched support/security and dependency engines at authorized Web setup; no upgrade performed |
| npm | Usable `11.9.0` via `npm.cmd`; npm.ps1 also resolves; PowerShell policy RemoteSigned | Match selected Node/toolchain/lockfile | Audit now; dependency install later | No packages/manifests installed; npm.cmd avoids reliance on script-policy changes |
| Python | Usable `3.11.9` 64-bit; launcher lists only 3.11; `C:\Users\HP\AppData\Local\Programs\Python\Python311\python.exe` | Architecture recommends evaluating supported 3.14 line first; exact runtime/dependency matrix not frozen | Yes for document checks; backend later | Existing 3.11 used only for preparation; do not claim approved backend compatibility. Evaluate/install selected runtime side-by-side later without replacing existing interpreter |
| pip | Usable `26.0.1` under Python 3.11 | Future per-project virtual environment and reviewed pins | No installs now | No dependency installation/upgrade performed |
| Java runtime/JDK (`java`, `javac`) | Not detected; version unavailable; common Java/Adoptium/Microsoft/Android JBR/user JDK paths absent | JDK chosen jointly with Android Gradle Plugin, Gradle, Kotlin and Android Studio | No; required before Android build | Install approved Android Studio/bundled JBR or selected compatible JDK later; verify both runtime/compiler and build invocation |
| Android Studio (`studio64`) | Not detected on PATH, checked paths/registry; version unavailable | Supported stable Studio matching approved Android toolchain | No; required for planned Android setup/device workflow | Use official Windows installer at authorized Android setup, then verify version/JBR/SDK Manager; do not scaffold a project now |
| Android SDK (`adb`, `sdkmanager`) | Not detected; standard user SDK and checked C:/D: alternatives absent; version unavailable | Selected platform/build tools; current release target and emulator/device matrix to be approved | No; required before Android builds/device tests | Install selected SDK packages via Studio SDK Manager; review licenses, locations and paths explicitly, then verify adb/sdkmanager and installed packages |
| Gradle | Global `gradle` not detected; no project wrapper exists | Future project-pinned wrapper compatible with JDK/AGP | No | Prefer reviewed Gradle wrapper when Android source is authorized; no global Gradle installation or wrapper generation now |
| VS Code | Usable CLI `1.147.0`, build `8a14f0cc1b08d531eb83255ea3764ae22aa932b5`, x64 | Available editor; extensions optional and task-specific | Available now | No settings/extensions changed; desktop UI was not opened/tested |
| Docker Desktop / CLI | Registry Desktop `4.64.0`; usable CLI `29.2.1` build `a5c7197`, API 1.53, desktop-linux context | Optional local dependency infrastructure after approval | No daemon required for preparation | `docker version --format '{{json .}}'` exited 1: server null, dockerDesktopLinuxEngine named pipe unavailable. Engine/container execution unverified; do not report Docker fully ready |

## Actual probes and results

- `git --version`, `node --version`, `npm.cmd --version`, `python --version`, `py --list`, `python -m pip --version`, `code --version`, `docker --version`: version output observed as above.
- Node inline runtime smoke and Python `ssl`/`sqlite3` imports: passed. These establish interpreter availability only.
- `Get-Command` for git/gh/node/npm/python/py/java/javac/gradle/adb/sdkmanager/studio64/code/docker, targeted Test-Path checks and filtered Windows uninstall records: completed; no Java/Android toolchain detected.
- `docker version --format '{{json .}}'`: failed engine connection as above; no engine start/install was attempted.
- Git identity name/email: both configured through inherited configuration; actual identity values intentionally omitted from reports and left unchanged. Global init.defaultBranch observed `master`; repository initialized explicitly on `main` without modifying that global default.

## Recommended installation/recheck methods — not executed

Before Android work, use the [official Android Studio Windows installation instructions](https://developer.android.com/studio/install), then review [Android JDK selection](https://developer.android.com/build/jdks) and validate the chosen JDK/AGP/Kotlin/Gradle matrix. Install selected SDK packages through SDK Manager, verify paths and device access, then introduce a reviewed [Gradle wrapper](https://docs.gradle.org/current/userguide/gradle_wrapper.html) only when application creation is approved.

For Web, check the [official Node release lifecycle](https://nodejs.org/en/about/previous-releases) and future package engine requirements before choosing a runtime patch; current installation is not a project pin. For backend, use [official Python Windows installers/manager](https://www.python.org/downloads/windows/) for a separately approved compatible runtime; preserve existing 3.11 and create a project-local environment only when needed. Optional GitHub tooling comes from [GitHub CLI](https://cli.github.com/). For future local containers, first start the existing Desktop app and validate server/WSL/virtualization requirements using [Docker's Windows documentation](https://docs.docker.com/desktop/setup/install/windows-install/); do not reinstall merely because the engine was unavailable. These sources were consulted on the audit date; no private project files were uploaded.

## Readiness assessment

Ready for the current preparation/configuration work. Not yet verified for Android builds, real device tests, containerized services or an approved full-stack dependency build. Those actions are intentionally outside this phase. Missing future tools are documented, not installed or represented as a preparation success for application development. Re-audit before the next explicitly assigned dependent task; no automatic Phase 2 transition.
