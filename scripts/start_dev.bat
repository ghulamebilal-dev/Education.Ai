@echo off
title SkillForge Development Launcher
echo ==============================================================================
echo 🚀 Launching SkillForge Microservices Platform for Looplearn Hackathon 2026
echo ==============================================================================

echo [1/5] Starting Python OOP Service on :8000...
start "SkillForge Python Service" cmd /k "cd python-service && python main.py"

echo [2/5] Starting AI and RAG Agent Service on :5003...
start "SkillForge AI Service" cmd /k "cd ai-service && python ai_server.py"

echo [3/5] Starting Auth Service on :5001...
start "SkillForge Auth Service" cmd /k "cd backend\auth-service && npm start"

echo [4/5] Starting Core Service on :5002...
start "SkillForge Core Service" cmd /k "cd backend\core-service && npm start"

echo [5/5] Starting API Gateway on :5000...
start "SkillForge API Gateway" cmd /k "cd backend\api-gateway && npm start"

echo Starting Frontend on :3000...
start "SkillForge Frontend" cmd /k "cd frontend && npm run dev"

echo All services dispatched! Open http://localhost:3000 in your browser.
pause
