@echo off
title SkillForge - Complete All-in-One Launcher
color 0A

echo ==============================================================================
echo 🚀 SkillForge: AI-Powered Student Skills & Career Platform
echo    Theme: UN SDG 4 (Quality Education) & SDG 8 (Decent Work)
echo    Looplearn Hackathon 2026 - Problem Statement 03
echo ==============================================================================
echo.

cd /d "%~dp0"

echo [1/4] Checking and Installing Python Dependencies...
pip install -r python-service\requirements.txt --quiet
pip install -r ai-service\requirements.txt --quiet

echo.
echo [2/4] Checking and Installing Node.js Microservice Dependencies...
cd backend\auth-service && call npm install --silent && cd ..\..
cd backend\core-service && call npm install --silent && cd ..\..
cd backend\api-gateway && call npm install --silent && cd ..\..

echo.
echo [3/4] Checking and Installing React Frontend Dependencies...
cd frontend && call npm install --silent && cd ..

echo.
echo [4/4] Launching All Microservices in Parallel...
echo ------------------------------------------------------------------------------

echo Starting Python OOP Microservice on Port 8000...
start "SkillForge [1/6] - Python OOP Service" cmd /k "cd python-service && python main.py"

echo Starting AI, RAG & Agent Microservice on Port 5003...
start "SkillForge [2/6] - AI & RAG Service" cmd /k "cd ai-service && python ai_server.py"

echo Starting Auth & RBAC Microservice on Port 5001...
start "SkillForge [3/6] - Auth Service" cmd /k "cd backend\auth-service && npm start"

echo Starting Core Profile & Quiz Microservice on Port 5002...
start "SkillForge [4/6] - Core Service" cmd /k "cd backend\core-service && npm start"

echo Starting Central API Gateway on Port 5000...
start "SkillForge [5/6] - API Gateway" cmd /k "cd backend\api-gateway && npm start"

echo Starting React Frontend on Port 3000...
start "SkillForge [6/6] - Frontend Portal" cmd /k "cd frontend && npm run dev"

echo.
echo ==============================================================================
echo 🎉 ALL SERVICES SUCCESSFULLY LAUNCHED!
echo.
echo 🌐 Open your web browser at:  http://localhost:3000
echo 🚪 Central API Gateway at:    http://localhost:5000/health
echo 🐍 Python OOP Docs at:        http://localhost:8000/docs
echo 🤖 AI & RAG Docs at:          http://localhost:5003/docs
echo ==============================================================================
echo.
pause
