# 🚀 SkillForge — AI-Powered Student Skills & Career Development Platform
### *Looplearn Hackathon 2026 | Problem Statement 03 (PS-03: Education)*
**Theme**: UN Sustainable Development Goals — **SDG 4 (Quality Education)** & **SDG 8 (Decent Work & Economic Growth)**

---

## 🌟 Executive Summary
**SkillForge** is an enterprise-grade AI and microservices platform designed to eliminate the ambiguity students face when transitioning into technology careers. By combining object-oriented skill analysis, grounded RAG knowledge retrieval, and autonomous agentic planning, SkillForge evaluates a student's current proficiency, calculates exact industry role gaps, and synthesizes structured, milestone-driven career roadmaps.

---

## 🏆 14 Looplearn Training Modules Compliance Matrix

| Looplearn Module | Component in SkillForge | Evidence & Implementation |
| :--- | :--- | :--- |
| **1. Python + OOP** | `python-service/app/core/analyzer.py` | `SkillAnalyzer`, `SkillGapCalculator`, `RoadmapGenerator` classes with Encapsulation & Inheritance. |
| **2. Web Development** | `frontend/src/` | Responsive React 18 + Vite + Tailwind CSS dashboard with interactive charts and badges. |
| **3. Linux + Shell** | `scripts/setup.sh`, `scripts/deploy.sh` | Automated Bash & PowerShell environment initialization and deployment scripts. |
| **4. Git & GitHub** | Project Root, `.gitignore`, Commit conventions | Structured multi-tier folder hierarchy, Conventional Commits, clean documentation. |
| **5. MERN Auth** | `backend/auth-service/` | Stateless JWT tokens, bcrypt password hashing, login & registration endpoints. |
| **6. Authorization & RBAC** | `backend/auth-service/src/middleware/auth.js` | 3 Distinct user roles: `student`, `mentor`, `admin`. |
| **7. Docker** | `docker/Dockerfile.*`, `docker-compose.yml` | Multi-stage Dockerfiles and 6-service orchestration network. |
| **8. Generative AI** | `ai-service/rag_engine.py` | Curriculum advice, project suggestions, and individualized student feedback. |
| **9. Agentic AI** | `ai-service/agent.py` | 4-Tool Autonomous Career Planning Agent implementing a ReAct reasoning trace. |
| **10. RAG** | `ai-service/knowledge_base/` | Grounded semantic retrieval across tech roadmaps and course catalogs. |
| **11. Kubernetes** | `kubernetes/*.yaml` | Production K8s Deployments, Services (LoadBalancer), ConfigMaps, and Secrets. |
| **12. API Gateway** | `backend/api-gateway/src/server.js` | Reverse-proxy gateway routing traffic to auth, core, AI, and python microservices. |
| **13. Microservices** | `backend/`, `python-service/`, `ai-service/` | Decoupled microservices communicating over REST APIs. |
| **14. Terraform / IaC** | `terraform/*.tf` | Infrastructure as Code provisioning AWS VPC, Subnets, and container clusters. |

---

## 🏛️ System Architecture

```text
React 18 Frontend (:3000)
       │
       ▼
Central API Gateway (:5000)
       ├───► Auth Service (:5001)        [JWT + RBAC + MongoDB]
       ├───► Core Service (:5002)        [Profiles, Quizzes, Mentorship]
       ├───► AI & RAG Service (:5003)    [Knowledge Store + 4-Tool Agent]
       └───► Python Microservice (:8000) [SkillAnalyzer + GapCalculator + RoadmapEngine]
```

---

## ⚡ Quick Start & Setup

### Prerequisites
- **Node.js** (v18+)
- **Python** (v3.10+)
- **Docker & Docker Compose** *(Optional for local runs)*

### Option 1: Automated Script (Linux / macOS)
```bash
chmod +x scripts/setup.sh scripts/deploy.sh
./scripts/setup.sh
./scripts/deploy.sh
```

### Option 2: Windows 1-Click Launch
```powershell
# In PowerShell:
.\scripts\setup.ps1
.\scripts\start_dev.bat
```

### Option 3: Docker Compose
```bash
docker-compose up --build
```

Access the web portal at **`http://localhost:3000`** and the API Gateway at **`http://localhost:5000`**.

---

## 🧪 Testing the Python OOP Microservice
Unit tests validate the core calculation and gap logic:
```bash
cd python-service
pytest tests/
```

---

## 📱 Live Demo Walkthrough
1. **Student Dashboard**: Explore current skills, readiness percentage, and project portfolio.
2. **Interactive Assessments**: Take domain quizzes (Python, Web Dev, DevOps, AI, Git, Database) and receive instant grading with explanations.
3. **AI Career Roadmap**: Select a target career goal (e.g. *AI Engineer* or *DevOps Specialist*) and trigger the **Autonomous Career Planning Agent** to inspect the step-by-step tool reasoning.
4. **RAG Knowledge Assistant**: Ask the chatbot technical curriculum queries and observe verified citations.
5. **Mentor / Admin Hub**: Switch roles in the top navbar to inspect student cohorts and curate new learning resources.
6. **DevOps Modal**: Click **"DevOps Topology"** in the top bar to view the live Docker, K8s, and Terraform configurations.

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
