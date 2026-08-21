"""
SkillForge Python Service - OOP Implementation
Defines BaseAnalyzer, SkillAnalyzer, SkillGapCalculator, and RoadmapGenerator.
Demonstrates Object-Oriented Programming (OOP) concepts:
- Encapsulation (private helper methods and clean properties)
- Inheritance (BaseAnalyzer -> specialized calculators)
- Polymorphism (specialized compute methods)
- Type annotations & Data modeling
"""

from abc import ABC, abstractmethod
from typing import List, Dict, Any, Tuple
from app.models.schemas import (
    SkillItem,
    AssessmentResult,
    StudentProfileInput,
    SkillAnalysisResponse,
    SkillGapResponse,
    GapDetail,
    CareerRoadmapResponse,
    RoadmapPhase,
)

# Standard Role Benchmark Database (1-5 level required)
ROLE_BENCHMARKS: Dict[str, Dict[str, int]] = {
    "Full Stack Developer": {
        "JavaScript / TypeScript": 4,
        "React": 4,
        "Node.js / Express": 4,
        "MongoDB / SQL": 3,
        "Git & GitHub": 4,
        "REST APIs": 4,
        "Docker Basics": 3,
        "HTML & CSS": 4,
    },
    "AI Engineer": {
        "Python": 5,
        "Machine Learning / PyTorch": 4,
        "LangChain & RAG": 4,
        "Prompt Engineering": 4,
        "APIs & Microservices": 3,
        "Vector Databases": 3,
        "Git & GitHub": 3,
        "Docker": 3,
    },
    "DevOps Specialist": {
        "Linux & Shell Scripting": 5,
        "Docker": 5,
        "Kubernetes": 4,
        "Terraform / IaC": 4,
        "CI/CD Pipelines": 4,
        "Git & GitHub": 4,
        "Python / Bash": 3,
        "Cloud (AWS/GCP/Azure)": 4,
    },
    "Data Scientist": {
        "Python": 5,
        "SQL & Databases": 4,
        "Data Analysis (Pandas/NumPy)": 5,
        "Statistics & Probability": 4,
        "Machine Learning Algorithms": 4,
        "Data Visualization": 4,
        "Git & GitHub": 3,
    },
    "Backend Engineer": {
        "Python / Node.js / Go": 4,
        "Database Architecture (SQL/NoSQL)": 4,
        "API Gateway & Microservices": 4,
        "Authentication & Security (JWT/OAuth)": 4,
        "Docker & Containerization": 4,
        "Caching & Redis": 3,
        "Git & GitHub": 4,
    }
}


class BaseAnalyzer(ABC):
    """Abstract base class for all SkillForge analytical engines."""

    def __init__(self, name: str):
        self._name = name

    @property
    def name(self) -> str:
        return self._name

    @abstractmethod
    def evaluate(self, *args, **kwargs) -> Any:
        """Evaluate method must be implemented by subclasses."""
        pass


class SkillAnalyzer(BaseAnalyzer):
    """
    SkillAnalyzer class responsible for calculating individual skill scores,
    domain proficiency distribution, and determining overall readiness.
    """

    def __init__(self):
        super().__init__(name="SkillAnalyzer")

    def calculate_score(self, skills: List[SkillItem], assessments: List[AssessmentResult] = None) -> float:
        """Calculate weighted score from 0 to 100 based on self-reported skills & assessments."""
        if not skills and not assessments:
            return 0.0

        skill_score = 0.0
        if skills:
            total_skill_points = sum(s.level for s in skills)
            max_possible_points = len(skills) * 5.0
            skill_score = (total_skill_points / max_possible_points) * 100.0

        assessment_score = 0.0
        if assessments:
            assessment_score = sum(a.score for a in assessments) / len(assessments)

        # 40% self-assessment / listed skills + 60% verified assessments if available
        if assessments and skills:
            final_score = (skill_score * 0.4) + (assessment_score * 0.6)
        elif assessments:
            final_score = assessment_score
        else:
            final_score = skill_score

        return round(final_score, 2)

    def determine_proficiency_tier(self, score: float) -> str:
        """Classifies score into standard proficiency tiers."""
        if score >= 85.0:
            return "Advanced / Industry-Ready"
        elif score >= 65.0:
            return "Intermediate / Practitioner"
        elif score >= 40.0:
            return "Developing / Junior"
        else:
            return "Beginner / Foundation"

    def get_domain_breakdown(self, skills: List[SkillItem]) -> Dict[str, float]:
        """Groups skills by category and returns average normalized score per category."""
        domain_groups: Dict[str, List[int]] = {}
        for skill in skills:
            cat = skill.category or "General"
            if cat not in domain_groups:
                domain_groups[cat] = []
            domain_groups[cat].append(skill.level)

        domain_scores: Dict[str, float] = {}
        for cat, levels in domain_groups.items():
            avg_level = sum(levels) / len(levels)
            domain_scores[cat] = round((avg_level / 5.0) * 100.0, 1)

        return domain_scores

    def calculate_readiness_index(
        self,
        skills: List[SkillItem],
        assessments: List[AssessmentResult] = None,
        projects_count: int = 0,
        certifications_count: int = 0,
        target_role: str = "Full Stack Developer",
        gap_calculator = None
    ) -> Tuple[float, Dict[str, float]]:
        """
        Calculates the comprehensive 100-point Industry Readiness Index.
        Categories & Exact Weights (adds up to 100%):
        1. Domain Assessments & Quizzes: 35% (6 core domains)
        2. Core Skills Mastery:          30% (Proficiency level 1-5)
        3. Practical SDG 4 Projects:     15% (Demonstrated repositories)
        4. OOP Role Benchmark Alignment: 10% (Benchmark gap match)
        5. Foundational Certifications:  10% (Verified credentials)
        TOTAL = 100.0%
        """
        # 1. Assessments (35%)
        assessment_points = 0.0
        if assessments and len(assessments) > 0:
            avg_score = sum(a.score for a in assessments) / len(assessments)
            domain_ratio = min(len(assessments) / 6.0, 1.0)
            assessment_points = round(domain_ratio * (avg_score / 100.0) * 35.0, 2)

        # 2. Core Skills (30%)
        skill_points = 0.0
        if skills and len(skills) > 0:
            total_skill_pts = sum(min(s.level, 5) for s in skills)
            max_expected = max(len(skills) * 5.0, 25.0)
            skill_points = round(min(total_skill_pts / max_expected, 1.0) * 30.0, 2)

        # 3. Practical Projects (15%)
        project_points = round(min(max(projects_count, 0) / 2.0, 1.0) * 15.0, 2)

        # 4. OOP Role Benchmark Match (10%)
        calc = gap_calculator or SkillGapCalculator()
        gap_resp = calc.identify_gaps(skills, target_role)
        role_match_pct = gap_resp.overall_match_percentage
        benchmark_points = round((role_match_pct / 100.0) * 10.0, 2)

        # 5. Certifications (10%)
        cert_points = round(min(max(certifications_count, 0) / 2.0, 1.0) * 10.0, 2)

        total_readiness = round(min(assessment_points + skill_points + project_points + benchmark_points + cert_points, 100.0), 1)

        breakdown = {
            "assessments_quizzes_35": assessment_points,
            "skills_mastery_30": skill_points,
            "projects_portfolio_15": project_points,
            "benchmark_match_10": benchmark_points,
            "certifications_10": cert_points,
        }

        return total_readiness, breakdown

    def evaluate(self, profile: StudentProfileInput, gap_calculator: Any = None) -> SkillAnalysisResponse:
        """Primary evaluation method producing comprehensive SkillAnalysisResponse."""
        calc = gap_calculator or SkillGapCalculator()
        projects_cnt = profile.projects_count if profile.projects_count is not None else 0
        certs_cnt = profile.certifications_count if profile.certifications_count is not None else 0
        
        readiness_score, breakdown = self.calculate_readiness_index(
            skills=profile.current_skills,
            assessments=profile.assessments,
            projects_count=projects_cnt,
            certifications_count=certs_cnt,
            target_role=profile.career_goal or "Full Stack Developer",
            gap_calculator=calc
        )

        tier = self.determine_proficiency_tier(readiness_score)
        domain_scores = self.get_domain_breakdown(profile.current_skills)

        strengths = [s.name for s in profile.current_skills if s.level >= 4]
        improvements = [s.name for s in profile.current_skills if s.level <= 2]

        return SkillAnalysisResponse(
            overall_score=readiness_score,
            proficiency_level=tier,
            domain_scores=domain_scores,
            readiness_percentage=readiness_score,
            readiness_breakdown=breakdown,
            strength_areas=strengths if strengths else ["Fundamentals eager to learn"],
            improvement_areas=improvements if improvements else ["Advanced systems design"],
        )


class SkillGapCalculator(BaseAnalyzer):
    """
    SkillGapCalculator computes the exact delta between a student's current
    skill inventory and target industry benchmark profiles.
    """

    def __init__(self):
        super().__init__(name="SkillGapCalculator")

    def _match_benchmark_role(self, target_role: str) -> Dict[str, int]:
        """Finds closest role benchmark or returns standard full stack benchmark."""
        for role_key in ROLE_BENCHMARKS:
            if role_key.lower() in target_role.lower() or target_role.lower() in role_key.lower():
                return ROLE_BENCHMARKS[role_key]
        return ROLE_BENCHMARKS["Full Stack Developer"]

    def identify_gaps(self, current_skills: List[SkillItem], target_role: str) -> SkillGapResponse:
        """Calculates gap severity, missing skills, and overall match percentage."""
        benchmarks = self._match_benchmark_role(target_role)
        current_map: Dict[str, int] = {s.name.lower(): s.level for s in current_skills}

        gaps: List[GapDetail] = []
        missing: List[str] = []
        ready: List[str] = []
        total_benchmark_points = sum(benchmarks.values())
        achieved_points = 0.0

        for required_skill, req_level in benchmarks.items():
            # Check if student possesses this skill (fuzzy match)
            matched_level = 0
            for skill_name, lvl in current_map.items():
                if skill_name in required_skill.lower() or required_skill.lower() in skill_name:
                    matched_level = lvl
                    break

            achieved_points += min(matched_level, req_level)
            diff = req_level - matched_level

            if matched_level == 0:
                missing.append(required_skill)
                gaps.append(GapDetail(
                    skill=required_skill,
                    required_level=req_level,
                    current_level=0,
                    gap_severity="Critical",
                    recommended_action=f"Learn foundational concepts and complete introductory tutorials in {required_skill}."
                ))
            elif diff >= 2:
                gaps.append(GapDetail(
                    skill=required_skill,
                    required_level=req_level,
                    current_level=matched_level,
                    gap_severity="Moderate",
                    recommended_action=f"Build hands-on intermediate projects to elevate {required_skill} to level {req_level}."
                ))
            elif diff == 1:
                gaps.append(GapDetail(
                    skill=required_skill,
                    required_level=req_level,
                    current_level=matched_level,
                    gap_severity="Minor",
                    recommended_action=f"Refine advanced patterns and best practices in {required_skill}."
                ))
            else:
                ready.append(required_skill)

        match_pct = round((achieved_points / total_benchmark_points) * 100.0, 1) if total_benchmark_points > 0 else 0.0

        return SkillGapResponse(
            target_role=target_role,
            overall_match_percentage=match_pct,
            gaps=gaps,
            missing_skills=missing,
            ready_skills=ready
        )

    def evaluate(self, profile: StudentProfileInput) -> SkillGapResponse:
        return self.identify_gaps(profile.current_skills, profile.career_goal)


class RoadmapGenerator(BaseAnalyzer):
    """
    RoadmapGenerator constructs structured, personalized milestone roadmaps
    combining theoretical concepts, practical exercises, and capstone SDG projects.
    """

    def __init__(self):
        super().__init__(name="RoadmapGenerator")

    def generate_roadmap(self, gap_response: SkillGapResponse, experience_level: str = "Beginner") -> CareerRoadmapResponse:
        """Generates dynamic 3-phase progression roadmap based on gaps."""
        critical_gaps = [g.skill for g in gap_response.gaps if g.gap_severity == "Critical"]
        moderate_gaps = [g.skill for g in gap_response.gaps if g.gap_severity == "Moderate"]
        minor_gaps = [g.skill for g in gap_response.gaps if g.gap_severity == "Minor"]

        phase_1_topics = critical_gaps if critical_gaps else ["Core Architecture & Clean Code", "Modern Version Control Workflows"]
        phase_2_topics = moderate_gaps if moderate_gaps else ["Microservices & API Security", "Containerization & Cloud Deployments"]
        phase_3_topics = (minor_gaps if minor_gaps else ["Scalability, Performance Tuning & DevOps CI/CD"]) + ["Generative AI & Agentic Tool Integration"]

        phases = [
            RoadmapPhase(
                phase_number=1,
                title="Phase 1: Foundation & Critical Knowledge Acquisition",
                duration_weeks=4 if experience_level == "Beginner" else 2,
                topics=phase_1_topics[:4],
                recommended_projects=[
                    f"Mini-Project: Interactive CLI / Service utilizing {phase_1_topics[0] if phase_1_topics else 'Python'}",
                    "CRUD REST API with automated unit testing and Git branching"
                ],
                suggested_resources=[
                    "Official Documentation & Interactive Tutorials",
                    "Looplearn Foundation Modules 1-4"
                ]
            ),
            RoadmapPhase(
                phase_number=2,
                title="Phase 2: Intermediate Systems & Practical Application",
                duration_weeks=4 if experience_level == "Beginner" else 3,
                topics=phase_2_topics[:4],
                recommended_projects=[
                    "Full-Stack Web Portal with JWT Auth, Role-Based Access, and Docker containers",
                    "RAG Knowledge Base integration for intelligent data retrieval"
                ],
                suggested_resources=[
                    "FastAPI / Express Microservice Guides",
                    "Docker & Kubernetes Hands-on Labs"
                ]
            ),
            RoadmapPhase(
                phase_number=3,
                title="Phase 3: Advanced Specialization & Capstone SDG Project",
                duration_weeks=4 if experience_level == "Beginner" else 3,
                topics=phase_3_topics[:4],
                recommended_projects=[
                    f"Capstone: AI-Powered SDG Solution for {gap_response.target_role}",
                    "End-to-End Terraform IaC & K8s Cluster Deployment"
                ],
                suggested_resources=[
                    "Cloud Native Computing Foundation (CNCF) Guides",
                    "Advanced Agentic AI Patterns & Production RAG Architectures"
                ]
            )
        ]

        total_weeks = sum(p.duration_weeks for p in phases)

        capstone = {
            "title": f"Smart {gap_response.target_role} SDG Impact System",
            "description": f"An enterprise-grade, containerized AI platform built to deliver measurable progress toward UN SDG 4 (Quality Education) and SDG 8.",
            "tech_stack": ["React", "Express Gateway", "FastAPI", "RAG / Agentic AI", "Docker", "Kubernetes", "Terraform"],
            "deliverables": ["Interactive Web App", "AI Assistant with Tools", "Production Dockerfile & K8s Manifests", "Complete CI/CD & IaC Scripts"]
        }

        return CareerRoadmapResponse(
            target_role=gap_response.target_role,
            estimated_total_weeks=total_weeks,
            phases=phases,
            capstone_project=capstone,
            sdg_alignment="UN SDG 4: Quality Education & SDG 8: Decent Work and Economic Growth"
        )

    def evaluate(self, profile: StudentProfileInput, gap_calculator: SkillGapCalculator = None) -> CareerRoadmapResponse:
        calc = gap_calculator or SkillGapCalculator()
        gap_resp = calc.evaluate(profile)
        return self.generate_roadmap(gap_resp, profile.experience_level or "Beginner")
