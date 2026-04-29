#Requires -Version 5.1
<#
.SYNOPSIS
    Starts the local Student Loan mongod process.

.DESCRIPTION
    Reads the project-local mongod.cfg and launches mongod in the background.
    If a mongod process is already listening on the configured port it exits early.

.EXAMPLE
    .\scripts\start.ps1
#>

[CmdletBinding()]
param(
    [int]$Port = 27017
)

$ErrorActionPreference = "Stop"

$ScriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$MongoRoot  = Split-Path -Parent $ScriptDir
$ConfigFile = Join-Path $MongoRoot "mongod.cfg"
$LogDir     = Join-Path $MongoRoot "data\logs"

function Test-PortOpen([int]$p) {
    try {
        $tcp = [System.Net.Sockets.TcpClient]::new()
        $wait = $tcp.BeginConnect("127.0.0.1", $p, $null, $null).AsyncWaitHandle.WaitOne(500, $false)
        $tcp.Close()
        return $wait
    } catch { return $false }
}

function Find-Executable([string]$Name) {
    $cmd = Get-Command $Name -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }
    $candidate = @(
        "C:\Program Files\MongoDB\Server\8.2\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\8.0\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\7.0\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\6.0\bin\$Name.exe"
    ) | Where-Object { Test-Path $_ } | Select-Object -First 1
    if ($candidate) { return $candidate }
    $dynFound = Get-ChildItem "C:\Program Files\MongoDB\Server" -Recurse -Filter "$Name.exe" -ErrorAction SilentlyContinue |
                Select-Object -First 1 -ExpandProperty FullName
    if ($dynFound) { return $dynFound }
}

Write-Host ""
Write-Host "Starting Student Loan MongoDB..." -ForegroundColor Cyan

# Already running?
if (Test-PortOpen $Port) {
    Write-Host "  MongoDB is already running on port $Port." -ForegroundColor Green
    Write-Host "  Connection: mongodb://localhost:$Port/studentloan_db" -ForegroundColor Yellow
    exit 0
}

if (-not (Test-Path $ConfigFile)) {
    Write-Host "  mongod.cfg not found at: $ConfigFile" -ForegroundColor Red
    Write-Host "  Run setup.ps1 first." -ForegroundColor Yellow
    exit 1
}

$mongodExe = Find-Executable "mongod"
if (-not $mongodExe) {
    Write-Host "  mongod not found. Run setup.ps1 to install MongoDB." -ForegroundColor Red
    exit 1
}

$proc = Start-Process -FilePath $mongodExe `
    -ArgumentList "--config `"$ConfigFile`"" `
    -NoNewWindow -PassThru

if (-not $proc -or $proc.HasExited) {
    Write-Host "  Failed to start mongod. Check: $LogDir\mongod.log" -ForegroundColor Red
    exit 1
}

# Wait up to 20 s
$ready = $false
for ($i = 1; $i -le 20; $i++) {
    if (Test-PortOpen $Port) { $ready = $true; break }
    Start-Sleep -Milliseconds 1000
    Write-Host "  [$i/20] Waiting..." -ForegroundColor DarkGray
}

if ($ready) {
    Write-Host "  [OK]  mongod running (PID: $($proc.Id))" -ForegroundColor Green
    Write-Host "  Connection: mongodb://localhost:$Port/studentloan_db" -ForegroundColor Yellow
} else {
    Write-Host "  [FAIL]  mongod did not start in time. Check: $LogDir\mongod.log" -ForegroundColor Red
    exit 1
}
Write-Host ""
