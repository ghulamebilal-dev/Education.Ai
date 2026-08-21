import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import StudentDashboard from './components/StudentDashboard';
import SkillAssessment from './components/SkillAssessment';
import RoadmapView from './components/RoadmapView';
import AIAssistantModal from './components/AIAssistantModal';
import MentorAdminView from './components/MentorAdminView';
import DevOpsInfraModal from './components/DevOpsInfraModal';
import { api } from './services/api';

const USERS = {
  student: {
    id: 'usr-std-01',
    name: 'Bilal',
    email: 'student@skillforge.edu',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
  },
  mentor: {
    id: 'usr-mnt-01',
    name: 'Dr. Marcus Vance',
    email: 'mentor@skillforge.edu',
    role: 'mentor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
  },
  admin: {
    id: 'usr-adm-01',
    name: 'Elena Rostova',
    email: 'admin@skillforge.edu',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
  },
};

export default function App() {
  const [currentUser, setCurrentUser] = useState(USERS.student);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDevOpsModalOpen, setIsDevOpsModalOpen] = useState(false);
  const [studentProfile, setStudentProfile] = useState({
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
        github_url: 'https://github.com/example/sdg4-platform',
      },
      {
        title: 'Python CLI Quiz Bot & OOP Service',
        description: 'Microservice with abstract base classes, typing, and automated unit testing.',
        tech_stack: ['Python', 'FastAPI', 'OOP', 'Pytest'],
        github_url: 'https://github.com/example/py-quiz-bot',
      },
      {
        title: 'Containerized RAG & Agentic Hub',
        description: 'Knowledge retrieval grounding with multi-tool ReAct agent and Docker/K8s manifests.',
        tech_stack: ['FastAPI', 'RAG', 'Docker', 'Kubernetes', 'Terraform'],
        github_url: 'https://github.com/example/rag-agent-hub',
      },
    ],
    certifications: [
      'Looplearn Foundations of Python & OOP',
      'Git & GitHub Collaborative Workflow',
      'Docker, Kubernetes & Terraform DevOps Mastery',
      'Generative AI & RAG Engineering Specialist',
    ],
  });

  useEffect(() => {
    loadProfile();
  }, [currentUser]);

  const loadProfile = async () => {
    try {
      const resp = await api.getProfile(currentUser.id);
      if (resp && resp.profile) {
        setStudentProfile(resp.profile);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleSwitchRole = (role) => {
    const selected = USERS[role] || USERS.student;
    setCurrentUser(selected);
    if (role === 'mentor' || role === 'admin') {
      setActiveTab('mentor_hub');
    } else {
      setActiveTab('dashboard');
    }
  };

  const handleUpdateSkills = async (newSkills) => {
    const updated = { ...studentProfile, current_skills: newSkills };
    setStudentProfile(updated);
    await api.updateProfile(studentProfile.userId, updated);
  };

  const handleAssessmentCompleted = (result) => {
    loadProfile();
  };

  const handleUpdateProfile = async (partial) => {
    const updated = { ...studentProfile, ...partial };
    setStudentProfile(updated);
    await api.updateProfile(studentProfile.userId, updated);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Navigation */}
      <Navbar
        currentUser={currentUser}
        onSwitchRole={handleSwitchRole}
        onOpenDevOpsModal={() => setIsDevOpsModalOpen(true)}
      />

      {/* Main Container with Sidebar + Content Area */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'devops') {
              setIsDevOpsModalOpen(true);
            } else {
              setActiveTab(tab);
            }
          }}
          currentUser={currentUser}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <StudentDashboard
              profile={studentProfile}
              onNavigateTab={(tab) => setActiveTab(tab)}
              onUpdateSkills={handleUpdateSkills}
            />
          )}

          {activeTab === 'assessment' && (
            <SkillAssessment
              profile={studentProfile}
              onAssessmentCompleted={handleAssessmentCompleted}
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView
              profile={studentProfile}
              onUpdateProfile={handleUpdateProfile}
            />
          )}

          {activeTab === 'assistant' && (
            <AIAssistantModal currentUser={currentUser} />
          )}

          {activeTab === 'mentor_hub' && (
            <MentorAdminView currentUser={currentUser} />
          )}
        </main>
      </div>

      {/* DevOps & IaC Topology Specs Modal */}
      <DevOpsInfraModal
        isOpen={isDevOpsModalOpen}
        onClose={() => setIsDevOpsModalOpen(false)}
      />
    </div>
  );
}
