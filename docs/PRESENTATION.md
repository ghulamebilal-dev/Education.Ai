# SkillForge — Hackathon Presentation Deck
**Looplearn Hackathon 2026 | Problem Statement 03 (Education)**
*Theme: UN Sustainable Development Goals — SDG 4 (Quality Education) & SDG 8 (Decent Work)*

---

## Slide 1: Title Slide
- **Title**: SkillForge — AI-Powered Student Skills & Career Platform
- **Subtitle**: Closing the technical skills gap and democratizing personalized tech roadmapping for youth worldwide.
- **Hackathon**: Looplearn Hackathon 2026 | PS-03
- **SDG Alignment**: UN SDG 4 (Quality Education) & SDG 8 (Decent Work & Economic Growth)
- **Presenter(s)**: LoopLab Society Team

---

## Slide 2: Problem Definition & SDG Alignment
### The Problem for Students:
- **Skill Ambiguity**: Students know their target job titles (AI Engineer, Full-Stack Developer, DevOps Specialist) but cannot quantify what specific skills they are missing.
- **No Milestone-Driven Guidance**: Learning materials are fragmented across YouTube, blogs, and documentation without phased structure.
- **Unverified Competencies**: Self-reported resumes lack standardized verification.

### Direct UN SDG Impact:
- **SDG 4 (Quality Education - Target 4.4)**: Substantially increase the number of youth and adults with relevant technical skills for decent employment.
- **SDG 8 (Decent Work - Target 8.6)**: Reduce the proportion of youth not in employment or training.
- **SDG 10 (Reduced Inequalities)**: Democratizes access to high-tier mentorship and curated industry roadmaps for students everywhere.

---

## Slide 3: The Solution — SkillForge
An integrated full-stack platform combining:
1. **Interactive 6-Domain Assessments**: Quizzes for Python OOP, Web Development, Git & GitHub, DevOps, AI, and Databases with instant grading and explanations.
2. **Python OOP Analytical Microservice**: `SkillAnalyzer`, `SkillGapCalculator`, and `RoadmapGenerator` classes evaluating student readiness against industry benchmarks.
3. **Grounded RAG Knowledge Assistant**: Verified retrieval-augmented generation grounded in curated curricula to eliminate LLM hallucinations.
4. **4-Tool Autonomous Career Planning Agent**: Multi-step ReAct agent generating personalized 3-phase milestone roadmaps with capstone SDG deliverables.

---

## Slide 4: System Architecture & Microservices
- **Frontend**: React 18 + Vite + Tailwind CSS Single-Page Application (`:3000`).
- **Central API Gateway**: Node.js/Express reverse proxy (`:5000`) routing `/api/auth`, `/api/profile`, `/api/ai`, and `/api/python`.
- **Auth Microservice**: JWT token issuance, bcrypt password hashing, and Role-Based Access Control (`:5001`).
- **Core Service**: Student profiles, 6-domain quiz pool, and mentor resource curation (`:5002`).
- **Python OOP Microservice**: FastAPI service (`:8000`) running strict object-oriented calculations.
- **AI & RAG Microservice**: FastAPI server (`:5003`) running the RAG knowledge retriever and agent loop.

---

## Slide 5: AI, RAG & Agentic AI Deep Dive
### Grounded RAG Knowledge Base:
- 13 curated documents covering modern CS curricula, Docker/K8s guides, and SDG frameworks.
- Token-frequency semantic retrieval ensuring every answer is backed by verifiable source citations.

### 4-Tool Autonomous Career Planning Agent:
- 🔧 **Tool 1: `analyze_student_skills(profile)`** → Calls Python service to evaluate proficiency.
- 🔧 **Tool 2: `search_learning_resources(query)`** → Queries RAG knowledge base for tutorials.
- 🔧 **Tool 3: `generate_skill_gap(skills, role)`** → Computes delta against target role benchmarks.
- 🔧 **Tool 4: `create_career_roadmap(gaps, role)`** → Synthesizes 3-phase roadmap with SDG Capstone.

---

## Slide 6: DevOps, Cloud & IaC
- **Docker & Docker Compose**: Multi-stage Dockerfiles across all tiers; 7 containers orchestrating over an internal bridge network with resilient zero-config fallback.
- **Kubernetes (K8s)**: Production manifests (Deployments, LoadBalancer Services, ConfigMaps, Secrets, Liveness/Readiness probes).
- **Terraform (IaC)**: Infrastructure as Code configurations provisioning AWS VPC, Public Subnets, Security Groups, and container clusters.
- **Automation**: 1-Click launcher scripts (`run_all.bat`, `setup.ps1`, `setup.sh`, `deploy.sh`).

---

## Slide 7: Live Demonstration Flow
1. **Student Dashboard**: Live readiness index meter, skill cards inventory, and current SDG project showcase.
2. **Domain Assessments**: Student completes Python OOP quiz, receives immediate score and explanation feedback.
3. **AI Career Roadmap**: Selects "AI Engineer" → clicks "Run Career Agent" → observes real-time 4-step tool reasoning trace.
4. **RAG Knowledge Chat**: Asks technical question → chatbot responds with grounded curriculum citations.
5. **Mentor / Admin Hub**: Role switch to inspect cohort metrics and publish new learning resources.
6. **DevOps Modal**: Inspects live Docker, K8s, and Terraform topology.

---

## Slide 8: Future Roadmap & Conclusion
### Future Enhancements:
- **LMS Integration**: Seamless integration with Canvas, Blackboard, and Moodle via LTI standards.
- **Verifiable Credentials**: W3C-compliant digital skill badges issued upon completing SDG capstone projects.
- **Multi-Agent Mentoring**: Automated AI code review and collaborative peer programming workflows.

**Thank you! Ready for Live Demo & Q&A.**
