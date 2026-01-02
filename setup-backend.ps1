# Quick Start Script for MindAI Backend

Write-Host "🚀 MindAI Backend Quick Start" -ForegroundColor Cyan
Write-Host "=============================" -ForegroundColor Cyan
Write-Host ""

# Check if in backend directory
if (-not (Test-Path "backend")) {
    Write-Host "❌ Error: Please run this script from the project root directory" -ForegroundColor Red
    exit 1
}

# Check Python
Write-Host "Checking Python installation..." -ForegroundColor Yellow
try {
    $pythonVersion = python --version 2>&1
    Write-Host "✅ $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Python not found. Please install Python 3.10+" -ForegroundColor Red
    exit 1
}

# Check PostgreSQL
Write-Host "Checking PostgreSQL..." -ForegroundColor Yellow
try {
    $pgVersion = psql --version 2>&1
    Write-Host "✅ $pgVersion" -ForegroundColor Green
} catch {
    Write-Host "⚠️  PostgreSQL not found. Please install PostgreSQL 14+" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📦 Installing Python dependencies..." -ForegroundColor Yellow
Set-Location backend
python -m pip install -r requirements.txt

Write-Host ""
Write-Host "📝 Setup .env file" -ForegroundColor Yellow
if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created .env file from template" -ForegroundColor Green
    Write-Host "⚠️  Please update .env with your database credentials and API keys" -ForegroundColor Yellow
} else {
    Write-Host "✅ .env file already exists" -ForegroundColor Green
}

Write-Host ""
Write-Host "🗄️  Database Setup" -ForegroundColor Yellow
Write-Host "Run these commands manually:" -ForegroundColor Cyan
Write-Host "  createdb mindai_db" -ForegroundColor White
Write-Host "  alembic upgrade head" -ForegroundColor White
Write-Host "  python seed_data.py" -ForegroundColor White

Write-Host ""
Write-Host "✨ Setup Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "1. Update backend/.env with your configuration" -ForegroundColor White
Write-Host "2. Create database: createdb mindai_db" -ForegroundColor White
Write-Host "3. Run migrations: alembic upgrade head" -ForegroundColor White
Write-Host "4. Seed data: python seed_data.py" -ForegroundColor White
Write-Host "5. Start server: uvicorn main:app --reload" -ForegroundColor White
Write-Host ""
Write-Host "Frontend setup:" -ForegroundColor Cyan
Write-Host "1. cd .. (back to root)" -ForegroundColor White
Write-Host "2. npm install" -ForegroundColor White
Write-Host "3. Update src/services/apiClient.ts with backend URL" -ForegroundColor White
Write-Host "4. npm start" -ForegroundColor White
Write-Host ""
Write-Host "📚 See INTEGRATION_GUIDE.md for detailed instructions" -ForegroundColor Yellow

Set-Location ..
