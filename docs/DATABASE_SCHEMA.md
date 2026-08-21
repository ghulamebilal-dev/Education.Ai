# SkillForge Database Schema & Data Models

## 1. User Entity (Mongoose / In-Memory Store)
```json
{
  "_id": "ObjectId",
  "name": "Sarah Chen",
  "email": "student@skillforge.edu",
  "password": "hashed_bcrypt_string",
  "role": "student | mentor | admin",
  "avatar": "https://...",
  "createdAt": "2026-08-20T21:00:00Z"
}
```

---

## 2. Student Profile Entity
```json
{
  "userId": "usr-std-01",
  "name": "Sarah Chen",
  "education": "B.S. Computer Science, 3rd Year",
  "career_goal": "AI Engineer | Full Stack Developer | DevOps Specialist",
  "experience_level": "Beginner | Intermediate | Advanced",
  "bio": "Student developer focusing on AI & DevOps systems.",
  "current_skills": [
    {
      "name": "Python",
      "level": 4,
      "category": "Programming",
      "years_experience": 2.0
    }
  ],
  "assessments": [
    {
      "category": "Python",
      "score": 100.0,
      "total_questions": 3,
      "correct_answers": 3,
      "submittedAt": "2026-08-20T21:30:00Z"
    }
  ],
  "projects": [
    {
      "title": "SDG 4 Smart Learning Hub",
      "description": "Full-stack educational platform",
      "tech_stack": ["React", "Express", "MongoDB"],
      "github_url": "https://github.com/..."
    }
  ],
  "certifications": ["Looplearn Python Foundations"],
  "updatedAt": "2026-08-20T21:35:00Z"
}
```

---

## 3. Curated Learning Resource Entity
```json
{
  "id": "rec-1",
  "title": "Enterprise Microservices with Docker & Kubernetes",
  "category": "DevOps",
  "recommendedBy": "Dr. Marcus Vance (Mentor)",
  "url": "https://kubernetes.io/docs/tutorials/",
  "description": "Essential hands-on guide for students aiming for DevOps or Cloud engineering roles."
}
```
