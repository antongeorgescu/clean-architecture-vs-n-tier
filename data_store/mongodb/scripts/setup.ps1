#Requires -Version 5.1
<#
.SYNOPSIS
    One-time setup for the Student Loan local MongoDB instance (no Docker).

.DESCRIPTION
    1. Installs MongoDB Community Server + mongosh via winget if not present.
    2. Creates a project-local data directory (mongodb/data/).
    3. Writes a mongod.cfg tuned for local development.
    4. Starts mongod as a background process.
    5. Waits for the server to accept connections.
    6. Runs the collection/index init script.
    7. Runs the seed data script.

.EXAMPLE
    .\scripts\setup.ps1
#>

[CmdletBinding()]
param()

$ErrorActionPreference = "Stop"

# ── Paths ──────────────────────────────────────────────────────────────────
$ScriptDir  = Split-Path -Parent $MyInvocation.MyCommand.Path
$MongoRoot  = Split-Path -Parent $ScriptDir           # …/data_store/mongodb
$DataDir    = Join-Path $MongoRoot "data\db"
$LogDir     = Join-Path $MongoRoot "data\logs"
$ConfigFile = Join-Path $MongoRoot "mongod.cfg"
$PidFile    = Join-Path $MongoRoot "data\mongod.pid"
$InitScript = Join-Path $MongoRoot "init\local_init.js"
$SeedScript = Join-Path $MongoRoot "seed\seed.js"
$Port       = 27017

# ── Utility ─────────────────────────────────────────────────────────────────
function Write-Step([string]$Msg) {
    Write-Host "  >> $Msg" -ForegroundColor Cyan
}
function Write-OK([string]$Msg) {
    Write-Host "  [OK]  $Msg" -ForegroundColor Green
}
function Write-Fail([string]$Msg) {
    Write-Host "  [FAIL]  $Msg" -ForegroundColor Red
}

function Refresh-EnvPath {
    $env:PATH = [System.Environment]::GetEnvironmentVariable('PATH', 'Machine') + ';' +
                [System.Environment]::GetEnvironmentVariable('PATH', 'User')
}

function Test-PortOpen([int]$Port) {
    try {
        $tcp = [System.Net.Sockets.TcpClient]::new()
        $connect = $tcp.BeginConnect("127.0.0.1", $Port, $null, $null)
        $wait = $connect.AsyncWaitHandle.WaitOne(500, $false)
        $tcp.Close()
        return $wait
    } catch {
        return $false
    }
}

function Find-Executable([string]$Name) {
    $cmd = Get-Command $Name -ErrorAction SilentlyContinue
    if ($cmd) { return $cmd.Source }

    # Fallback: scan common MongoDB install locations
    $candidates = @(
        "C:\Program Files\MongoDB\Server\8.2\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\8.0\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\7.0\bin\$Name.exe",
        "C:\Program Files\MongoDB\Server\6.0\bin\$Name.exe"
    )
    # Also scan dynamically in case of other versions
    $dynFound = Get-ChildItem "C:\Program Files\MongoDB\Server" -Recurse -Filter "$Name.exe" -ErrorAction SilentlyContinue |
                Select-Object -First 1 -ExpandProperty FullName
    if ($dynFound) { return $dynFound }
    foreach ($c in $candidates) {
        if (Test-Path $c) { return $c }
    }
    return $null
}

# ── Banner ──────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "=========================================" -ForegroundColor Yellow
Write-Host "  Student Loan DB - Local Setup (no Docker)" -ForegroundColor Yellow
Write-Host "=========================================" -ForegroundColor Yellow
Write-Host ""

# ── Step 1: Install MongoDB if missing ──────────────────────────────────────
Write-Step "Checking for mongod..."
$mongodExe = Find-Executable "mongod"

if (-not $mongodExe) {
    Write-Step "mongod not found. Installing MongoDB via winget..."

    if (-not (Get-Command winget -ErrorAction SilentlyContinue)) {
        Write-Fail "winget is not available on this machine."
        Write-Host "  => Please install MongoDB Community manually from:" -ForegroundColor Yellow
        Write-Host "     https://www.mongodb.com/try/download/community" -ForegroundColor Yellow
        Write-Host "  => Then re-run this script." -ForegroundColor Yellow
        exit 1
    }

    # MongoDB Community Server
    winget install --id MongoDB.Server --silent `
        --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -ne 0) {
        Write-Host "  winget install/upgrade exited with code $LASTEXITCODE - checking if mongod is available anyway..." -ForegroundColor Yellow
    }

    Refresh-EnvPath
    $mongodExe = Find-Executable "mongod"

    if (-not $mongodExe) {
        Write-Fail "winget install of MongoDB.Server failed and mongod could not be found. Install manually from https://www.mongodb.com/try/download/community"
        exit 1
    }
    Write-OK "MongoDB installed: $mongodExe"
} else {
    Write-OK "mongod found: $mongodExe"
}

# ── Step 2: Install mongosh if missing ──────────────────────────────────────
Write-Step "Checking for mongosh..."
$mongoshExe = Find-Executable "mongosh"

if (-not $mongoshExe) {
    Write-Step "mongosh not found. Installing MongoDB Shell via winget..."
    winget install --id MongoDB.Shell --silent `
        --accept-package-agreements --accept-source-agreements
    if ($LASTEXITCODE -ne 0) {
        Write-Fail "winget install of MongoDB.Shell failed."
        exit 1
    }
    Refresh-EnvPath
    $mongoshExe = Find-Executable "mongosh"
}

if (-not $mongoshExe) {
    Write-Fail "mongosh still not found. Install manually from https://www.mongodb.com/try/download/shell"
    exit 1
}
Write-OK "mongosh found: $mongoshExe"

# ── Step 3: Stop any existing mongod on the target port ─────────────────────
Write-Step "Checking for existing mongod on port $Port..."
if (Test-PortOpen $Port) {
    Write-Host "  Port $Port is already in use. Attempting to stop existing mongod..." -ForegroundColor Yellow
    Get-Process mongod -ErrorAction SilentlyContinue | Stop-Process -Force -ErrorAction SilentlyContinue
    Start-Sleep -Milliseconds 1500
}

# ── Step 4: Create data directories ─────────────────────────────────────────
Write-Step "Creating data directories..."
New-Item -ItemType Directory -Force -Path $DataDir | Out-Null
New-Item -ItemType Directory -Force -Path $LogDir  | Out-Null
Write-OK "Directories ready: $DataDir"

# ── Step 5: Write mongod.cfg ─────────────────────────────────────────────────
Write-Step "Writing mongod.cfg..."
$cfgContent = @"
# Student Loan DB - local development configuration
# Generated by setup.ps1 - safe to edit

storage:
  dbPath: $($DataDir.Replace('\', '/'))

net:
  port: $Port
  bindIp: 127.0.0.1

systemLog:
  destination: file
  path: $($LogDir.Replace('\', '/') + '/mongod.log')
  logAppend: true
  verbosity: 0

processManagement:
  pidFilePath: $($PidFile.Replace('\', '/'))

# Authentication is DISABLED for local development.
# Enable before exposing to any non-localhost network.
# security:
#   authorization: enabled
"@

$cfgContent | Out-File -FilePath $ConfigFile -Encoding utf8 -Force
Write-OK "mongod.cfg written: $ConfigFile"

# ── Step 6: Start mongod ─────────────────────────────────────────────────────
Write-Step "Starting mongod..."
$mongodArgs = "--config `"$ConfigFile`""
$proc = Start-Process -FilePath $mongodExe `
    -ArgumentList $mongodArgs `
    -NoNewWindow -PassThru

if (-not $proc -or $proc.HasExited) {
    Write-Fail "mongod failed to start. Check: $LogDir\mongod.log"
    exit 1
}
Write-OK "mongod started (PID: $($proc.Id))"

# ── Step 7: Wait for server to be ready ─────────────────────────────────────
Write-Step "Waiting for mongod to accept connections (up to 30 s)..."
$maxRetries = 30
$connected  = $false

for ($i = 1; $i -le $maxRetries; $i++) {
    if (Test-PortOpen $Port) {
        # Double-check with a real ping
        $ping = & $mongoshExe --quiet --eval "db.adminCommand('ping').ok" 2>$null
        if ($ping -eq "1") { $connected = $true; break }
    }
    Write-Host "    [$i/$maxRetries] Not ready yet..." -ForegroundColor DarkGray
    Start-Sleep -Milliseconds 1000
}

if (-not $connected) {
    Write-Fail "mongod did not become ready in time. Check: $LogDir\mongod.log"
    exit 1
}
Write-OK "MongoDB is accepting connections on port $Port."

# ── Step 8: Run collection init ──────────────────────────────────────────────
Write-Step "Initialising collections and indexes..."
& $mongoshExe "mongodb://localhost:$Port" "$InitScript"
if ($LASTEXITCODE -ne 0) {
    Write-Fail "Init script failed. Run manually: mongosh ""mongodb://localhost:$Port"" ""$InitScript"""
    exit 1
}
Write-OK "Collections and indexes created."

# ── Step 9: Run seed data ────────────────────────────────────────────────────
Write-Step "Loading seed data..."
& $mongoshExe "mongodb://localhost:$Port/studentloan_db" "$SeedScript"
if ($LASTEXITCODE -ne 0) {
    Write-Fail "Seed script failed. Run manually: mongosh ""mongodb://localhost:$Port/studentloan_db"" ""$SeedScript"""
    exit 1
}
Write-OK "Seed data loaded."

# ── Summary ──────────────────────────────────────────────────────────────────
Write-Host ""
Write-Host "=========================================" -ForegroundColor Green
Write-Host "  Setup complete!" -ForegroundColor Green
Write-Host "=========================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Connection string : mongodb://localhost:$Port/studentloan_db" -ForegroundColor Yellow
Write-Host "  Compass URI        : mongodb://localhost:$Port" -ForegroundColor Yellow
Write-Host "  Log file           : $LogDir\mongod.log" -ForegroundColor Yellow
Write-Host ""
Write-Host "  Start MongoDB  : .\scripts\start.ps1" -ForegroundColor DarkGray
Write-Host "  Stop  MongoDB  : .\scripts\stop.ps1" -ForegroundColor DarkGray
Write-Host ""
