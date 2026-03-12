# Start server in the background
$serverPath = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $serverPath

# Check if server is already running on port 3000
$port = 3000
$existingProcess = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($existingProcess) {
    Write-Host "Server is already running on port $port"
    exit
}

# Start the server
Write-Host "Starting Node.js server on port $port..."
Start-Process -NoNewWindow -FilePath "npm" -ArgumentList "start" -WorkingDirectory $serverPath

# Wait a moment for server to start
Start-Sleep -Seconds 3

# Open in browser
Start-Process "http://localhost:3000"

Write-Host "Server started! Accessing http://localhost:3000"
