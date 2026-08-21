from typing import List, Dict, Optional, Any
from pydantic import BaseModel, Field


class SkillItem(BaseModel):
    name: str
    level: int = Field(ge=1, le=5, description="Proficiency level 1-5")
    category: Optional[str] = "General"
    years_experience: Optional[float] = 0.0


class AssessmentResult(BaseModel):
    category: str
    score: float = Field(ge=0, le=100)
    total_questions: int
    correct_answers: int


class StudentProfileInput(BaseModel):
    student_id: Optional[str] = "std-001"
    name: str
    career_goal: str  # e.g., "Full Stack Developer", "AI Engineer", "DevOps Engineer", "Data Scientist"
    current_skills: List[SkillItem]
    assessments: Optional[List[AssessmentResult]] = []
    projects_count: Optional[int] = 0
    certifications_count: Optional[int] = 0
    experience_level: Optional[str] = "Beginner"  # Beginner, Intermediate, Advanced


class SkillAnalysisResponse(BaseModel):
    overall_score: float
    proficiency_level: str
    domain_scores: Dict[str, float]
    readiness_percentage: float
    readiness_breakdown: Optional[Dict[str, float]] = None
    strength_areas: List[str]
    improvement_areas: List[str]


class GapDetail(BaseModel):
    skill: str
    required_level: int
    current_level: int
    gap_severity: str  # "Critical", "Moderate", "Minor"
    recommended_action: str


class SkillGapResponse(BaseModel):
    target_role: str
    overall_match_percentage: float
    gaps: List[GapDetail]
    missing_skills: List[str]
    ready_skills: List[str]


class RoadmapPhase(BaseModel):
    phase_number: int
    title: str
    duration_weeks: int
    topics: List[str]
    recommended_projects: List[str]
    suggested_resources: List[str]


class CareerRoadmapResponse(BaseModel):
    target_role: str
    estimated_total_weeks: int
    phases: List[RoadmapPhase]
    capstone_project: Dict[str, Any]
    sdg_alignment: str
