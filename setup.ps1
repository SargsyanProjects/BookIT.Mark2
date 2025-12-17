# BOOKIT Setup Script for Windows PowerShell

Write-Host "BOOKIT Setup Script" -ForegroundColor Cyan
Write-Host "===================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    $npmVersion = npm --version
    Write-Host "✓ Node.js version: $nodeVersion" -ForegroundColor Green
    Write-Host "✓ npm version: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js is not installed or not in PATH" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Node.js from: https://nodejs.org/" -ForegroundColor Yellow
    Write-Host "After installation, restart your terminal and run this script again." -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "Installing dependencies..." -ForegroundColor Yellow
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to install dependencies" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Dependencies installed" -ForegroundColor Green
Write-Host ""

Write-Host "Generating Prisma client..." -ForegroundColor Yellow
npm run db:generate

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to generate Prisma client" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Prisma client generated" -ForegroundColor Green
Write-Host ""

# Create .env file if it doesn't exist
Write-Host "Setting up environment configuration..." -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    
    # Default database configuration (user can update later)
    $defaultDbUrl = "postgresql://postgres:postgres@localhost:5432/bookit?schema=public"
    $randomNum = Get-Random -Minimum 1000 -Maximum 9999
    $defaultJwtSecret = "bookit-super-secret-jwt-key-change-in-production-min-32-chars-$randomNum"
    $defaultAppUrl = "http://localhost:3000"
    
    $envContent = "DATABASE_URL=`"$defaultDbUrl`"`r`nJWT_SECRET=`"$defaultJwtSecret`"`r`nNEXT_PUBLIC_APP_URL=`"$defaultAppUrl`""
    
    $envContent | Out-File -FilePath ".env" -Encoding utf8
    Write-Host "✓ .env file created with default configuration" -ForegroundColor Green
    Write-Host "  Default DATABASE_URL: $defaultDbUrl" -ForegroundColor Cyan
    Write-Host "  You can update this in .env file if needed" -ForegroundColor Yellow
} else {
    Write-Host "✓ .env file already exists" -ForegroundColor Green
}

# Read DATABASE_URL from .env
$envContent = Get-Content ".env" -Raw
$dbUrlMatch = $envContent -match 'DATABASE_URL\s*=\s*"([^"]+)"'
if ($dbUrlMatch) {
    Write-Host "✓ Found DATABASE_URL in .env file" -ForegroundColor Green
} else {
    Write-Host "✗ DATABASE_URL not found in .env file" -ForegroundColor Red
    Write-Host "Please add DATABASE_URL to .env file" -ForegroundColor Yellow
    exit 1
}

# Try to automatically create the database
Write-Host ""
Write-Host "Attempting to create database automatically..." -ForegroundColor Yellow
node scripts/create-db.js

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "⚠ Could not create database automatically" -ForegroundColor Yellow
    Write-Host "This is normal if:" -ForegroundColor Yellow
    Write-Host "  - PostgreSQL is not installed locally" -ForegroundColor Yellow
    Write-Host '  - You''re using a cloud database (Supabase, Neon, etc.)' -ForegroundColor Yellow
    Write-Host ""
    Write-Host "If using a cloud database, make sure:" -ForegroundColor Yellow
    Write-Host "  1. Your DATABASE_URL in .env is correct" -ForegroundColor Yellow
    Write-Host "  2. The database already exists in your cloud provider" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Continuing with database setup..." -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Pushing database schema..." -ForegroundColor Yellow
npm run db:push

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to push database schema" -ForegroundColor Red
    Write-Host "Please check your DATABASE_URL in .env file" -ForegroundColor Yellow
    exit 1
}

Write-Host "✓ Database schema pushed" -ForegroundColor Green
Write-Host ""

Write-Host "Seeding database..." -ForegroundColor Yellow
npm run db:seed

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to seed database" -ForegroundColor Red
    exit 1
}

Write-Host "✓ Database seeded" -ForegroundColor Green
Write-Host ""

Write-Host "Setup complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Starting development server..." -ForegroundColor Yellow
Write-Host 'The application will be available at: http://localhost:3000' -ForegroundColor Cyan
Write-Host ""

npm run dev



