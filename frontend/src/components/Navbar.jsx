import React from 'react';
import { Sparkles, Shield, UserCheck, GraduationCap, Server } from 'lucide-react';

export default function Navbar({ currentUser, onSwitchRole, onOpenDevOpsModal }) {
  return (
    <header className="bg-slate-900/90 backdrop-blur border-b border-slate-800 sticky top-0 z-40 px-6 py-3.5 flex items-center justify-between">
      {/* Brand Logo & Title */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <GraduationCap className="w-6 h-6 text-slate-950 font-bold" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xl font-extrabold bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              SkillForge
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 border border-emerald-800/50">
              SDG 4, 8, 9 & 10
            </span>
          </div>
          <p className="text-[11px] text-slate-400 hidden sm:block">
            AI-Powered Student Skills & Career Development Platform
          </p>
        </div>
      </div>

      {/* Center SDG Info */}
      <div className="hidden lg:flex items-center space-x-2 text-xs text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-full border border-slate-800">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
        <span>Looplearn Hackathon 2026</span>
        <span className="text-slate-600">•</span>
        <span className="text-emerald-400 font-medium">Quality Education</span>
      </div>

      {/* Role Switcher & User Profile */}
      <div className="flex items-center space-x-3">
        {/* DevOps Modal Trigger */}
        <button
          onClick={onOpenDevOpsModal}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-medium border border-slate-700 hover:border-emerald-500/50 transition"
          title="View Live DevOps, Docker & K8s Architecture"
        >
          <Server className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden md:inline">DevOps Topology</span>
        </button>

        {/* Quick Role Switcher Buttons */}
        <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => onSwitchRole('student')}
            className={`px-2.5 py-1 rounded-md transition font-medium ${
              currentUser.role === 'student'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => onSwitchRole('mentor')}
            className={`px-2.5 py-1 rounded-md transition font-medium ${
              currentUser.role === 'mentor'
                ? 'bg-cyan-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Mentor
          </button>
          <button
            onClick={() => onSwitchRole('admin')}
            className={`px-2.5 py-1 rounded-md transition font-medium ${
              currentUser.role === 'admin'
                ? 'bg-purple-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Admin
          </button>
        </div>

        {/* User Info Avatar */}
        <div className="flex items-center space-x-2 pl-2 border-l border-slate-800">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-8 h-8 rounded-full ring-2 ring-emerald-500/30 object-cover"
          />
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-slate-200 leading-tight">{currentUser.name}</p>
            <p className="text-[10px] text-emerald-400 uppercase tracking-wider font-bold">
              {currentUser.role}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
