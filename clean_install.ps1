# Clean Install Script for F1Hub Monorepo
Write-Host "🏎️  Starting Clean Install for F1Hub..." -ForegroundColor Cyan

# 1. Kill Node processes to free up ports and file locks
Write-Host "1. Stopping existing Node.js processes..." -ForegroundColor Yellow
Stop-Process -Name "node" -ErrorAction SilentlyContinue -Force
Write-Host "   Processes stopped." -ForegroundColor Green

# 2. Define paths to clean
$pathsToClean = @(
    "node_modules",
    "package-lock.json",
    "apps\backend\node_modules",
    "apps\backend\package-lock.json",
    "apps\frontend\node_modules",
    "apps\frontend\package-lock.json",
    "apps\frontend\.next"
)

# 3. Clean files
Write-Host "2. Cleaning directories and lockfiles..." -ForegroundColor Yellow
foreach ($path in $pathsToClean) {
    if (Test-Path $path) {
        Write-Host "   Removing $path..."
        Remove-Item -Path $path -Recurse -Force -ErrorAction SilentlyContinue
    }
}
Write-Host "   Cleanup complete." -ForegroundColor Green

# 4. Install dependencies
Write-Host "3. Installing dependencies (Root)..." -ForegroundColor Yellow
Write-Host "   This will install dependencies for ALL workspaces."
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install failed!" -ForegroundColor Red
    exit 1
}
Write-Host "   Dependencies installed successfully." -ForegroundColor Green

# 5. Summary
Write-Host "`n✅ Clean install complete!" -ForegroundColor Green
Write-Host "To start the app:"
Write-Host "   1. Backend: npm run dev:backend"
Write-Host "   2. Frontend: npm run dev:frontend"
