# Tracked + untracked via shared Node script (Git for Windows / PowerShell).
$ErrorActionPreference = "Stop"

$repoRoot = git rev-parse --show-toplevel
$nodeScript = Join-Path $repoRoot "scripts/git/require-clean.mjs"

if (-not (Test-Path $nodeScript)) {
	Write-Error "Missing $nodeScript"
}

& node $nodeScript
if ($LASTEXITCODE -ne 0) {
	exit $LASTEXITCODE
}