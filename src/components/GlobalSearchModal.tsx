import React, { useState, useEffect, useMemo } from 'react';
import { Search, Code2, FileText, Layers, Database, Cpu, X, ChevronRight } from 'lucide-react';
import { getAll1000Problems } from '../data/questions';
import { SYSTEM_DESIGN_SCENARIOS } from '../data/systemDesignData';
import { SQL_PROBLEMS } from '../data/sqlData';
import { MASTERCLASS_TOPICS } from '../data/masterclassData';
import { Problem } from '../types';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProblem: (problem: Problem) => void;
  onNavigateTab: (tab: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProblem,
  onNavigateTab,
}) => {
  const [query, setQuery] = useState('');
  const allProblems = useMemo(() => getAll1000Problems(), []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        // toggle modal
      }
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  const matchedProblems = allProblems.filter((p) =>
    p.title.toLowerCase().includes(q) || String(p.id).includes(q) || p.slug.includes(q) || p.topics.some((t) => t.toLowerCase().includes(q))
  ).slice(0, 5);

  const matchedSystemDesign = SYSTEM_DESIGN_SCENARIOS.filter((s) =>
    s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
  ).slice(0, 2);

  const matchedSQL = SQL_PROBLEMS.filter((sq) =>
    sq.title.toLowerCase().includes(q) || sq.category.toLowerCase().includes(q)
  ).slice(0, 2);

  const matchedMasterclass = MASTERCLASS_TOPICS.filter((m) =>
    m.title.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
  ).slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-start justify-center pt-20 p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-xl bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="p-4 bg-white border-b border-gray-200 flex items-center gap-3">
          <Search className="w-4 h-4 text-indigo-600 shrink-0" />
          <input
            type="text"
            autoFocus
            placeholder="Search problems, topics, system design, resume, SQL..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent text-sm text-gray-900 placeholder-gray-400 focus:outline-none"
          />
          <button
            onClick={onClose}
            className="px-2 py-0.5 rounded bg-gray-100 border border-gray-200 text-[10px] font-semibold text-gray-500 hover:text-gray-900"
          >
            ESC
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[400px] overflow-y-auto p-3.5 space-y-3.5 text-xs">
          {/* DSA Problems */}
          {matchedProblems.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase">DSA Problems</span>
              {matchedProblems.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectProblem(p);
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/60 text-gray-800 hover:text-indigo-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Code2 className="w-3.5 h-3.5 text-indigo-600" />
                    <span>{p.id}. {p.title}</span>
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">{p.difficulty}</span>
                </button>
              ))}
            </div>
          )}

          {/* Quick Resume Link */}
          <div className="space-y-1">
            <span className="text-[10px] font-semibold text-gray-400 uppercase">Resume & Projects</span>
            <button
              onClick={() => {
                onNavigateTab('resume');
                onClose();
              }}
              className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/60 text-gray-800 hover:text-indigo-700 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-emerald-600" />
                <span>ATS Resume Architect & Role-Specific Projects Generator</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
            </button>
          </div>

          {/* System Design */}
          {matchedSystemDesign.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase">System Design</span>
              {matchedSystemDesign.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    onNavigateTab('system-design');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/60 text-gray-800 hover:text-indigo-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-purple-600" />
                    <span>{s.title}</span>
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">{s.difficulty}</span>
                </button>
              ))}
            </div>
          )}

          {/* SQL */}
          {matchedSQL.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase">SQL Querying</span>
              {matchedSQL.map((sq) => (
                <button
                  key={sq.id}
                  onClick={() => {
                    onNavigateTab('sql');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/60 text-gray-800 hover:text-indigo-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Database className="w-3.5 h-3.5 text-orange-600" />
                    <span>{sq.id}. {sq.title}</span>
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">{sq.difficulty}</span>
                </button>
              ))}
            </div>
          )}

          {/* Masterclass */}
          {matchedMasterclass.length > 0 && (
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-gray-400 uppercase">JS & React Core</span>
              {matchedMasterclass.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    onNavigateTab('masterclass');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-indigo-50/60 text-gray-800 hover:text-indigo-700 transition-colors text-left"
                >
                  <div className="flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-sky-600" />
                    <span>{m.title}</span>
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">{m.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
