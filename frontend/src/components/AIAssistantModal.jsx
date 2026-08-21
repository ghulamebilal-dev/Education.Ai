import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  MessageSquareCode,
  Send,
  Sparkles,
  Bot,
  User,
  ExternalLink,
  BookOpen,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { api } from '../services/api';

const SAMPLE_PROMPTS = [
  'How do I implement Python OOP classes with abstract base classes?',
  'Explain Docker multi-stage builds and why they matter for microservices.',
  'What is the difference between RAG and standard LLM prompting?',
  'What skills do I need to master to become a Full Stack Engineer?',
];

export default function AIAssistantModal({ currentUser }) {
  const [messages, setMessages] = useState([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: `Hello **${currentUser.name}**! I am your **SkillForge RAG Career Assistant**.\n\nI provide verified educational guidance grounded in our **UN SDG 4** curriculum and industry standards.\n\n### How I Can Help You:\n- **Skill Assessment Guidance**: Break down core concepts in Python OOP, Web Development & DevOps.\n- **Grounded Curriculum Recommendations**: Direct references from curated technical roadmaps.\n- **Hands-on Project Ideas**: Real-world SDG deliverables for your portfolio.\n\nAsk any question below to get started!`,
      sources: [
        { title: 'Looplearn SDG 4 Knowledge Base', category: 'Curriculum', url: 'https://looplearn.org' }
      ]
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async (customText) => {
    const textToSend = customText || inputText;
    if (!textToSend.trim()) return;

    const userMsg = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: textToSend,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputText('');
    setLoading(true);

    try {
      const resp = await api.chatRAG(textToSend);
      const assistantMsg = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        text: resp.answer || 'Thank you for your question. Continue building projects and completing domain assessments!',
        sources: resp.retrieved_sources || [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-500 flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center space-x-2">
              <span>SkillForge RAG Knowledge Assistant</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-800 font-mono">
                Grounded
              </span>
            </h3>
            <p className="text-[11px] text-slate-400">
              Retrieval-Augmented Generation across tech roadmaps & course catalogs
            </p>
          </div>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-4 overflow-y-auto space-y-4">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
            >
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs shrink-0 ${
                  isUser ? 'bg-emerald-600 text-white' : 'bg-cyan-600 text-white'
                }`}
              >
                {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>

              <div
                className={`p-4 rounded-2xl max-w-[85%] text-xs leading-relaxed ${
                  isUser
                    ? 'bg-emerald-600 text-white rounded-tr-none'
                    : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none space-y-3'
                }`}
              >
                {/* Render with ReactMarkdown */}
                <div className="markdown-content text-xs text-slate-200">
                  <ReactMarkdown
                    components={{
                      h1: ({ node, ...props }) => <h1 className="text-sm font-extrabold text-white mt-2 mb-1" {...props} />,
                      h2: ({ node, ...props }) => <h2 className="text-xs font-bold text-cyan-300 mt-2 mb-1" {...props} />,
                      h3: ({ node, ...props }) => <h3 className="text-xs font-bold text-emerald-400 mt-2 mb-1" {...props} />,
                      p: ({ node, ...props }) => <p className="text-xs leading-relaxed text-slate-200 my-1.5" {...props} />,
                      strong: ({ node, ...props }) => <strong className="font-bold text-white tracking-normal" {...props} />,
                      em: ({ node, ...props }) => <em className="italic text-slate-300" {...props} />,
                      ul: ({ node, ...props }) => <ul className="list-disc list-inside space-y-1 my-1.5 text-slate-300 text-xs pl-1" {...props} />,
                      ol: ({ node, ...props }) => <ol className="list-decimal list-inside space-y-1 my-1.5 text-slate-300 text-xs pl-1" {...props} />,
                      li: ({ node, ...props }) => <li className="text-xs leading-relaxed text-slate-300" {...props} />,
                      code: ({ node, inline, ...props }) =>
                        inline ? (
                          <code className="bg-slate-900 text-cyan-300 font-mono px-1.5 py-0.5 rounded text-[11px] border border-slate-800" {...props} />
                        ) : (
                          <pre className="bg-slate-900 p-2.5 rounded-lg border border-slate-800 my-2 overflow-x-auto text-[11px] font-mono text-cyan-300">
                            <code {...props} />
                          </pre>
                        ),
                      blockquote: ({ node, ...props }) => (
                        <blockquote className="border-l-2 border-emerald-500 pl-3 py-1 my-2 text-slate-400 italic bg-emerald-950/20 rounded-r" {...props} />
                      ),
                      a: ({ node, ...props }) => (
                        <a className="text-cyan-400 hover:text-cyan-300 underline font-medium transition" target="_blank" rel="noreferrer" {...props} />
                      ),
                    }}
                  >
                    {msg.text}
                  </ReactMarkdown>
                </div>

                {/* Sources if Assistant */}
                {!isUser && msg.sources && msg.sources.length > 0 && (
                  <div className="pt-3 border-t border-slate-800/80 space-y-1">
                    <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center space-x-1">
                      <BookOpen className="w-3 h-3 text-cyan-400" />
                      <span>Retrieved Knowledge Sources:</span>
                    </span>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {msg.sources.map((s, idx) => (
                        <a
                          key={idx}
                          href={s.url || '#'}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[10px] px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-850 text-cyan-300 border border-slate-800 flex items-center space-x-1 transition"
                        >
                          <span>{s.title}</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center space-x-2 text-slate-400 text-xs py-2 pl-10">
            <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
            <span>Retrieving knowledge context & synthesizing grounded response...</span>
          </div>
        )}
      </div>

      {/* Prompt Suggestion Chips */}
      <div className="flex flex-wrap gap-2 shrink-0">
        {SAMPLE_PROMPTS.map((prompt, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(prompt)}
            className="text-[11px] px-3 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition"
          >
            💡 {prompt}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-2xl p-2 shrink-0"
      >
        <input
          type="text"
          placeholder="Ask any question regarding tech roadmaps, microservices, RAG, or career development..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="flex-1 bg-transparent px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !inputText.trim()}
          className="p-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
