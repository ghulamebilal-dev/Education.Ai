import React from 'react';
import {
  LayoutDashboard,
  Award,
  Compass,
  MessageSquareCode,
  Users,
  TerminalSquare,
  Sparkles,
  BookOpen,
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, currentUser }) {
  const navItems = [
    { id: 'dashboard', label: 'Student Dashboard', icon: LayoutDashboard, roles: ['student', 'mentor', 'admin'] },
    { id: 'assessment', label: 'Skill Assessments', icon: Award, roles: ['student', 'mentor', 'admin'] },
    { id: 'roadmap', label: 'AI Career Roadmap', icon: Compass, roles: ['student', 'mentor', 'admin'] },
    { id: 'assistant', label: 'RAG Knowledge AI', icon: MessageSquareCode, roles: ['student', 'mentor', 'admin'] },
    { id: 'mentor_hub', label: 'Mentor & Admin Hub', icon: Users, roles: ['mentor', 'admin'] },
    { id: 'devops', label: 'DevOps & IaC Specs', icon: TerminalSquare, roles: ['student', 'mentor', 'admin'] },
  ];

  const filteredItems = navItems.filter((item) => item.roles.includes(currentUser.role));

  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col justify-between p-4 shrink-0 hidden md:flex min-h-[calc(100vh-61px)]">
      <div className="space-y-6">
        {/* Navigation Section */}
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold px-3 mb-2">
            Navigation Menu
          </p>
          <nav className="space-y-1">
            {filteredItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    isActive
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 shadow-inner'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* SDG Impact Highlight Card */}
        <div className="p-3.5 rounded-xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-800/40">
          <div className="flex items-center space-x-2 text-emerald-400 font-semibold text-xs mb-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>UN SDGs: 4, 8, 9 & 10</span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Empowering youth with verified technical skills (SDG 4 & 8), modern industry infrastructure (SDG 9), and reduced inequality in education (SDG 10).
          </p>
        </div>
      </div>

      {/* System Status Footer */}
      <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-500 space-y-1">
        <div className="flex items-center justify-between">
          <span>Python Microservice</span>
          <span className="text-emerald-400 font-mono">OOP Active :8000</span>
        </div>
        <div className="flex items-center justify-between">
          <span>RAG & Agent Service</span>
          <span className="text-cyan-400 font-mono">Online :5003</span>
        </div>
        <div className="flex items-center justify-between">
          <span>API Gateway</span>
          <span className="text-indigo-400 font-mono">Routing :5000</span>
        </div>
      </div>
    </aside>
  );
}
