#!/bin/bash

echo "🚀 MindAI Backend Quick Start"
echo "============================="
echo ""

# Check if in correct directory
if [ ! -d "backend" ]; then
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# Check Python
echo "Checking Python installation..."
if command -v python3 &> /dev/null; then
    python_version=$(python3 --version)
    echo "✅ $python_version"
else
    echo "❌ Python not found. Please install Python 3.10+"
    exit 1
fi

# Check PostgreSQL
echo "Checking PostgreSQL..."
if command -v psql &> /dev/null; then
    pg_version=$(psql --version)
    echo "✅ $pg_version"
else
    echo "⚠️  PostgreSQL not found. Please install PostgreSQL 14+"
fi

echo ""
echo "📦 Installing Python dependencies..."
cd backend
python3 -m pip install -r requirements.txt

echo ""
echo "📝 Setup .env file"
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created .env file from template"
    echo "⚠️  Please update .env with your database credentials and API keys"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "🗄️  Database Setup"
echo "Run these commands manually:"
echo "  createdb mindai_db"
echo "  alembic upgrade head"
echo "  python3 seed_data.py"

echo ""
echo "✨ Setup Complete!"
echo ""
echo "Next steps:"
echo "1. Update backend/.env with your configuration"
echo "2. Create database: createdb mindai_db"
echo "3. Run migrations: alembic upgrade head"
echo "4. Seed data: python3 seed_data.py"
echo "5. Start server: uvicorn main:app --reload"
echo ""
echo "Frontend setup:"
echo "1. cd .. (back to root)"
echo "2. npm install"
echo "3. Update src/services/apiClient.ts with backend URL"
echo "4. npm start"
echo ""
echo "📚 See INTEGRATION_GUIDE.md for detailed instructions"

cd ..
