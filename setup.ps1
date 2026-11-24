<#
.SYNOPSIS
  MINDOS one-command setup and runner. Works on Windows PowerShell 5.1 and PowerShell 7+.

.DESCRIPTION
  1. Finds the repo (or clones it if you run this script on its own).
  2. Checks Node.js >= 20 (offers to install it with winget on Windows).
  3. Installs dependencies (npm ci; falls back to npm install).
  4. Runs the independent jobs IN PARALLEL, each with its own log file:
       -Task check:      content (build items.json + lint bank), test, typecheck, lint
       -Task all/build:  lint:content, test, build (next build type-checks and lints itself)
  5. Starts the app and opens your browser.

.PARAMETER Task
  all    (default) install, parallel checks + build, then start the production server
  setup  install + build content only (fastest way to get ready)
  check  install + run content/test/typecheck/lint in parallel, then exit
  build  install + parallel checks + production build, then exit
  dev    install, then start the dev server (hot reload)
  start  start the production server from an existing build

.EXAMPLE
  .\setup.ps1
.EXAMPLE
  .\setup.ps1 -Task dev -Port 3001
.EXAMPLE
  .\setup.ps1 -Task check -SkipInstall
#>
[CmdletBinding()]
param(
  [ValidateSet('all', 'setup', 'check', 'build', 'dev', 'start')]
  [string]$Task = 'all',
  [int]$Port = 3000,
  [switch]$SkipInstall,
  [switch]$NoBrowser,
  [string]$Dir = (Join-Path (Get-Location) 'cognitive-os'),
  [string]$RepoUrl = 'https://github.com/vzsu/cognitive-os.git',
  [string]$Branch = 'ccr-cd65eea2-sj6wln'
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'
$IsWin = ($env:OS -eq 'Windows_NT')

function Say([string]$msg, [string]$color = 'Gray') { Write-Host $msg -ForegroundColor $color }
function Step([string]$msg) { Write-Host ''; Write-Host "==> $msg" -ForegroundColor Cyan }
function Fail([string]$msg) { Write-Host "ERROR: $msg" -ForegroundColor Red; exit 1 }
function Have([string]$cmd) { [bool](Get-Command $cmd -ErrorAction SilentlyContinue) }

function Refresh-Path {
  if (-not $IsWin) { return }
  $machine = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  $user = [Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = "$machine;$user"
}

# Runs a native command and throws on a non-zero exit code.
function Invoke-Native([string]$exe, [string[]]$argv) {
  $prev = $ErrorActionPreference
  $ErrorActionPreference = 'Continue'   # npm writes warnings to stderr; don't treat them as errors
  try { & $exe @argv } finally { $ErrorActionPreference = $prev }
  if ($LASTEXITCODE -ne 0) { throw "'$exe $($argv -join ' ')' failed with exit code $LASTEXITCODE" }
}

function Test-PortFree([int]$p) {
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $iar = $client.BeginConnect('127.0.0.1', $p, $null, $null)
    $ok = $iar.AsyncWaitHandle.WaitOne(300) -and $client.Connected
    return -not $ok
  } catch { return $true } finally { $client.Close() }
}

# ---------------------------------------------------------------- 1. locate repo
Step 'Locating the MINDOS repo'
$root = $null
foreach ($candidate in @($PSScriptRoot, (Get-Location).Path, $Dir)) {
  if (-not $candidate) { continue }
  $pkg = Join-Path $candidate 'package.json'
  if ((Test-Path $pkg) -and ((Get-Content $pkg -Raw) -match '"name":\s*"mindos"')) { $root = $candidate; break }
}
if (-not $root) {
  if (-not (Have 'git')) {
    if ($IsWin) { Fail 'git is not installed. Install it with:  winget install --id Git.Git -e   then re-run.' }
    Fail 'git is not installed.'
  }
  Say "Cloning $RepoUrl ($Branch) into $Dir"
  Invoke-Native 'git' @('clone', '--branch', $Branch, $RepoUrl, $Dir)
  $root = $Dir
}
Set-Location $root
Say "Repo: $root" 'Green'

# ---------------------------------------------------------------- 2. Node.js
Step 'Checking Node.js (needs >= 20)'
function Get-NodeMajor {
  if (-not (Have 'node')) { return 0 }
  $v = (& node -v) -replace '^v', ''
  return [int]($v.Split('.')[0])
}
$major = Get-NodeMajor
if ($major -lt 20) {
  if ($IsWin -and (Have 'winget')) {
    $ans = Read-Host "Node.js >= 20 not found (found: $major). Install Node.js LTS with winget now? [Y/n]"
    if ($ans -eq '' -or $ans -match '^[Yy]') {
      Invoke-Native 'winget' @('install', '--id', 'OpenJS.NodeJS.LTS', '-e', '--accept-source-agreements', '--accept-package-agreements')
      Refresh-Path
      $major = Get-NodeMajor
    }
  }
  if ($major -lt 20) { Fail 'Install Node.js 20 or newer from https://nodejs.org (or: winget install OpenJS.NodeJS.LTS), open a new terminal, and re-run.' }
}
Say "node $(& node -v), npm $(& npm -v)" 'Green'

# ---------------------------------------------------------------- 3. install
if ($Task -ne 'start' -and -not $SkipInstall) {
  Step 'Installing dependencies'
  $needInstall = -not (Test-Path 'node_modules')
  if (-not $needInstall -and (Test-Path 'node_modules/.package-lock.json')) {
    $needInstall = (Get-Item 'package-lock.json').LastWriteTime -gt (Get-Item 'node_modules/.package-lock.json').LastWriteTime
  }
  if ($needInstall) {
    try { Invoke-Native 'npm' @('ci', '--no-audit', '--no-fund') }
    catch {
      Say 'npm ci failed; falling back to npm install' 'Yellow'
      Invoke-Native 'npm' @('install', '--no-audit', '--no-fund')
    }
  } else { Say 'node_modules is up to date (use -SkipInstall to skip this check)' }
}

# ---------------------------------------------------------------- 4. parallel jobs
$LogDir = Join-Path $root '.setup-logs'
New-Item -ItemType Directory -Force -Path $LogDir | Out-Null

function Invoke-Parallel([string[]]$scripts) {
  Step ("Running in parallel: " + ($scripts -join ', '))
  $jobs = @()
  foreach ($s in $scripts) {
    $log = Join-Path $LogDir "$($s -replace ':', '-').log"
    $jobs += Start-Job -Name $s -ArgumentList $root, $s, $log -ScriptBlock {
      param($root, $script, $log)
      $ErrorActionPreference = 'Continue'
      Set-Location $root
      $env:NEXT_TELEMETRY_DISABLED = '1'
      $env:FORCE_COLOR = '0'
      $sw = [Diagnostics.Stopwatch]::StartNew()
      & npm run $script *>&1 | Out-File -FilePath $log -Encoding utf8
      $code = $LASTEXITCODE
      [pscustomobject]@{ Name = $script; Code = $code; Seconds = [math]::Round($sw.Elapsed.TotalSeconds, 1); Log = $log }
    }
  }

  $results = @()
  $pending = @($jobs)
  while ($pending.Count -gt 0) {
    $done = @($pending | Where-Object { $_.State -ne 'Running' -and $_.State -ne 'NotStarted' })
    foreach ($j in $done) {
      $r = Receive-Job $j -ErrorAction SilentlyContinue | Select-Object -Last 1
      if (-not $r) { $r = [pscustomobject]@{ Name = $j.Name; Code = 99; Seconds = 0; Log = (Join-Path $LogDir "$($j.Name -replace ':', '-').log") } }
      if ($r.Code -eq 0) { Say ("  [ OK ] {0,-13} {1,6}s" -f $r.Name, $r.Seconds) 'Green' }
      else { Say ("  [FAIL] {0,-13} {1,6}s  (exit {2})" -f $r.Name, $r.Seconds, $r.Code) 'Red' }
      $results += $r
      Remove-Job $j -Force
    }
    $pending = @($pending | Where-Object { $done -notcontains $_ })
    if ($pending.Count -gt 0) {
      Write-Host ("`r  ... running: " + (($pending | ForEach-Object { $_.Name }) -join ', ') + '          ') -NoNewline
      Start-Sleep -Milliseconds 700
      Write-Host "`r" -NoNewline
    }
  }

  $failed = @($results | Where-Object { $_.Code -ne 0 })
  foreach ($f in $failed) {
    Write-Host ''
    Say "---- last 25 lines of $($f.Name) ($($f.Log)) ----" 'Yellow'
    if (Test-Path $f.Log) { Get-Content $f.Log -Tail 25 | ForEach-Object { Write-Host "  $_" } }
  }
  Say "Logs: $LogDir"
  if ($failed.Count -gt 0) { Fail ("$($failed.Count) job(s) failed: " + (($failed | ForEach-Object { $_.Name }) -join ', ')) }
}

# ---------------------------------------------------------------- 5. server
function Start-Server([string]$script) {
  if (-not (Test-PortFree $Port)) { Fail "Port $Port is already in use. Re-run with -Port <other>." }
  $url = "http://localhost:$Port"
  if (-not $NoBrowser) {
    # Opens the browser once the server answers (max ~2 min).
    Start-Job -Name 'open-browser' -ArgumentList $url -ScriptBlock {
      param($url)
      for ($i = 0; $i -lt 120; $i++) {
        try { Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2 | Out-Null; Start-Process $url; return } catch { Start-Sleep 1 }
      }
    } | Out-Null
  }
  Step "Starting $script server at $url  (Ctrl+C to stop)"
  $env:NEXT_TELEMETRY_DISABLED = '1'
  try { & npm run $script -- -p $Port }
  finally { Get-Job -Name 'open-browser' -ErrorAction SilentlyContinue | Remove-Job -Force }
}

$checks = @('content', 'test', 'typecheck', 'lint')
# next build already type-checks and lints, and it rewrites public/items.json and .next/types,
# so running it next to 'content'/'typecheck' would race. Pair it with read-only jobs instead.
$buildSet = @('lint:content', 'test', 'build')
switch ($Task) {
  'setup' { Invoke-Parallel @('content'); Step 'Ready. Run  .\setup.ps1 -Task dev  to start.' }
  'check' { Invoke-Parallel $checks; Step 'All checks passed.' }
  'build' { Invoke-Parallel $buildSet; Step 'Build ready. Run  .\setup.ps1 -Task start' }
  'dev'   { Invoke-Parallel @('content'); Start-Server 'dev' }
  'start' {
    if (-not (Test-Path '.next/BUILD_ID')) { Fail 'No production build found. Run  .\setup.ps1 -Task build  first.' }
    Start-Server 'start'
  }
  'all'   { Invoke-Parallel $buildSet; Start-Server 'start' }
}
