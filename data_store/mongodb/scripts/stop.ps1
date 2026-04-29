#Requires -Version 5.1
<#
.SYNOPSIS
    Gracefully stops the local Student Loan mongod process.

.DESCRIPTION
    Sends a shutdown command to mongod via mongosh. Falls back to terminating
    the process directly if mongosh is unavailable.

.EXAMPLE
    .\scripts\stop.ps1
#>

[CmdletBinding()]
param(
    [int]$Port = 27017
)

$ErrorActionPreference = "SilentlyContinue"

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
Write-Host "Stopping Student Loan MongoDB..." -ForegroundColor Cyan

if (-not (Test-PortOpen $Port)) {
    Write-Host "  MongoDB is not running on port $Port." -ForegroundColor Yellow
    exit 0
}

# Prefer graceful shutdown via mongosh
$mongoshExe = Find-Executable "mongosh"
$stopped    = $false

if ($mongoshExe) {
    Write-Host "  Sending shutdown command via mongosh..." -ForegroundColor DarkGray
    & $mongoshExe "mongodb://localhost:$Port/admin" --quiet `
        --eval "db.adminCommand({ shutdown: 1, force: true })" 2>$null
    Start-Sleep -Milliseconds 2000
    if (-not (Test-PortOpen $Port)) { $stopped = $true }
}

# Fallback: terminate process
if (-not $stopped) {
    Write-Host "  Graceful shutdown failed — terminating mongod process..." -ForegroundColor Yellow
    Get-Process mongod -ErrorAction SilentlyContinue | Stop-Process -Force
    Start-Sleep -Milliseconds 1500
    if (-not (Test-PortOpen $Port)) { $stopped = $true }
}

if ($stopped) {
    Write-Host "  [OK]  MongoDB stopped." -ForegroundColor Green
} else {
    Write-Host "  [FAIL]  Could not confirm MongoDB stopped on port $Port." -ForegroundColor Red
    exit 1
}
Write-Host ""
