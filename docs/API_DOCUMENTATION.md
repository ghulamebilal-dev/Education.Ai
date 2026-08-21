# SkillForge API Documentation

Base URL via API Gateway: `http://localhost:5000`

---

## 1. Authentication Service (`/api/auth`)

### `POST /api/auth/register`
Creates a new user account.
- **Request Body:**
  ```json
  {
    "name": "Sarah Chen",
    "email": "student@skillforge.edu",
    "password": "password123",
    "role": "student"
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "success": true,
    "token": "eyJhbGciOi...",
    "user": { "id": "usr-123", "name": "Sarah Chen", "email": "student@skillforge.edu", "role": "student" }
  }
  ```

### `POST /api/auth/login`
Authenticates a user and issues a JWT token.
- **Request Body:**
  ```json
  {
    "email": "student@skillforge.edu",
    "password": "password123"
  }
  ```

### `GET /api/auth/me`
Returns current authenticated user details. (Requires `Authorization: Bearer <token>`).

---

## 2. Core Profile & Assessment Service (`/api/profile`, `/api/assessments`)

### `GET /api/profile/:userId`
Fetches full profile, current skills, completed assessments, and project portfolio.

### `POST /api/profile/:userId`
Updates skills list, target career goal, bio, or experience level.

### `GET /api/assessments/questions/:category`
Fetches domain assessment questions for `python`, `web_dev`, `git`, `devops`, `ai`, or `database`.

### `POST /api/assessments/submit`
Evaluates quiz answers, updates profile record, and returns detailed score and explanations.

---

## 3. Python OOP Microservice (`/api/python` or port `:8000`)

### `POST /api/analyze`
Invokes `SkillAnalyzer.evaluate()` to calculate overall score, proficiency tier, and domain breakdown.

### `POST /api/gap`
Invokes `SkillGapCalculator.evaluate()` to determine missing and gap skills against target role benchmarks.

### `POST /api/roadmap`
Invokes `RoadmapGenerator.evaluate()` to create structured 3-phase milestone roadmaps.

---

## 4. AI & RAG Microservice (`/api/ai` or port `:5003`)

### `POST /api/ai/chat`
Answers career/curriculum queries grounded in verified knowledge base documents.
- **Request Body:**
  ```json
  { "message": "How do I implement Python OOP classes?" }
  ```

### `POST /api/ai/agent/plan`
Executes autonomous 4-tool Career Planning Agent.
- **Request Body:**
  ```json
  {
    "prompt": "Analyze my profile and create an 8-week roadmap",
    "profile_data": { "career_goal": "AI Engineer", "current_skills": [] }
  }
  ```
