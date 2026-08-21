"""
Unit tests for SkillForge Python OOP components.
Validates SkillAnalyzer, SkillGapCalculator, and RoadmapGenerator.
Includes exact verification of 100% Industry Readiness calculation.
"""

import pytest
from app.models.schemas import SkillItem, AssessmentResult, StudentProfileInput
from app.core.analyzer import SkillAnalyzer, SkillGapCalculator, RoadmapGenerator


@pytest.fixture
def sample_profile():
    return StudentProfileInput(
        student_id="test-std-101",
        name="Bilal",
        career_goal="AI Engineer",
        current_skills=[
            SkillItem(name="Python", level=4, category="Programming"),
            SkillItem(name="Git & GitHub", level=3, category="DevOps"),
            SkillItem(name="Docker", level=2, category="DevOps"),
        ],
        assessments=[
            AssessmentResult(category="Python", score=85.0, total_questions=10, correct_answers=8),
            AssessmentResult(category="DevOps", score=60.0, total_questions=10, correct_answers=6),
        ],
        projects_count=2,
        certifications_count=1,
        experience_level="Intermediate"
    )


def test_100_percent_readiness_calculation():
    """
    Verifies that a student who has fully mastered all requirements
    (6 domain assessments at 100%, 5 mastery skills, 2 projects, 2 certs)
    achieves exactly 100.0% Industry Readiness Index.
    """
    perfect_profile = StudentProfileInput(
        student_id="perfect-std",
        name="Bilal Mastery",
        career_goal="Full Stack Developer",
        current_skills=[
            SkillItem(name="JavaScript / TypeScript", level=5, category="Web Development"),
            SkillItem(name="React", level=5, category="Web Development"),
            SkillItem(name="Node.js / Express", level=5, category="Web Development"),
            SkillItem(name="MongoDB / SQL", level=5, category="Databases"),
            SkillItem(name="Git & GitHub", level=5, category="Fundamentals"),
            SkillItem(name="REST APIs", level=5, category="Web Development"),
            SkillItem(name="Docker Basics", level=5, category="DevOps"),
            SkillItem(name="HTML & CSS", level=5, category="Web Development"),
        ],
        assessments=[
            AssessmentResult(category="python", score=100.0, total_questions=3, correct_answers=3),
            AssessmentResult(category="web_dev", score=100.0, total_questions=3, correct_answers=3),
            AssessmentResult(category="git", score=100.0, total_questions=2, correct_answers=2),
            AssessmentResult(category="devops", score=100.0, total_questions=3, correct_answers=3),
            AssessmentResult(category="ai", score=100.0, total_questions=2, correct_answers=2),
            AssessmentResult(category="database", score=100.0, total_questions=1, correct_answers=1),
        ],
        projects_count=2,
        certifications_count=2,
        experience_level="Advanced"
    )

    analyzer = SkillAnalyzer()
    response = analyzer.evaluate(perfect_profile)

    assert response.readiness_percentage == 100.0
    assert response.proficiency_level == "Advanced / Industry-Ready"
    assert response.readiness_breakdown["assessments_quizzes_35"] == 35.0
    assert response.readiness_breakdown["skills_mastery_30"] == 30.0
    assert response.readiness_breakdown["projects_portfolio_15"] == 15.0
    assert response.readiness_breakdown["benchmark_match_10"] == 10.0
    assert response.readiness_breakdown["certifications_10"] == 10.0


def test_partial_readiness_calculation(sample_profile):
    """
    Verifies that a partially completed student does NOT artificially show 100%,
    but computes a realistic, weighted score.
    """
    analyzer = SkillAnalyzer()
    response = analyzer.evaluate(sample_profile)

    assert 30.0 <= response.readiness_percentage <= 80.0
    assert response.readiness_percentage < 100.0
    assert "assessments_quizzes_35" in response.readiness_breakdown


def test_skill_gap_calculator(sample_profile):
    calculator = SkillGapCalculator()
    gap_response = calculator.evaluate(sample_profile)

    assert gap_response.target_role == "AI Engineer"
    assert gap_response.overall_match_percentage >= 0.0
    assert len(gap_response.gaps) > 0


def test_roadmap_generator(sample_profile):
    generator = RoadmapGenerator()
    roadmap_response = generator.evaluate(sample_profile)

    assert roadmap_response.target_role == "AI Engineer"
    assert len(roadmap_response.phases) == 3
    assert roadmap_response.estimated_total_weeks > 0
    assert "capstone_project" in roadmap_response.model_dump()
    assert "SDG" in roadmap_response.sdg_alignment
