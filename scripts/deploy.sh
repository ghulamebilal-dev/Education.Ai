#!/usr/bin/env bash
# ==============================================================================
# SkillForge - Docker & Kubernetes Microservices Deployment Script
# ==============================================================================

set -e

echo "🐳 Building and launching SkillForge microservices via Docker Compose..."

docker-compose down --remove-orphans
docker-compose build
docker-compose up -d

echo ""
echo "=============================================================================="
echo "🎉 SkillForge Services are now running!"
echo "------------------------------------------------------------------------------"
echo "🌐 Frontend Portal:         http://localhost:3000"
echo "🚪 Central API Gateway:     http://localhost:5000"
echo "🔐 Auth Service:            http://localhost:5001"
echo "🗄️ Core Profile Service:    http://localhost:5002"
echo "🤖 AI & RAG Agent Service:  http://localhost:5003"
echo "🐍 Python OOP Service:      http://localhost:8000"
echo "=============================================================================="
