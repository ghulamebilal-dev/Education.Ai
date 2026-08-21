from fastapi import APIRouter, HTTPException
from app.models.schemas import (
    StudentProfileInput,
    SkillAnalysisResponse,
    SkillGapResponse,
    CareerRoadmapResponse,
)
from app.core.analyzer import SkillAnalyzer, SkillGapCalculator, RoadmapGenerator

router = APIRouter()

# Instantiate OOP classes
skill_analyzer = SkillAnalyzer()
gap_calculator = SkillGapCalculator()
roadmap_generator = RoadmapGenerator()


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "SkillForge Python OOP Microservice",
        "analyzer": skill_analyzer.name,
        "gap_calculator": gap_calculator.name,
        "roadmap_generator": roadmap_generator.name,
        "version": "1.0.0"
    }


@router.post("/analyze", response_model=SkillAnalysisResponse)
def analyze_skills(profile: StudentProfileInput):
    try:
        return skill_analyzer.evaluate(profile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/gap", response_model=SkillGapResponse)
def calculate_skill_gap(profile: StudentProfileInput):
    try:
        return gap_calculator.evaluate(profile)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/roadmap", response_model=CareerRoadmapResponse)
def generate_career_roadmap(profile: StudentProfileInput):
    try:
        return roadmap_generator.evaluate(profile, gap_calculator)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
