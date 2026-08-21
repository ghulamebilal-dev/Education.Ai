import React, { useState, useEffect } from 'react';
import {
  Users,
  ShieldCheck,
  BookPlus,
  Plus,
  Search,
  ExternalLink,
  CheckCircle,
  TrendingUp,
  GraduationCap,
} from 'lucide-react';
import { api } from '../services/api';

export default function MentorAdminView({ currentUser }) {
  const [profiles, setProfiles] = useState([]);
  const [resources, setResources] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('DevOps');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const pResp = await api.getAllProfiles();
      if (pResp && pResp.profiles) {
        setProfiles(pResp.profiles);
      }
      const rResp = await api.getResources();
      if (rResp && rResp.resources) {
        setResources(rResp.resources);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddResource = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const resourceObj = {
      title: newTitle,
      category: newCategory,
      url: newUrl || 'https://looplearn.org',
      recommendedBy: currentUser.name,
      description: newDesc || 'Recommended curated resource for student upskilling.',
    };

    const resp = await api.addResource(resourceObj);
    if (resp && resp.resource) {
      setResources((prev) => [resp.resource, ...prev]);
      setNewTitle('');
      setNewUrl('');
      setNewDesc('');
    }
  };

  const filteredProfiles = profiles.filter(
    (p) =>
      p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.career_goal?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <ShieldCheck className="w-4 h-4" />
            <span>Mentor & Administrator Console</span>
          </div>
          <h2 className="text-xl font-bold text-white">Student Cohort Oversight & Resource Curation</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track student skill gaps, review assessment completions, and publish verified learning materials.
          </p>
        </div>

        <span className="text-xs px-3 py-1.5 rounded-full bg-purple-950/80 text-purple-300 border border-purple-800 font-mono self-start md:self-auto">
          Role: {currentUser.role.toUpperCase()}
        </span>
      </div>

      {/* Grid: 2 Columns (Student Directory & Resource Curator) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Student Cohort Directory (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="font-bold text-sm text-white flex items-center space-x-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Enrolled Students ({profiles.length})</span>
              </h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search by student name or goal..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-emerald-500 w-full sm:w-60"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredProfiles.length > 0 ? (
                filteredProfiles.map((student, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-3 hover:border-slate-700 transition"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-bold text-sm text-slate-200">{student.name}</h4>
                        <p className="text-xs text-slate-400">
                          Goal: <span className="text-cyan-400 font-semibold">{student.career_goal}</span> •{' '}
                          {student.education}
                        </p>
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-lg bg-emerald-950 text-emerald-400 font-mono font-bold border border-emerald-800/40 self-start sm:self-auto">
                        {student.assessments?.length || 0} Quizzes Passed
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {student.current_skills?.map((s, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
                        >
                          {s.name} (Lvl {s.level})
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-xs text-slate-500">
                  No students matching your search criteria.
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Resource Curator */}
        <div className="space-y-6">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h3 className="font-bold text-sm text-white flex items-center space-x-2">
              <BookPlus className="w-4 h-4 text-cyan-400" />
              <span>Curate Learning Resource</span>
            </h3>

            <form onSubmit={handleAddResource} className="space-y-3">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">Title</label>
                <input
                  type="text"
                  placeholder="e.g. Advanced Docker & K8s Architecture"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="DevOps">DevOps & IaC</option>
                  <option value="Artificial Intelligence">Artificial Intelligence & RAG</option>
                  <option value="Web Development">Web Development</option>
                  <option value="Python & OOP">Python & OOP</option>
                  <option value="Databases">Databases</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">Resource URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">Description / Notes</label>
                <textarea
                  rows={2}
                  placeholder="Briefly explain what students will learn from this module..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full mt-1 px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition shadow-sm"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Publish Resource</span>
              </button>
            </form>
          </div>

          {/* Published Resources List */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <h4 className="font-bold text-xs uppercase text-slate-400 tracking-wider">
              Published Resources ({resources.length})
            </h4>
            <div className="space-y-2.5">
              {resources.map((res, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-200 truncate">{res.title}</span>
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400 font-mono">
                      {res.category}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{res.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
