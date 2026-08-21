# SkillForge System Architecture

## Overview
**SkillForge** is an AI-powered student skill assessment, gap analysis, and career roadmapping platform designed under the **Looplearn Hackathon 2026** guidelines, directly addressing **UN SDG 4 (Quality Education)** and **SDG 8 (Decent Work & Economic Growth)**.

The system utilizes a decoupled **Microservices Architecture** with an **API Gateway**, an **Object-Oriented Python Microservice**, a **RAG (Retrieval-Augmented Generation)** knowledge pipeline, and an **Autonomous Multi-Tool Agent**.

---

## 1. High-Level Microservice Diagram

```
┌────────────────────────────────────────────────────────┐
│               React 18 + Vite + Tailwind UI            │
│                 (Port :3000 / Web Client)              │
└───────────────────────────┬────────────────────────────┘
                            │ HTTP / JSON
                            ▼
┌────────────────────────────────────────────────────────┐
│               Central API Gateway (Node.js)            │
│                 (Port :5000 / Express Proxy)           │
└──────┬───────────────┬────────────────┬────────────────┘
       │               │                │                │
       ▼               ▼                ▼                ▼
┌──────────────┐ ┌─────────────┐ ┌─────────────┐ ┌──────────────┐
│ Auth Service │ │Core Service │ │ AI & RAG    │ │ Python OOP   │
│  (Port 5001) │ │ (Port 5002) │ │ Service     │ │ Microservice │
│  JWT + RBAC  │ │ Profile/Quiz│ │ (Port 5003) │ │ (Port 8000)  │
└──────┬───────┘ └──────┬──────┘ └──────┬──────┘ └──────┬───────┘
       │                │               │               │
       ▼                ▼               ▼               ▼
┌──────────────────────────────┐ ┌─────────────┐ ┌──────────────┐
│     MongoDB Datastore        │ │  Curated    │ │ SkillAnalyzer│
│        (Port 27017)          │ │  Knowledge  │ │ GapCalculator│
│                              │ │  Base Docs  │ │ RoadmapEngine│
└──────────────────────────────┘ └─────────────┘ └──────────────┘
```

---

## 2. Service Responsibilities

### A. Frontend Service (Port 3000)
- Built with **React 18**, **Vite**, **Tailwind CSS**, and **Lucide React**.
- Dynamic role switcher (Student, Mentor, Admin).
- Interactive skill management, domain assessment quizzes, roadmap timeline viewer, and embedded RAG knowledge assistant.

### B. API Gateway (Port 5000)
- Single entry-point for all frontend API calls.
- Handles reverse proxying, CORS policy, unified health checks, and service discovery.

### C. Auth Service (Port 5001)
- User registration, login, and profile authorization.
- Uses **bcryptjs** for salt-based password hashing and **jsonwebtoken (JWT)** for stateless session tokens.
- Supports 3 roles: `student`, `mentor`, `admin`.

### D. Core Service (Port 5002)
- Manages student profiles, skills catalogs, and project portfolios.
- Contains 6-domain assessment question bank with instant automated scoring and explanations.
- Manages curated learning resources published by mentors.

### E. Python Microservice (Port 8000)
- Built with **FastAPI** and **Pydantic**.
- Adheres strictly to **Object-Oriented Programming (OOP)** principles:
  - `BaseAnalyzer`: Abstract base class enforcing evaluation contracts.
  - `SkillAnalyzer`: Computes proficiency scores, category distribution, and readiness indices.
  - `SkillGapCalculator`: Compares student profiles against standard industry benchmarks (Full Stack, AI Engineer, DevOps, etc.).
  - `RoadmapGenerator`: Synthesizes 3-phase milestone roadmaps with capstone SDG deliverables.

### F. AI, RAG & Agent Microservice (Port 5003)
- **RAG Engine**: Chunks and indexes curated markdown/JSON knowledge base documents, performing token-frequency context retrieval to eliminate LLM hallucinations.
- **Career Planning Agent**: Autonomous agent implementing 4 discrete tools:
  1. `analyze_student_skills`
  2. `search_learning_resources`
  3. `generate_skill_gap`
  4. `create_career_roadmap`

---

## 3. Containerization & Cloud Deployment
- **Docker Compose**: Orchestrates all 6 microservices on a private bridge network with automated restarts and health probes.
- **Kubernetes (K8s)**: Production manifests including Deployments, Services (LoadBalancer), ConfigMaps, and Secrets.
- **Terraform**: Infrastructure as Code templates for provisioning AWS VPC, Subnets, and EKS/ECS clusters.
