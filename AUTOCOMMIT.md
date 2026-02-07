# Auto-commit & push script

This repository includes a small PowerShell script that can automatically commit and push local changes on a schedule.

Files added:

- `scripts/auto_commit_and_push.ps1` — run this to watch the repo and push changes periodically.

Usage (recommended):

1. Run from the repository root or let the script change to the repo root:

```powershell
# run with default interval (10 minutes)
.\scripts\auto_commit_and_push.ps1

# customize interval (every 2 minutes) and message prefix
.\scripts\auto_commit_and_push.ps1 -IntervalMinutes 2 -MessagePrefix "work"
```

2. To start the script automatically on login, create a Windows Scheduled Task that runs PowerShell with the above command.

Important notes:

- The script commits everything (`git add -A`) — ensure your `.gitignore` is correct to avoid committing secrets.
- It uses simple timestamped commit messages. You can customize the `-MessagePrefix` argument.
- Running this continuously will create frequent commits; consider longer intervals for large projects.

If you want, I can start this script now in the background for you or help create a Scheduled Task.
