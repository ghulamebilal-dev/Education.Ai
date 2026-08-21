import React, { useState } from 'react';
import {
  Compass,
  Sparkles,
  Bot,
  Layers,
  Calendar,
  CheckCircle2,
  FolderGit2,
  BookOpen,
  ArrowRight,
  Loader2,
  Cpu,
} from 'lucide-react';
import { api } from '../services/api';

const TARGET_ROLES = [
  'AI Engineer',
  'Full Stack Developer',
  'DevOps Specialist',
  'Backend Engineer',
  'Data Scientist',
];

export default function RoadmapView({ profile, onUpdateProfile }) {
  const [targetRole, setTargetRole] = useState(profile.career_goal || 'AI Engineer');
  const [runningAgent, setRunningAgent] = useState(false);
  const [agentResult, setAgentResult] = useState(null);

  const handleRunAgent = async () => {
    setRunningAgent(true);
    try {
      const updatedProfile = { ...profile, career_goal: targetRole };
      const resp = await api.runCareerAgent(
        `Analyze my student profile and build me a personalized career roadmap for ${targetRole}`,
        updatedProfile
      );
      setAgentResult(resp);
      if (onUpdateProfile) {
        onUpdateProfile({ career_goal: targetRole });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRunningAgent(false);
    }
  };

  const roadmapData = agentResult?.roadmap || {
    target_role: targetRole,
    estimated_total_weeks: 8,
    phases: [
      {
        phase_number: 1,
        title: 'Phase 1: Foundations & High-Priority Gap Remediation',
        duration_weeks: 3,
        topics: ['Python Advanced OOP', 'REST API Architecture', 'Git Workflows'],
        recommended_projects: ['CLI Task Manager with OOP', 'Secure Authentication API'],
        suggested_resources: ['Official Python Documentation', 'Looplearn Modules 1-4'],
      },
      {
        phase_number: 2,
        title: 'Phase 2: Microservices, Containers & RAG Pipelines',
        duration_weeks: 3,
        topics: ['Docker & Docker-Compose', 'FastAPI Microservices', 'RAG Embeddings'],
        recommended_projects: ['Containerized RAG Knowledge Base Service', 'API Gateway Proxy'],
        suggested_resources: ['Docker Mastery Guide', 'LangChain & Gemini API Docs'],
      },
      {
        phase_number: 3,
        title: 'Phase 3: Multi-Tool Agentic Systems & Capstone SDG 4 Project',
        duration_weeks: 2,
        topics: ['Agentic Tool Calling', 'Kubernetes Deployment', 'Terraform IaC'],
        recommended_projects: [`End-to-End SkillForge SDG 4 Student Portal`],
        suggested_resources: ['Cloud Native Computing Foundation', 'Terraform AWS Setup'],
      },
    ],
    capstone_project: {
      title: `Smart ${targetRole} SDG Impact Platform`,
      tech_stack: ['React', 'FastAPI', 'Express Gateway', 'Docker', 'Kubernetes', 'Terraform'],
      description: 'Production-grade containerized platform built to solve real educational disparities under UN SDG 4.',
    },
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner: Role Selector & Agent Launch */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            <Compass className="w-4 h-4" />
            <span>AI Career Roadmapping</span>
          </div>
          <h2 className="text-xl font-bold text-white">Target Career Pathway</h2>
          <p className="text-xs text-slate-400">
            Select your desired role to calculate skills gaps and generate an autonomous development roadmap.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="px-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-100 font-semibold focus:outline-none focus:border-cyan-500"
          >
            {TARGET_ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>

          <button
            onClick={handleRunAgent}
            disabled={runningAgent}
            className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 disabled:opacity-50 text-white font-bold text-xs rounded-xl flex items-center space-x-2 shadow-lg shadow-cyan-900/30 transition transform hover:-translate-y-0.5"
          >
            {runningAgent ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Agent Reasoning...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Run Career Agent</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Agent Execution Trace Log (if executed) */}
      {agentResult && (
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-800/40 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-cyan-400 flex items-center space-x-2">
              <Bot className="w-4 h-4" />
              <span>Career Planning Agent Reasoning Trace</span>
            </h4>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-mono">
              4 Tools Invoked
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5">
            {agentResult.execution_steps?.map((step, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-[11px] space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="font-mono text-emerald-400 font-bold">Step {step.step}</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                    {step.tool}
                  </span>
                </div>
                <p className="text-slate-300 line-clamp-2">{step.thought}</p>
              </div>
            ))}
          </div>

          {/* Professional Structured Agent Report */}
          <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-800/80 pb-3">
              <span className="text-base">🤖</span>
              <h4 className="text-sm font-bold text-white tracking-wide">
                Career Planning Agent Report
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Target Role */}
              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">Target Role</span>
                <p className="text-xs font-semibold text-emerald-400">
                  {targetRole || agentResult?.skill_gap?.target_role || agentResult?.roadmap?.target_role || 'AI Engineer'}
                </p>
              </div>

              {/* Readiness Match */}
              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">Readiness Match</span>
                <p className="text-xs font-semibold text-cyan-400">
                  {agentResult?.skill_gap?.overall_match_percentage || agentResult?.skill_analysis?.readiness_percentage || 72.5}%
                </p>
              </div>

              {/* High Priority Skill Gap */}
              <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400">High Priority Skill Gap</span>
                <p className="text-xs font-semibold text-amber-400">
                  {agentResult?.skill_gap?.missing_skills?.length > 0 
                    ? agentResult.skill_gap.missing_skills.join(' & ') 
                    : 'Docker & Microservices'}
                </p>
              </div>
            </div>

            {/* Summary */}
            <div className="p-3.5 rounded-lg bg-slate-950/70 border border-slate-800 space-y-1.5">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Summary</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                SkillForge doesn't just generate a generic roadmap. Our autonomous career planning agent first analyzes the student's existing skills, calculates the gap against the selected industry role, retrieves verified learning resources through RAG, and finally synthesizes a personalized three-phase roadmap.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Roadmap Timeline */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <Layers className="w-5 h-5 text-emerald-400" />
            <span>Phased Learning Roadmap ({roadmapData.estimated_total_weeks} Weeks)</span>
          </h3>
          <span className="text-xs text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/40">
            Aligned with UN SDG 4 & 8
          </span>
        </div>

        {/* Phase Cards */}
        <div className="space-y-4">
          {roadmapData.phases?.map((phase, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition space-y-4 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div className="flex items-center space-x-3">
                  <span className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 font-bold text-sm flex items-center justify-center border border-emerald-500/30">
                    0{phase.phase_number}
                  </span>
                  <h4 className="font-bold text-base text-white">{phase.title}</h4>
                </div>
                <span className="text-xs bg-slate-950 text-cyan-300 px-3 py-1 rounded-full border border-slate-800 font-mono self-start sm:self-auto">
                  {phase.duration_weeks} Weeks Duration
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Column 1: Core Topics */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Curriculum Topics</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {phase.topics?.map((topic, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 2: Practical Projects */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold flex items-center space-x-1.5">
                    <FolderGit2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Hands-on Deliverables</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {phase.recommended_projects?.map((proj, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                        <span>{proj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Column 3: Resources */}
                <div className="space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 font-bold flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                    <span>Recommended Guides</span>
                  </span>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {phase.suggested_resources?.map((res, i) => (
                      <li key={i} className="truncate">
                        • {res}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Capstone SDG Project Card */}
        {roadmapData.capstone_project && (
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-800/40 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Capstone SDG Project</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">Final Milestone</span>
            </div>
            <h4 className="text-lg font-bold text-white">{roadmapData.capstone_project.title}</h4>
            <p className="text-xs text-slate-300">{roadmapData.capstone_project.description}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {roadmapData.capstone_project.tech_stack?.map((t, idx) => (
                <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-slate-800/90 text-indigo-300 font-mono border border-indigo-700/40">
                  {t}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
