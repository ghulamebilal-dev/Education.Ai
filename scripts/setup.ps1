# ==============================================================================
# SkillForge - Windows PowerShell Automated Setup Script
# ==============================================================================

Write-Host "🚀 Starting SkillForge Automated Project Setup on Windows..." -ForegroundColor Cyan

# 1. Setup Python microservice
Write-Host "🐍 Setting up Python OOP Microservice..." -ForegroundColor Green
Set-Location -Path "python-service"
pip install -r requirements.txt
Set-Location -Path ".."

# 2. Setup AI microservice
Write-Host "🤖 Setting up AI, RAG & Agent Microservice..." -ForegroundColor Green
Set-Location -Path "ai-service"
pip install -r requirements.txt
Set-Location -Path ".."

# 3. Setup Backend microservices
Write-Host "📦 Installing Node.js dependencies..." -ForegroundColor Green
Set-Location -Path "backend/auth-service"; npm install; Set-Location -Path "../.."
Set-Location -Path "backend/core-service"; npm install; Set-Location -Path "../.."
Set-Location -Path "backend/api-gateway"; npm install; Set-Location -Path "../.."

# 4. Setup Frontend
Write-Host "🌐 Installing Frontend dependencies..." -ForegroundColor Green
Set-Location -Path "frontend"; npm install; Set-Location -Path ".."

Write-Host "==============================================================================" -ForegroundColor Cyan
Write-Host "✅ SkillForge setup complete! Ready to launch." -ForegroundColor Green
Write-Host "==============================================================================" -ForegroundColor Cyan
