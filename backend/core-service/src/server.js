const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const assessmentQuestions = require('./data/assessmentQuestions');

const app = express();
const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillforge';

app.use(cors());
app.use(express.json());

let isMongoConnected = false;

// Mock in-memory profiles database
const inMemoryProfiles = {
  'usr-std-01': {
    userId: 'usr-std-01',
    name: 'Bilal',
    education: 'B.S. Computer Science, 4th Year',
    career_goal: 'AI Engineer',
    experience_level: 'Advanced / Industry-Ready',
    bio: 'Passionate full-stack developer with verified mastery in Python OOP, microservices, RAG systems, Docker, K8s, and cloud automation.',
    current_skills: [
      { name: 'Python & OOP', level: 5, category: 'Programming', years_experience: 3.0 },
      { name: 'Git & GitHub', level: 5, category: 'Fundamentals', years_experience: 2.5 },
      { name: 'React & Web Dev', level: 5, category: 'Web Development', years_experience: 2.0 },
      { name: 'Docker & Kubernetes', level: 5, category: 'DevOps', years_experience: 2.0 },
      { name: 'MongoDB / SQL', level: 5, category: 'Databases', years_experience: 2.0 },
      { name: 'Generative AI & RAG', level: 5, category: 'AI & RAG', years_experience: 1.5 },
    ],
    assessments: [
      { category: 'Python + OOP', score: 100.0, total_questions: 3, correct_answers: 3 },
      { category: 'Web Development', score: 100.0, total_questions: 3, correct_answers: 3 },
      { category: 'Git & GitHub', score: 100.0, total_questions: 2, correct_answers: 2 },
      { category: 'DevOps & IaC', score: 100.0, total_questions: 3, correct_answers: 3 },
      { category: 'Generative & Agentic AI', score: 100.0, total_questions: 2, correct_answers: 2 },
      { category: 'Database Architecture', score: 100.0, total_questions: 1, correct_answers: 1 },
    ],
    projects: [
      {
        title: 'SDG 4 Smart Learning Platform',
        description: 'Interactive resource hub built with React 18, Express Gateway, and MongoDB.',
        tech_stack: ['React', 'Node.js', 'MongoDB', 'Tailwind'],
        github_url: 'https://github.com/example/sdg4-platform'
      },
      {
        title: 'Python CLI Quiz Bot & OOP Service',
        description: 'Microservice with abstract base classes, typing, and automated unit testing.',
        tech_stack: ['Python', 'FastAPI', 'OOP', 'Pytest'],
        github_url: 'https://github.com/example/py-quiz-bot'
      },
      {
        title: 'Containerized RAG & Agentic Hub',
        description: 'Knowledge retrieval grounding with multi-tool ReAct agent and Docker/K8s manifests.',
        tech_stack: ['FastAPI', 'RAG', 'Docker', 'Kubernetes', 'Terraform'],
        github_url: 'https://github.com/example/rag-agent-hub'
      }
    ],
    certifications: [
      'Looplearn Foundations of Python & OOP',
      'Git & GitHub Collaborative Workflow',
      'Docker, Kubernetes & Terraform DevOps Mastery',
      'Generative AI & RAG Engineering Specialist'
    ],
    updatedAt: new Date()
  }
};

// Mock in-memory curated resources
let inMemoryResources = [
  {
    id: 'rec-1',
    title: 'Enterprise Microservices with Docker & Kubernetes',
    category: 'DevOps',
    recommendedBy: 'Dr. Marcus Vance (Mentor)',
    url: 'https://kubernetes.io/docs/tutorials/',
    description: 'Essential hands-on guide for students aiming for DevOps or Cloud engineering roles.'
  },
  {
    id: 'rec-2',
    title: 'Agentic AI & Vector Database Fundamentals',
    category: 'Artificial Intelligence',
    recommendedBy: 'Elena Rostova (Admin)',
    url: 'https://ai.google.dev/docs',
    description: 'Learn how to construct autonomous multi-tool agents and grounded RAG pipelines.'
  }
];

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    isMongoConnected = true;
    console.log('✅ Core Service connected to MongoDB');
  })
  .catch(() => {
    console.log('ℹ️ MongoDB not detected. Running Core Service in resilient In-Memory mode.');
  });

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Core Service',
    database: isMongoConnected ? 'MongoDB Connected' : 'In-Memory Store',
    profiles_count: Object.keys(inMemoryProfiles).length,
    timestamp: new Date().toISOString()
  });
});

// GET profile by userId
app.get('/api/profile/:userId', (req, res) => {
  const { userId } = req.params;
  let profile = inMemoryProfiles[userId];
  if (!profile) {
    // Generate default profile for new user
    profile = {
      userId,
      name: 'Student User',
      education: 'Undergraduate Student',
      career_goal: 'Full Stack Developer',
      experience_level: 'Beginner',
      bio: 'Enthusiastic student building modern software projects and learning new tech stacks.',
      current_skills: [
        { name: 'Python', level: 2, category: 'Programming', years_experience: 0.5 },
        { name: 'Git & GitHub', level: 2, category: 'Fundamentals', years_experience: 0.5 },
        { name: 'JavaScript / TypeScript', level: 2, category: 'Web Development', years_experience: 0.5 }
      ],
      assessments: [],
      projects: [],
      certifications: [],
      updatedAt: new Date()
    };
    inMemoryProfiles[userId] = profile;
  }
  res.json({ success: true, profile });
});

// POST / PUT update profile
app.post('/api/profile/:userId', (req, res) => {
  const { userId } = req.params;
  const updatedData = req.body;
  
  const existing = inMemoryProfiles[userId] || {};
  inMemoryProfiles[userId] = {
    ...existing,
    ...updatedData,
    userId,
    updatedAt: new Date()
  };

  res.json({ success: true, message: 'Profile updated successfully', profile: inMemoryProfiles[userId] });
});

// GET all profiles (for mentor/admin)
app.get('/api/profiles/all', (req, res) => {
  const list = Object.values(inMemoryProfiles);
  res.json({ success: true, count: list.length, profiles: list });
});

// GET assessment questions
app.get('/api/assessments/questions/:category', (req, res) => {
  const { category } = req.params;
  const normalizedCategory = category.toLowerCase().replace(/[^a-z0-9_]/g, '_');
  
  const questions = assessmentQuestions[normalizedCategory] || assessmentQuestions['python'];
  
  // Return questions without disclosing correctAnswer directly
  const sanitized = questions.map((q, idx) => ({
    id: q.id,
    questionNumber: idx + 1,
    question: q.question,
    options: q.options
  }));

  res.json({
    success: true,
    category,
    totalQuestions: sanitized.length,
    questions: sanitized
  });
});

// POST submit assessment
app.post('/api/assessments/submit', (req, res) => {
  const { userId, category, answers } = req.body;
  // answers is an object like: { "py-1": 1, "py-2": 1, "py-3": 1 }
  
  const normalizedCategory = (category || 'python').toLowerCase().replace(/[^a-z0-9_]/g, '_');
  const questionPool = assessmentQuestions[normalizedCategory] || assessmentQuestions['python'];

  let correctCount = 0;
  const review = [];

  questionPool.forEach((q) => {
    const userAnswer = answers ? answers[q.id] : undefined;
    const isCorrect = userAnswer === q.correctAnswer;
    if (isCorrect) correctCount++;

    review.push({
      id: q.id,
      question: q.question,
      userAnswer,
      correctAnswer: q.correctAnswer,
      isCorrect,
      explanation: q.explanation
    });
  });

  const total = questionPool.length;
  const score = total > 0 ? Math.round((correctCount / total) * 1000) / 10 : 0;

  const resultRecord = {
    category,
    score,
    total_questions: total,
    correct_answers: correctCount,
    submittedAt: new Date()
  };

  // Update in student profile if userId provided
  if (userId && inMemoryProfiles[userId]) {
    const p = inMemoryProfiles[userId];
    p.assessments = p.assessments || [];
    // Replace previous result for this category or append
    const idx = p.assessments.findIndex(a => a.category.toLowerCase() === category.toLowerCase());
    if (idx >= 0) {
      p.assessments[idx] = resultRecord;
    } else {
      p.assessments.push(resultRecord);
    }
  }

  res.json({
    success: true,
    result: resultRecord,
    review
  });
});

// GET mentor resources
app.get('/api/resources', (req, res) => {
  res.json({ success: true, count: inMemoryResources.length, resources: inMemoryResources });
});

// POST add mentor resource
app.post('/api/resources', (req, res) => {
  const { title, category, recommendedBy, url, description } = req.body;
  const newResource = {
    id: `rec-${Date.now()}`,
    title,
    category: category || 'General',
    recommendedBy: recommendedBy || 'Mentor',
    url: url || 'https://looplearn.org',
    description: description || 'Recommended learning module for skill advancement.'
  };
  inMemoryResources.unshift(newResource);
  res.status(201).json({ success: true, resource: newResource });
});

app.listen(PORT, () => {
  console.log(`🚀 SkillForge Core Service running on port ${PORT}`);
});
