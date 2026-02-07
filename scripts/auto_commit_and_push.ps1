param(
    [int]$IntervalMinutes = 10,
    [string]$MessagePrefix = "auto-commit"
)

# Move to repository root (script is in scripts/)
try {
    $repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..")
    Set-Location $repoRoot
} catch {
    Write-Host "Warning: couldn't determine script path; using current directory. Run this script from the repo root for best results." -ForegroundColor Yellow
}

Write-Host "Auto-commit running in: $(Get-Location)" -ForegroundColor Green
Write-Host "Interval: $IntervalMinutes minute(s) | Message prefix: $MessagePrefix" -ForegroundColor Green

while ($true) {
    try {
        git add -A
        $changes = git status --porcelain
        if ($changes) {
            $ts = Get-Date -Format 'yyyy-MM-dd HH:mm:ss'
            $msg = "$MessagePrefix: $ts"
            git commit -m $msg
            git push
            Write-Host "Committed and pushed at $ts" -ForegroundColor Cyan
        } else {
            Write-Host "No changes to commit at $(Get-Date -Format 'HH:mm:ss')" -ForegroundColor DarkGray
        }
    } catch {
        Write-Host "Error during git operations: $_" -ForegroundColor Red
    }
    Start-Sleep -Seconds ($IntervalMinutes * 60)
}
