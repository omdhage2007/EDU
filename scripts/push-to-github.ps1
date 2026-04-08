# Push EduLens to GitHub (run in PowerShell from project root or any folder)
# Prerequisites: Git installed, GitHub account, empty repo created at github.com/new
#
# Usage:
#   .\scripts\push-to-github.ps1 -GitHubUser "yourusername" -RepoName "edulens-v2"
#
param(
  [Parameter(Mandatory = $true)]
  [string]$GitHubUser,
  [string]$RepoName = "edulens-v2"
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $PSScriptRoot
if (-not (Test-Path "$Root\package.json")) {
  $Root = Get-Location
}

$Git = "C:\Program Files\Git\bin\git.exe"
if (-not (Test-Path $Git)) {
  Write-Host "Git not found at $Git — install Git for Windows or fix the path in this script." -ForegroundColor Red
  exit 1
}

$RemoteUrl = "https://github.com/$GitHubUser/$RepoName.git"
Set-Location $Root

Write-Host "Repository root: $Root" -ForegroundColor Cyan
& $Git status -sb

$existing = & $Git remote get-url origin 2>$null
if ($LASTEXITCODE -eq 0) {
  Write-Host "Remote 'origin' already set to: $existing" -ForegroundColor Yellow
  $use = Read-Host "Push to this URL? (y/n)"
  if ($use -ne "y") { exit 0 }
} else {
  Write-Host "Adding remote: $RemoteUrl" -ForegroundColor Green
  & $Git remote add origin $RemoteUrl
}

Write-Host "`nPushing branch 'main' to origin ..." -ForegroundColor Cyan
Write-Host "(GitHub will ask you to log in — use a Personal Access Token as password if prompted.)`n" -ForegroundColor Yellow
& $Git push -u origin main

if ($LASTEXITCODE -eq 0) {
  Write-Host "`nDone. Open: https://github.com/$GitHubUser/$RepoName" -ForegroundColor Green
  Write-Host "Next: Netlify -> Add new site -> Import from GitHub -> select this repo." -ForegroundColor Cyan
}
