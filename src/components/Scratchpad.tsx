import React, { useState, useEffect, useCallback } from 'react';
import {
  StickyNote,
  Copy,
  Check,
  Trash2,
  Download,
  FileText,
  Clock,
  Sparkles,
  CheckSquare,
  Hash,
  Maximize2,
  Minimize2,
  Table,
  RotateCcw,
} from 'lucide-react';
import { Problem } from '../types';

interface ScratchpadProps {
  problem: Problem;
  className?: string;
  isCompact?: boolean;
}

const TEMPLATES = [
  {
    id: 'edge-cases',
    title: 'Edge Cases Checklist',
    icon: CheckSquare,
    text: `### 🎯 Edge Cases Checklist
- [ ] Empty / Null / Undefined input
- [ ] Single element / 1-node boundary
- [ ] Duplicate values / Negative numbers
- [ ] Max constraint boundary & integer overflow
- [ ] Even vs. Odd length inputs
`,
  },
  {
    id: 'approach',
    title: 'Complexity & Invariants',
    icon: Hash,
    text: `### ⚡ Approach & Complexity
- **Brute Force**: O(N^2) time, O(1) space — nested iteration
- **Optimal Plan**: O(N) time, O(N) space — HashMap / Two Pointers / Sliding Window
- **Loop Invariants**:
  - \`left\` pointer always denotes valid window start
  - \`seen\` set tracks characters in current substring
`,
  },
  {
    id: 'trace',
    title: 'Dry Run Trace Table',
    icon: Table,
    text: `### 🔍 Dry Run Trace
| Step | Pointer / i | Pointer / j | State / Window | Condition Met? | Return Val |
|------|-------------|-------------|----------------|----------------|------------|
| 1    | 0           | 0           | [2]            | No             | -          |
| 2    | 0           | 1           | [2, 7]         | Yes (sum=9)    | [0, 1]     |
`,
  },
];

export const Scratchpad: React.FC<ScratchpadProps> = ({
  problem,
  className = '',
  isCompact = false,
}) => {
  const storageKey = `interview_scratchpad_problem_${problem.id}`;
  const [activeScope, setActiveScope] = useState<'problem' | 'global'>('problem');
  const activeStorageKey = activeScope === 'problem' ? storageKey : 'interview_scratchpad_global_notes';

  const [notes, setNotes] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [showConfirmClear, setShowConfirmClear] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Load notes on problem or scope change
  useEffect(() => {
    try {
      const saved = localStorage.getItem(activeStorageKey);
      if (saved !== null) {
        setNotes(saved);
      } else if (activeScope === 'problem') {
        // Initial default helpful template for the problem
        const defaultProblemNote = `## Notes for ${problem.id}. ${problem.title}
- **Category**: ${problem.category} | **Difficulty**: ${problem.difficulty}
- **Key Observation**: 

### Algorithm Outline:
1. 
2. 
3. 

### Dry Run Test:
- Input: 
- Output: 
`;
        setNotes(defaultProblemNote);
        localStorage.setItem(activeStorageKey, defaultProblemNote);
      } else {
        setNotes('## General Interview Session Notes\n- Keep algorithmic invariants in mind\n- Always state time & space complexity before writing code\n- Test with empty and single-element inputs');
      }
      setLastSaved(new Date());
    } catch (e) {
      console.warn('LocalStorage not available for scratchpad', e);
    }
  }, [problem.id, activeScope, activeStorageKey, problem.title, problem.category, problem.difficulty]);

  // Persist notes with debounce
  const handleNotesChange = (text: string) => {
    setNotes(text);
    try {
      localStorage.setItem(activeStorageKey, text);
      setLastSaved(new Date());
    } catch (e) {
      console.warn('Failed to save to localStorage', e);
    }
  };

  const handleInsertTemplate = (templateText: string) => {
    const updated = notes ? `${notes}\n\n${templateText}` : templateText;
    handleNotesChange(updated);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(notes);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    handleNotesChange('');
    setShowConfirmClear(false);
  };

  const handleDownload = () => {
    const filename = activeScope === 'problem' 
      ? `problem_${problem.id}_${problem.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_notes.md`
      : `interview_session_notes.md`;
    const blob = new Blob([notes], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Stats
  const wordCount = notes.trim() ? notes.trim().split(/\s+/).length : 0;
  const lineCount = notes ? notes.split('\n').length : 0;
  const charCount = notes.length;

  return (
    <div
      id={`scratchpad-container-${problem.id}`}
      className={`flex flex-col h-full bg-white rounded-xl border border-gray-200 overflow-hidden shadow-2xs ${className}`}
    >
      {/* Top Toolbar */}
      <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center">
            <StickyNote className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-gray-900">Candidate Scratchpad</span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-100/70 text-amber-800 font-semibold border border-amber-200/80">
                localStorage
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-gray-500 font-mono">
              <Clock className="w-2.5 h-2.5 text-gray-400" />
              <span>
                {lastSaved ? `Auto-saved ${lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}` : 'Auto-saving'}
              </span>
            </div>
          </div>
        </div>

        {/* Scope selector & actions */}
        <div className="flex items-center gap-1.5">
          {/* Scope switch: This Problem vs Session Global */}
          <div className="bg-gray-200/80 p-0.5 rounded-lg flex items-center text-[11px] font-medium">
            <button
              onClick={() => setActiveScope('problem')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeScope === 'problem' ? 'bg-white text-indigo-700 shadow-2xs font-semibold' : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Notes specific to this problem"
            >
              Problem #{problem.id}
            </button>
            <button
              onClick={() => setActiveScope('global')}
              className={`px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                activeScope === 'global' ? 'bg-white text-indigo-700 shadow-2xs font-semibold' : 'text-gray-600 hover:text-gray-900'
              }`}
              title="Global session notes across all problems"
            >
              Global Notes
            </button>
          </div>

          <div className="h-4 w-px bg-gray-200 mx-0.5" />

          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200 bg-white transition-colors cursor-pointer"
            title="Copy notes to clipboard"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {/* Download Button */}
          <button
            onClick={handleDownload}
            className="p-1.5 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-100 border border-gray-200 bg-white transition-colors cursor-pointer"
            title="Download notes (.md)"
          >
            <Download className="w-3.5 h-3.5" />
          </button>

          {/* Clear Button */}
          <button
            onClick={() => setShowConfirmClear(true)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
            title="Clear all notes"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Template Quick Actions */}
      <div className="px-3.5 py-1.5 bg-gray-50/50 border-b border-gray-200 flex items-center justify-between gap-2 overflow-x-auto text-[11px]">
        <div className="flex items-center gap-1.5 shrink-0 text-gray-500 font-medium">
          <Sparkles className="w-3 h-3 text-indigo-500" />
          <span>Insert Blueprint:</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {TEMPLATES.map((tmpl) => {
            const Icon = tmpl.icon;
            return (
              <button
                key={tmpl.id}
                onClick={() => handleInsertTemplate(tmpl.text)}
                className="px-2 py-0.5 rounded-md bg-white border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/50 text-gray-700 hover:text-indigo-700 flex items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer"
              >
                <Icon className="w-3 h-3 text-gray-400 group-hover:text-indigo-600" />
                <span>{tmpl.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Confirmation Modal / Banner for Clear */}
      {showConfirmClear && (
        <div className="px-4 py-2.5 bg-rose-50 border-b border-rose-200 flex items-center justify-between text-xs text-rose-800 animate-in fade-in duration-150">
          <span className="font-medium">Clear all scratchpad text for this tab?</span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              className="px-2.5 py-1 rounded bg-rose-600 text-white font-semibold text-[11px] hover:bg-rose-700 transition-colors cursor-pointer"
            >
              Yes, Clear
            </button>
            <button
              onClick={() => setShowConfirmClear(false)}
              className="px-2.5 py-1 rounded bg-white text-gray-700 font-medium text-[11px] border border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Text Area / Editor */}
      <div className="flex-1 relative flex flex-col p-3 bg-white">
        <textarea
          id={`scratchpad-textarea-${problem.id}`}
          value={notes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder={`Jot down variable states, dry runs, edge case checks, or algorithmic steps...\nPersisted in your browser's localStorage for #${problem.id} ${problem.title}.`}
          className="w-full h-full p-3 font-mono text-xs text-gray-800 bg-gray-50/60 border border-gray-200 rounded-lg resize-none focus:outline-none focus:border-indigo-400 focus:bg-white leading-relaxed select-text placeholder:text-gray-400"
          spellCheck={false}
        />
      </div>

      {/* Bottom Status Bar */}
      <div className="px-3.5 py-1.5 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-[10px] font-mono text-gray-500 shrink-0">
        <div className="flex items-center gap-3">
          <span>{lineCount} lines</span>
          <span>•</span>
          <span>{wordCount} words</span>
          <span>•</span>
          <span>{charCount} chars</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
          <span>Local Sync Active</span>
        </div>
      </div>
    </div>
  );
};
