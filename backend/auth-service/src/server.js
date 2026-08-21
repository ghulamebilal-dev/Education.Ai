const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const { verifyToken, requireRole, JWT_SECRET } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skillforge';

app.use(cors());
app.use(express.json());

let isMongoConnected = false;

// Fallback in-memory user store
const inMemoryUsers = [
  {
    id: 'usr-std-01',
    name: 'Bilal',
    email: 'student@skillforge.edu',
    passwordHash: bcrypt.hashSync('student123', 10),
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    createdAt: new Date(),
  },
  {
    id: 'usr-mnt-01',
    name: 'Dr. Marcus Vance (Mentor)',
    email: 'mentor@skillforge.edu',
    passwordHash: bcrypt.hashSync('mentor123', 10),
    role: 'mentor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    createdAt: new Date(),
  },
  {
    id: 'usr-adm-01',
    name: 'Elena Rostova (Admin)',
    email: 'admin@skillforge.edu',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    createdAt: new Date(),
  }
];

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    isMongoConnected = true;
    console.log('✅ Auth Service connected to MongoDB');
  })
  .catch((err) => {
    console.log('ℹ️ MongoDB not detected. Running Auth Service in resilient In-Memory mode.');
  });

// Routes
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    service: 'Auth Service',
    database: isMongoConnected ? 'MongoDB Connected' : 'In-Memory Store',
    timestamp: new Date().toISOString()
  });
});

// Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role = 'student' } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const existing = inMemoryUsers.find(u => u.email === normalizedEmail);
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email is already registered.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUser = {
      id: `usr-${Date.now()}`,
      name,
      email: normalizedEmail,
      passwordHash,
      role: ['student', 'mentor', 'admin'].includes(role) ? role : 'student',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      createdAt: new Date(),
    };

    inMemoryUsers.push(newUser);

    const token = jwt.sign(
      { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, avatar: newUser.avatar }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const user = inMemoryUsers.find(u => u.email === normalizedEmail);
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    return res.json({
      success: true,
      message: 'Login successful',
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
});

// Get Current User
app.get('/api/auth/me', verifyToken, (req, res) => {
  const user = inMemoryUsers.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found.' });
  }
  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar }
  });
});

// Get All Users (Admin / Mentor only)
app.get('/api/auth/users', verifyToken, requireRole(['admin', 'mentor']), (req, res) => {
  const sanitized = inMemoryUsers.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    role: u.role,
    createdAt: u.createdAt,
  }));
  res.json({ success: true, count: sanitized.length, users: sanitized });
});

app.listen(PORT, () => {
  console.log(`🚀 SkillForge Auth Service running on port ${PORT}`);
});
