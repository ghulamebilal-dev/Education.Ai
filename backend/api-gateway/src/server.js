const express = require('express');
const cors = require('cors');
const proxy = require('express-http-proxy');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 5000;

// Microservice Target URLs (configurable via environment variables)
const AUTH_SERVICE_URL = process.env.AUTH_SERVICE_URL || 'http://127.0.0.1:5001';
const CORE_SERVICE_URL = process.env.CORE_SERVICE_URL || 'http://127.0.0.1:5002';
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://127.0.0.1:5003';
const PYTHON_SERVICE_URL = process.env.PYTHON_SERVICE_URL || 'http://127.0.0.1:8000';

app.use(cors());
app.use(morgan('dev'));

// Central API Gateway Health Check
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    gateway: 'SkillForge API Gateway',
    routing_table: {
      auth_service: AUTH_SERVICE_URL,
      core_service: CORE_SERVICE_URL,
      ai_service: AI_SERVICE_URL,
      python_service: PYTHON_SERVICE_URL,
    },
    timestamp: new Date().toISOString(),
  });
});

// Proxy Routes
// 1. Auth Service Routing
app.use('/api/auth', proxy(AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/auth${req.url}`,
}));

// 2. Core Service Routing (Profile, Assessments, Resources)
app.use('/api/profile', proxy(CORE_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/profile${req.url}`,
}));
app.use('/api/profiles', proxy(CORE_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/profiles${req.url}`,
}));
app.use('/api/assessments', proxy(CORE_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/assessments${req.url}`,
}));
app.use('/api/resources', proxy(CORE_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/resources${req.url}`,
}));

// 3. AI Service Routing (Chat RAG, Agent Plan, Knowledge Search)
app.use('/api/ai', proxy(AI_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api/ai${req.url}`,
}));

// 4. Python OOP Microservice Routing (Analyze, Gap, Roadmap)
app.use('/api/python', proxy(PYTHON_SERVICE_URL, {
  proxyReqPathResolver: (req) => `/api${req.url}`,
}));

app.listen(PORT, () => {
  console.log(`🌐 SkillForge API Gateway active on http://127.0.0.1:${PORT}`);
});
