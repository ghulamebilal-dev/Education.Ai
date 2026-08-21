import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { api } from '../services/api';

const DOMAINS = [
  { id: 'python', name: 'Python + OOP', icon: '🐍', desc: 'Classes, Inheritance, Decorators, Typing' },
  { id: 'web_dev', name: 'Web Development', icon: '🌐', desc: 'React 18, Express, REST APIs, State' },
  { id: 'git', name: 'Git & GitHub', icon: '🌿', desc: 'Branching, PRs, Commits, Version Control' },
  { id: 'devops', name: 'DevOps & IaC', icon: '🐳', desc: 'Docker, Kubernetes, Linux, Terraform' },
  { id: 'ai', name: 'Generative & Agentic AI', icon: '🤖', desc: 'RAG Grounding, LLMs, ReAct Tools' },
  { id: 'database', name: 'Database Architecture', icon: '🗄️', desc: 'MongoDB NoSQL, Indexing, Schemas' },
];

export default function SkillAssessment({ profile, onAssessmentCompleted }) {
  const [selectedDomain, setSelectedDomain] = useState('python');
  const [currentStep, setCurrentStep] = useState('intro'); // 'intro', 'taking', 'results'
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [scoreResult, setScoreResult] = useState(null);
  const [reviewData, setReviewData] = useState([]);
  const [loading, setLoading] = useState(false);

  const startQuiz = async (domainId) => {
    setSelectedDomain(domainId);
    setLoading(true);
    setUserAnswers({});
    setScoreResult(null);
    try {
      const resp = await api.getQuestions(domainId);
      if (resp && resp.questions) {
        setQuestions(resp.questions);
        setCurrentStep('taking');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionId, optionIndex) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitQuiz = async () => {
    setLoading(true);
    try {
      const resp = await api.submitAssessment(profile.userId, selectedDomain, userAnswers);
      if (resp && resp.result) {
        setScoreResult(resp.result);
        setReviewData(resp.review || []);
        setCurrentStep('results');
        if (onAssessmentCompleted) {
          onAssessmentCompleted(resp.result);
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-slate-900 border border-slate-800">
        <div>
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-1">
            <Award className="w-4 h-4" />
            <span>Looplearn Skills Verification</span>
          </div>
          <h2 className="text-xl font-bold text-white">Interactive Skill Assessments</h2>
          <p className="text-xs text-slate-400 mt-1">
            Test your proficiency across 6 fundamental curriculum domains to calculate your readiness score.
          </p>
        </div>

        {currentStep !== 'intro' && (
          <button
            onClick={() => setCurrentStep('intro')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 flex items-center space-x-1.5 transition self-start sm:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>All Domains</span>
          </button>
        )}
      </div>

      {/* STEP 1: DOMAIN SELECTOR */}
      {currentStep === 'intro' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {DOMAINS.map((domain) => {
            const pastResult = profile.assessments?.find(
              (a) => a.category.toLowerCase() === domain.name.toLowerCase() || a.category.toLowerCase() === domain.id
            );

            return (
              <div
                key={domain.id}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{domain.icon}</span>
                    {pastResult ? (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                        {pastResult.score}% Score
                      </span>
                    ) : (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">
                        Not Taken
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-emerald-400 transition">
                    {domain.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">{domain.desc}</p>
                </div>

                <button
                  onClick={() => startQuiz(domain.id)}
                  disabled={loading}
                  className="mt-5 w-full py-2 bg-slate-800 hover:bg-emerald-600 group-hover:bg-emerald-600 text-slate-200 group-hover:text-white rounded-xl text-xs font-semibold flex items-center justify-center space-x-1.5 transition shadow-sm"
                >
                  <span>{pastResult ? 'Retake Quiz' : 'Start Assessment'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* STEP 2: TAKING QUIZ */}
      {currentStep === 'taking' && (
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs text-emerald-400 font-mono uppercase tracking-wider font-bold">
                Domain Assessment
              </span>
              <h3 className="text-lg font-bold text-white">
                {DOMAINS.find((d) => d.id === selectedDomain)?.name} Quiz
              </h3>
            </div>
            <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full font-mono">
              {Object.keys(userAnswers).length} / {questions.length} Answered
            </span>
          </div>

          {/* Question List */}
          <div className="space-y-6">
            {questions.map((q, qIndex) => (
              <div key={q.id} className="p-5 rounded-xl bg-slate-950/80 border border-slate-800 space-y-4 shadow-sm">
                <div className="flex items-start space-x-3">
                  <span className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    0{qIndex + 1}
                  </span>
                  <p className="font-semibold text-sm text-slate-100 leading-relaxed">{q.question}</p>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-1">
                  {q.options.map((opt, optIndex) => {
                    const isSelected = userAnswers[q.id] === optIndex;
                    return (
                      <button
                        key={optIndex}
                        type="button"
                        onClick={() => handleSelectOption(q.id, optIndex)}
                        className={`p-3.5 text-left rounded-xl text-xs font-medium transition border flex items-start space-x-3 ${
                          isSelected
                            ? 'bg-emerald-950/70 border-emerald-500 text-emerald-200 shadow-md ring-1 ring-emerald-500/50'
                            : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5 ${
                            isSelected
                              ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                              : 'border-slate-600 bg-slate-800 text-slate-300'
                          }`}
                        >
                          {String.fromCharCode(65 + optIndex)}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-800">
            <button
              onClick={handleSubmitQuiz}
              disabled={loading || Object.keys(userAnswers).length < questions.length}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-900/30 transition flex items-center space-x-2"
            >
              <span>Submit for Verification</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: RESULTS & EXPLANATION REVIEW */}
      {currentStep === 'results' && scoreResult && (
        <div className="space-y-6">
          {/* Result Score Card */}
          <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900 border border-emerald-800/40 text-center space-y-3">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-white">Assessment Completed!</h3>
            <div className="text-4xl font-extrabold text-emerald-400">
              {scoreResult.score}%
            </div>
            <p className="text-xs text-slate-300">
              You answered <strong className="text-white">{scoreResult.correct_answers}</strong> out of{' '}
              <strong className="text-white">{scoreResult.total_questions}</strong> questions correctly.
              Your student skill profile has been updated!
            </p>
            <div className="pt-2 flex justify-center space-x-3">
              <button
                onClick={() => setCurrentStep('intro')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition"
              >
                Back to Assessments
              </button>
              <button
                onClick={() => startQuiz(selectedDomain)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-semibold transition"
              >
                Retake Quiz
              </button>
            </div>
          </div>

          {/* Question-by-Question Review */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-cyan-400" />
              <span>Detailed Question Review & Explanations</span>
            </h4>

            <div className="space-y-3">
              {reviewData.map((item, idx) => (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border text-xs space-y-2 ${
                    item.isCorrect
                      ? 'bg-emerald-950/20 border-emerald-800/40'
                      : 'bg-rose-950/20 border-rose-800/40'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-2">
                      {item.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                      )}
                      <span className="font-semibold text-slate-200">Question {idx + 1}: {item.question}</span>
                    </div>
                  </div>

                  <p className="text-slate-400 pl-6">
                    <strong className="text-slate-300">Explanation:</strong> {item.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
