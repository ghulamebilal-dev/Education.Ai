"""
SkillForge - Automated PowerPoint (.pptx) Presentation Generator
Creates a professional PowerPoint presentation deck for Looplearn Hackathon 2026.
"""

import sys
import os

try:
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.dml.color import RGBColor
    from pptx.enum.text import PP_ALIGN
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "python-pptx"])
    from pptx import Presentation
    from pptx.util import Inches, Pt
    from pptx.dml.color import RGBColor
    from pptx.enum.text import PP_ALIGN

def create_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_slide_layout = prs.slide_layouts[6]

    # Color Palette (SkillForge Dark Theme)
    BG_COLOR = RGBColor(15, 23, 42)        # Slate 900
    CARD_BG = RGBColor(30, 41, 59)        # Slate 800
    ACCENT_GREEN = RGBColor(34, 197, 94)  # Emerald 500
    ACCENT_CYAN = RGBColor(56, 189, 248)  # Sky 400
    TEXT_WHITE = RGBColor(255, 255, 255)
    TEXT_MUTED = RGBColor(148, 163, 184)  # Slate 400

    slides_data = [
        # SLIDE 1: Title
        {
            "badge": "🚀 LOOPLEARN HACKATHON 2026 • PROBLEM STATEMENT 03",
            "title": "SkillForge",
            "subtitle": "AI-Powered Student Skills & Career Development Platform",
            "bullets": [
                "Democratizing career pathways and eliminating the tech skills gap for students worldwide.",
                "Directly Aligned with UN Sustainable Development Goals: SDG 4 (Quality Education) & SDG 8 (Decent Work).",
                "Full-Stack Microservices Architecture • Python OOP • RAG Grounding • 4-Tool Autonomous Agent • DevOps/IaC."
            ]
        },
        # SLIDE 2: The Problem & SDG 4/8 Impact
        {
            "badge": "01. THE PROBLEM & UN SDG IMPACT",
            "title": "Closing the Global Youth Skills Gap",
            "subtitle": "Why Traditional Self-Learning Fails Modern Tech Students",
            "bullets": [
                "Skill Ambiguity: Students know their dream roles (AI Engineer, Full-Stack, DevOps) but cannot quantify exact skill gaps.",
                "Fragmented Learning: Millions of scattered tutorials without structured, milestone-driven roadmaps.",
                "UN SDG 4 (Target 4.4): Substantially increase the number of youth with relevant technical skills for decent jobs.",
                "UN SDG 8 (Target 8.6): Reduce youth unemployment through personalized career roadmapping and verified competencies."
            ]
        },
        # SLIDE 3: The Solution
        {
            "badge": "02. OUR SOLUTION",
            "title": "SkillForge Platform Architecture",
            "subtitle": "Four Integrated Pillars for Student Success",
            "bullets": [
                "1. Interactive 6-Domain Skill Assessments: Quizzes across Python, Web Dev, Git, DevOps, AI, and Databases.",
                "2. Python OOP Microservice: Strict Object-Oriented analyzer calculating exact delta against industry role benchmarks.",
                "3. Grounded RAG Knowledge Assistant: Zero-hallucination Q&A referencing curated curricula with verified citations.",
                "4. 4-Tool Autonomous Career Agent: ReAct agent generating phased roadmaps and capstone SDG deliverables."
            ]
        },
        # SLIDE 4: Microservices Architecture
        {
            "badge": "03. TECHNICAL ARCHITECTURE",
            "title": "Decoupled Microservices Topology",
            "subtitle": "High Availability, Low Latency, and Resilient Storage",
            "bullets": [
                "Frontend (:3000): React 18, Vite, Tailwind CSS, and Lucide Icons with responsive role-aware UI.",
                "Central API Gateway (:5000): Express reverse proxy routing /api/auth, /api/profile, /api/ai, and /api/python.",
                "Auth Service (:5001) & Core Service (:5002): JWT stateless tokens, BCrypt hashing, and MongoDB / In-Memory store.",
                "Python OOP Service (:8000): FastAPI microservice running SkillAnalyzer, SkillGapCalculator, and RoadmapGenerator.",
                "AI & RAG Service (:5003): Semantic vector/term retrieval and 4-Tool Career Planning Agent."
            ]
        },
        # SLIDE 5: AI & Agentic Deep Dive
        {
            "badge": "04. AI, RAG & AGENTIC WORKFLOW",
            "title": "Intelligent, Grounded Career Planning",
            "subtitle": "Zero-Hallucination Retrieval + Autonomous Tool Execution",
            "bullets": [
                "RAG Pipeline: Chunks & indexes 13 knowledge base documents (curriculum.md & resources.json) with verified citations.",
                "Tool 1 (analyze_student_skills): Evaluates student proficiency inventory across 5 categories.",
                "Tool 2 (generate_skill_gap): Computes delta against benchmark role requirements (e.g. 72.5% readiness for AI Engineer).",
                "Tool 3 (search_learning_resources): Queries RAG store for curated guides, tutorials, and courses.",
                "Tool 4 (create_career_roadmap): Synthesizes 3-phase milestone timeline with practical SDG Capstone."
            ]
        },
        # SLIDE 6: DevOps & Cloud Infrastructure
        {
            "badge": "05. DEVOPS, CONTAINERS & IAC",
            "title": "Production-Grade Deployment Specs",
            "subtitle": "Docker, Kubernetes, and Terraform Cloud Automation",
            "bullets": [
                "Docker Compose: Multi-stage Dockerfiles across 6 microservices running on a secure bridge network.",
                "Kubernetes Manifests: Declarative Deployments, LoadBalancer Services, ConfigMaps, Secrets, and Liveness Probes.",
                "Terraform IaC: Declarative HCL scripts provisioning AWS VPC, Public Subnets, Security Groups, and EKS clusters.",
                "1-Click Automation: Automated bootstrap scripts (run_all.bat, setup.ps1, setup.sh, deploy.sh)."
            ]
        },
        # SLIDE 7: Live Demo Flow
        {
            "badge": "06. LIVE DEMO WALKTHROUGH",
            "title": "End-to-End User Journey",
            "subtitle": "From Assessment to Career Milestone Roadmapping",
            "bullets": [
                "1. Student Dashboard: Inspect live readiness meter, skill cards inventory, and current SDG project showcase.",
                "2. Domain Assessment: Take Python OOP / AI quiz -> view instant score, correct answers, and explanations.",
                "3. Career Planning Agent: Select role (AI Engineer) -> click 'Run Career Agent' -> observe 4-step tool reasoning trace.",
                "4. RAG Assistant & Mentor: Query tech roadmaps with citations, switch to Mentor role, and curate new resources."
            ]
        },
        # SLIDE 8: Future Vision & Conclusion
        {
            "badge": "07. CONCLUSION & FUTURE ROADMAP",
            "title": "Empowering Future Engineers Worldwide",
            "subtitle": "Scaling SkillForge for Global Educational Impact",
            "bullets": [
                "LMS Integration: Seamless connectivity with University Canvas, Blackboard, and Moodle via LTI.",
                "Verifiable Digital Badges: W3C-compliant on-chain credentials for completed SDG Capstone projects.",
                "Collaborative Multi-Agent Mentorship: Automated AI code reviews and peer learning circles.",
                "Thank You! Ready for Live Demonstration and Q&A."
            ]
        }
    ]

    for slide_info in slides_data:
        slide = prs.slides.add_slide(blank_slide_layout)

        # Background Card Shape
        left = top = Inches(0)
        width = Inches(13.333)
        height = Inches(7.5)
        bg_shape = slide.shapes.add_shape(1, left, top, width, height)
        bg_shape.fill.solid()
        bg_shape.fill.fore_color.rgb = BG_COLOR
        bg_shape.line.fill.background()

        # Inner Content Card Shape
        card = slide.shapes.add_shape(1, Inches(0.8), Inches(0.8), Inches(11.733), Inches(5.9))
        card.fill.solid()
        card.fill.fore_color.rgb = CARD_BG
        card.line.color.rgb = RGBColor(51, 65, 85) # Slate 700
        card.line.width = Pt(1.5)

        # Content Text Box
        txBox = slide.shapes.add_textbox(Inches(1.2), Inches(1.1), Inches(10.9), Inches(5.3))
        tf = txBox.text_frame
        tf.word_wrap = True

        # Badge
        p_badge = tf.paragraphs[0]
        p_badge.text = slide_info["badge"]
        p_badge.font.size = Pt(11)
        p_badge.font.bold = True
        p_badge.font.color.rgb = ACCENT_GREEN

        # Title
        p_title = tf.add_paragraph()
        p_title.text = slide_info["title"]
        p_title.font.size = Pt(28)
        p_title.font.bold = True
        p_title.font.color.rgb = TEXT_WHITE
        p_title.space_before = Pt(8)

        # Subtitle
        p_sub = tf.add_paragraph()
        p_sub.text = slide_info["subtitle"]
        p_sub.font.size = Pt(15)
        p_sub.font.color.rgb = ACCENT_CYAN
        p_sub.space_before = Pt(4)
        p_sub.space_after = Pt(18)

        # Bullets
        for bullet in slide_info["bullets"]:
            p_b = tf.add_paragraph()
            p_b.text = f"•  {bullet}"
            p_b.font.size = Pt(13)
            p_b.font.color.rgb = TEXT_MUTED
            p_b.space_before = Pt(8)

    output_path = os.path.join(os.path.dirname(__file__), "..", "docs", "SkillForge_Presentation.pptx")
    prs.save(output_path)
    print(f"[SUCCESS] PowerPoint presentation saved to: {os.path.abspath(output_path)}")

if __name__ == "__main__":
    create_presentation()
