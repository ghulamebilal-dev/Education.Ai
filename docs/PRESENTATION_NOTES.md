# SkillForge - Hackathon Presentation & Pitch Script (5-7 Minutes)

## 1. Problem Definition & SDG Alignment (1 min)
- **The Challenge**: Students aspire to tech careers but face severe ambiguity around missing skills, what projects to build, and structured roadmaps.
- **UN SDG 4 & 8**: Directly targets SDG 4.4 (youth technical skill acquisition) and SDG 8.6 (reducing unemployment through structured upskilling).

## 2. Our Solution: SkillForge (1 min)
- An AI-powered full-stack platform integrating:
  1. Automated 6-Domain Skill Assessments
  2. Python OOP Gap & Proficiency Analyzer
  3. Grounded RAG Knowledge Assistant
  4. Autonomous Multi-Tool Career Planning Agent

## 3. Technical Architecture (1.5 mins)
- **Frontend**: Responsive React 18 single page application with role-aware views (Student, Mentor, Admin).
- **Backend Microservices**: Central API Gateway routing to Auth, Core, AI, and Python services.
- **Python OOP**: Strict object-oriented design with `SkillAnalyzer`, `SkillGapCalculator`, and `RoadmapGenerator` classes.
- **AI & RAG**: Zero-hallucination grounded knowledge base with a 4-tool ReAct Agent loop.

## 4. DevOps, Containers & IaC (1.5 mins)
- Full containerization with **Docker Compose** across 6 services.
- Production-grade **Kubernetes manifests** (Deployments, LoadBalancer Services, ConfigMaps, Secrets, Probes).
- **Terraform** configuration provisioning AWS VPC, Subnets, and EKS/ECS clusters.
- Automated `setup.sh` and `deploy.sh` scripts.

## 5. Live Demo Flow (1 min)
1. Showcase student dashboard with live readiness score.
2. Complete interactive domain assessment -> instant scoring and explanation review.
3. Switch career goal -> execute Career Planning Agent -> observe step-by-step tool trace.
4. Interact with RAG chatbot with source citations.
5. Show Mentor/Admin console and DevOps topology modal.
