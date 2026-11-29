param([switch]$Build, [switch]$Browser, [switch]$Android)
$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot

function Invoke-Checked {
    param([string]$Executable, [string[]]$Arguments)
    & $Executable @Arguments
    if ($LASTEXITCODE -ne 0) { throw "Check failed: $Executable $($Arguments -join ' ')" }
}

Push-Location (Join-Path $projectRoot 'backend')
try {
    $pythonPath = Join-Path (Get-Location) '.venv\Scripts\python.exe'
    if (-not (Test-Path -LiteralPath $pythonPath)) { throw 'Install project dependencies first; see LOCAL_DEVELOPMENT.md.' }
    Invoke-Checked $pythonPath @('-m', 'ruff', 'check', '.')
    Invoke-Checked $pythonPath @('-m', 'ruff', 'format', '--check', '.')
    Invoke-Checked $pythonPath @('-m', 'mypy')
    Invoke-Checked $pythonPath @('-m', 'pytest')
    Invoke-Checked $pythonPath @('-m', 'alembic', 'heads')
} finally { Pop-Location }

Push-Location (Join-Path $projectRoot 'apps\web')
try {
    $env:NEXT_TELEMETRY_DISABLED = '1'
    foreach ($check in @('typecheck', 'lint', 'test')) {
        Invoke-Checked 'npm.cmd' @('run', $check)
    }
    if ($Build) { Invoke-Checked 'npm.cmd' @('run', 'build') }
    if ($Browser) { Invoke-Checked 'npm.cmd' @('run', 'test:e2e') }
} finally { Pop-Location }

if ($Android) {
    Push-Location (Join-Path $projectRoot 'apps\android')
    try { Invoke-Checked '.\gradlew.bat' @('testDebugUnitTest', 'lintDebug', 'assembleDebug') }
    finally { Pop-Location }
}
