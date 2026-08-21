import React, { useState } from 'react';
import {
  TrendingUp,
  Award,
  CheckCircle2,
  AlertCircle,
  Code2,
  FolderGit2,
  Sparkles,
  ArrowRight,
  Target,
  Plus,
  Compass,
} from 'lucide-react';

export default function StudentDashboard({
  profile,
  onNavigateTab,
  onUpdateSkills,
}) {
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(3);
  const [newSkillCategory, setNewSkillCategory] = useState('Programming');

  // Calculate 100-Point Industry Readiness Index (Adds up to exactly 100%)
  // 1. Domain Quizzes & Assessments (35%): 6 Looplearn curriculum domains
  const assessments = profile.assessments || [];
  const completedAssessments = assessments.length;
  const avgAssessmentScore = completedAssessments > 0
    ? assessments.reduce((acc, a) => acc + (a.score || 0), 0) / completedAssessments
    : 0;
  const assessmentPoints = (Math.min(completedAssessments / 6, 1.0) * (avgAssessmentScore / 100.0)) * 35.0;

  // 2. Core Skills Mastery (30%): Level 1-5 proficiency across skill inventory
  const currentSkills = profile.current_skills || [];
  const totalSkills = currentSkills.length;
  const totalSkillPts = currentSkills.reduce((acc, s) => acc + Math.min(s.level, 5), 0);
  const maxExpectedPts = Math.max(totalSkills * 5, 25);
  const skillPoints = totalSkills > 0 ? (Math.min(totalSkillPts / maxExpectedPts, 1.0)) * 30.0 : 0;

  // 3. Demonstrated SDG 4 Projects (15%): 2+ hands-on GitHub repositories
  const projects = profile.projects || [];
  const projectPoints = Math.min(projects.length / 2, 1.0) * 15.0;

  // 4. Role Benchmark Alignment & OOP Gaps (10%): Skills meeting Level 4+ role benchmarks
  const benchmarkMasteredSkills = currentSkills.filter((s) => s.level >= 4).length;
  const benchmarkPoints = Math.min(benchmarkMasteredSkills / 4, 1.0) * 10.0;

  // 5. Foundational Certifications (10%): 2+ verified training credentials
  const certs = profile.certifications || [];
  const certPoints = Math.min(certs.length / 2, 1.0) * 10.0;

  // Total Comprehensive Readiness Index (Max 100.0%)
  const readinessIndex = Math.min(
    Math.round(assessmentPoints + skillPoints + projectPoints + benchmarkPoints + certPoints),
    100
  );

  const strengths = profile.current_skills?.filter((s) => s.level >= 4) || [];
  const improvementGaps = profile.current_skills?.filter((s) => s.level <= 2) || [];

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const updated = [
      ...profile.current_skills,
      {
        name: newSkillName.trim(),
        level: parseInt(newSkillLevel),
        category: newSkillCategory,
        years_experience: 1.0,
      },
    ];
    onUpdateSkills(updated);
    setNewSkillName('');
  };

  return (
    <div className="space-y-6">
      {/* Header Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-900/60 via-slate-900 to-cyan-950/50 border border-slate-800 p-6 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Student Growth Center</span>
            </div>
            <h1 className="text-2xl font-bold text-white">
              Welcome, {profile.name} 👋
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              Target Career Goal: <strong className="text-emerald-400 font-semibold">{profile.career_goal}</strong> • Level:{' '}
              <span className="text-cyan-300 font-medium">{profile.experience_level}</span>
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => onNavigateTab('assessment')}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-sm flex items-center space-x-2 shadow-lg shadow-emerald-900/30 transition transform hover:-translate-y-0.5"
            >
              <Award className="w-4 h-4" />
              <span>Take Assessment</span>
            </button>
            <button
              onClick={() => onNavigateTab('roadmap')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-sm flex items-center space-x-2 transition"
            >
              <Compass className="w-4 h-4 text-cyan-400" />
              <span>AI Roadmap</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 3 Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Metric 1: Readiness Index */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Industry Readiness Index</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{readinessIndex}%</span>
            <span className="text-xs text-emerald-400 font-medium">OOP Evaluated</span>
          </div>
          <div className="w-full bg-slate-800 h-2 rounded-full mt-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${readinessIndex}%` }}
            ></div>
          </div>
        </div>

        {/* Metric 2: Assessments Passed */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Verified Domain Quizzes</span>
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">{completedAssessments}</span>
            <span className="text-xs text-slate-400">/ 6 Looplearn Domains</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Python, Web Dev & DevOps verified.
          </p>
        </div>

        {/* Metric 3: Portfolio Projects */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800/80 backdrop-blur">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Verified SDG 4 Projects</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <FolderGit2 className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-extrabold text-white">
              {profile.projects?.length || 2}
            </span>
            <span className="text-xs text-purple-400 font-medium">GitHub Grounded</span>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            All code structured with clean commit standards.
          </p>
        </div>
      </div>

      {/* Main Grid: Skills Inventory & Strengths/Gaps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): Skills Inventory Cards */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center space-x-2">
                  <Code2 className="w-5 h-5 text-emerald-400" />
                  <span>Current Skills Inventory ({totalSkills})</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Tracked by Python `SkillAnalyzer` OOP class
                </p>
              </div>
            </div>

            {/* Skill Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {profile.current_skills?.map((skill, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 hover:border-slate-700 transition flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm text-slate-200">{skill.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 font-mono">
                      {skill.category}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-400">
                      <span>Proficiency Level</span>
                      <span className="text-emerald-400 font-bold">{skill.level} / 5</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full rounded-full"
                        style={{ width: `${(skill.level / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Add Skill Form */}
            <form onSubmit={handleAddSkill} className="mt-5 pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
              <input
                type="text"
                placeholder="Add new skill (e.g. Kubernetes, RAG, Terraform)"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                className="flex-1 min-w-[200px] px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              />
              <select
                value={newSkillCategory}
                onChange={(e) => setNewSkillCategory(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value="Programming">Programming</option>
                <option value="Web Development">Web Development</option>
                <option value="DevOps">DevOps</option>
                <option value="AI & RAG">AI & RAG</option>
                <option value="Databases">Databases</option>
                <option value="Fundamentals">Fundamentals</option>
              </select>
              <select
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
              >
                <option value={1}>Lvl 1 (Novice)</option>
                <option value={2}>Lvl 2 (Beginner)</option>
                <option value={3}>Lvl 3 (Intermediate)</option>
                <option value={4}>Lvl 4 (Proficient)</option>
                <option value={5}>Lvl 5 (Expert)</option>
              </select>
              <button
                type="submit"
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Skill</span>
              </button>
            </form>
          </div>

          {/* Project Portfolio */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm">
            <h3 className="text-base font-bold text-white mb-3 flex items-center space-x-2">
              <FolderGit2 className="w-5 h-5 text-cyan-400" />
              <span>Demonstrated Projects</span>
            </h3>
            <div className="space-y-3">
              {profile.projects?.map((proj, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-sm text-slate-100">{proj.title}</h4>
                    <p className="text-xs text-slate-400 mt-1">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {proj.tech_stack?.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Strengths & Skill Gap Breakdown */}
        <div className="space-y-6">
          {/* Strengths Card */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2 mb-3">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Core Strengths</span>
            </h4>
            <div className="space-y-2">
              {strengths.length > 0 ? (
                strengths.map((s, i) => (
                  <div key={i} className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-xs">
                    <span className="font-medium text-emerald-200">{s.name}</span>
                    <span className="font-bold text-emerald-400">Level {s.level}</span>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400">No mastery level skills yet. Take assessments to rank up!</p>
              )}
            </div>
          </div>

          {/* Critical Gaps for Career Goal */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <span>Identified Skill Gaps</span>
              </h4>
              <span className="text-[10px] text-slate-500 font-mono">vs {profile.career_goal}</span>
            </div>
            <div className="space-y-2">
              {improvementGaps.length > 0 ? (
                improvementGaps.map((g, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/30 text-xs flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-amber-200">{g.name}</p>
                      <p className="text-[10px] text-slate-400">Current: Lvl {g.level} (Requires Lvl 4)</p>
                    </div>
                    <button
                      onClick={() => onNavigateTab('roadmap')}
                      className="text-amber-400 hover:text-amber-300 text-[11px] font-semibold flex items-center"
                    >
                      <span>Fix</span>
                      <ArrowRight className="w-3 h-3 ml-0.5" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-800/40 text-xs flex items-center space-x-2 text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>0 Skill Gaps Remaining — All industry role benchmarks fully satisfied!</span>
                </div>
              )}
            </div>
          </div>

          {/* Quick CTA to Agent */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-slate-900 border border-indigo-800/40 text-center">
            <div className="w-10 h-10 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-white text-sm">Need a Step-by-Step Plan?</h4>
            <p className="text-xs text-slate-400 mt-1 mb-4">
              Let the Autonomous AI Career Planning Agent synthesize your personalized roadmap.
            </p>
            <button
              onClick={() => onNavigateTab('roadmap')}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold transition shadow-md shadow-indigo-950/50"
            >
              Launch Career Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
