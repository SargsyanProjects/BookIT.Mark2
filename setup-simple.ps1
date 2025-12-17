# Simple BOOKIT Setup Script
Write-Host "BOOKIT Setup Script" -ForegroundColor Cyan
Write-Host "===================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "Node.js: $nodeVersion, npm: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js not found. Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npm run db:generate

# Create .env if it doesn't exist
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    $randomNum = Get-Random -Minimum 1000 -Maximum 9999
    $envText = "DATABASE_URL=`"postgresql://postgres:postgres@localhost:5432/bookit?schema=public`"`r`nJWT_SECRET=`"bookit-secret-key-$randomNum`"`r`nNEXT_PUBLIC_APP_URL=`"http://localhost:3000`""
    [System.IO.File]::WriteAllText(".env", $envText)
    Write-Host ".env file created" -ForegroundColor Green
}

Write-Host ""
Write-Host "Attempting to create database..." -ForegroundColor Yellow
node scripts/create-db.js
# Continue even if database creation fails

Write-Host ""
Write-Host "Pushing database schema..." -ForegroundColor Yellow
npm run db:push

if ($LASTEXITCODE -ne 0) {
    Write-Host "Database setup failed. Check your DATABASE_URL in .env file" -ForegroundColor Yellow
    Write-Host "You can update .env and run: npm run db:push" -ForegroundColor Cyan
} else {
    Write-Host "Seeding database..." -ForegroundColor Yellow
    npm run db:seed
}

Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host "App will be at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

npm run dev




