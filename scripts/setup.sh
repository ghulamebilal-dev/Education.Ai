#!/usr/bin/env bash
# ==============================================================================
# SkillForge - Looplearn Hackathon 2026 Environment Setup Script
# ==============================================================================

set -e

echo "🚀 Starting SkillForge Automated Project Setup..."

# 1. Verify Prerequisites
echo "🔍 Checking runtime prerequisites..."
command -v node >/dev/null 2>&1 || { echo "❌ Node.js is required but not installed."; exit 1; }
command -v python3 >/dev/null 2>&1 || { echo "❌ Python 3 is required but not installed."; exit 1; }

# 2. Setup Python Microservice
echo "🐍 Setting up Python OOP Microservice..."
cd python-service
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi
source venv/bin/activate
pip install -r requirements.txt
cd ..

# 3. Setup AI & RAG Microservice
echo "🤖 Setting up AI, RAG & Agent Microservice..."
cd ai-service
pip install -r requirements.txt
cd ..

# 4. Setup Backend Microservices & API Gateway
echo "📦 Installing Node.js dependencies for backend services..."
cd backend/auth-service && npm install && cd ../..
cd backend/core-service && npm install && cd ../..
cd backend/api-gateway && npm install && cd ../..

# 5. Setup Frontend
echo "🌐 Installing Frontend dependencies..."
cd frontend && npm install && cd ..

# 6. Copy Environment Config
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "📋 Created .env configuration file from .env.example"
fi

echo "=============================================================================="
echo "✅ SkillForge setup complete! All 14 training module dependencies installed."
echo "👉 Run './scripts/deploy.sh' to launch Docker containers, or run locally."
echo "=============================================================================="
