import React, { useState, useMemo } from 'react';
import { 
  Database, 
  Play, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  Table, 
  Code2, 
  RefreshCw, 
  HelpCircle, 
  Lightbulb, 
  AlignLeft, 
  Filter, 
  Search, 
  XCircle,
  Copy,
  Check
} from 'lucide-react';
import { SQL_PROBLEMS } from '../data/sqlData';
import { SQLProblem } from '../types';
import { executeSqlQuery, formatSQL, SqlExecutionResult } from '../utils/sqlRunner';
import { formatCode } from '../utils/codeFormatter';

export const SQLLabView: React.FC = () => {
  const [selectedProblem, setSelectedProblem] = useState<SQLProblem>(SQL_PROBLEMS[0]);
  const [query, setQuery] = useState<string>(selectedProblem.initialQuery);
  const [executionResult, setExecutionResult] = useState<SqlExecutionResult | null>(null);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(SQL_PROBLEMS.map((p) => p.category)))];
  }, []);

  const filteredProblems = useMemo(() => {
    return SQL_PROBLEMS.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      if (searchFilter.trim()) {
        const q = searchFilter.toLowerCase();
        return p.title.toLowerCase().includes(q) || String(p.id).includes(q) || p.description.toLowerCase().includes(q);
      }
      return true;
    });
  }, [categoryFilter, searchFilter]);

  const handleSelectProblem = (problem: SQLProblem) => {
    setSelectedProblem(problem);
    setQuery(problem.initialQuery);
    setExecutionResult(null);
    setShowHint(false);
  };

  const handleRunQuery = () => {
    setIsExecuting(true);
    // Real SQL parsing, syntax validation, and table execution
    setTimeout(() => {
      const res = executeSqlQuery(query, selectedProblem);
      setExecutionResult(res);
      setIsExecuting(false);
    }, 150);
  };

  const handleFormatCode = () => {
    const formatted = formatCode(query, 'sql');
    setQuery(formatted);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const text = e.clipboardData.getData('text');
    if (text) {
      e.preventDefault();
      const formatted = formatCode(text, 'sql');
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextQuery = query.substring(0, start) + formatted + query.substring(end);
      setQuery(nextQuery);
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(query);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-5">
      {/* Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">
                  SQL Interview & Query Tuning Workbench
                </h1>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  PostgreSQL / MySQL In-Memory Engine
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Real-time SQL query evaluator with strict syntax validation, test case assertions, and diagnostic hints.
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls & Question Selector */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs text-gray-700 font-medium focus:outline-none focus:border-indigo-500"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'Category: All SQL' : c}
              </option>
            ))}
          </select>

          {/* Problem Selector Dropdown */}
          <select
            value={selectedProblem.id}
            onChange={(e) => {
              const found = SQL_PROBLEMS.find((p) => p.id === Number(e.target.value));
              if (found) handleSelectProblem(found);
            }}
            className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-xs text-gray-800 font-medium focus:outline-none focus:border-indigo-500 shadow-2xs max-w-[280px] truncate"
          >
            {filteredProblems.map((p) => (
              <option key={p.id} value={p.id}>
                {p.id}. {p.title} ({p.difficulty})
              </option>
            ))}
          </select>

          {/* Execute Query Button */}
          <button
            onClick={handleRunQuery}
            disabled={isExecuting}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-medium text-xs shadow-xs transition-all cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>{isExecuting ? 'Running...' : 'Execute Query'}</span>
          </button>
        </div>
      </div>

      {/* Main Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 5 cols: Problem Description, Schemas & Hints */}
        <div className="lg:col-span-5 space-y-4">
          {/* Problem Statement */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-gray-900">
                  {selectedProblem.id}. {selectedProblem.title}
                </h2>
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  {selectedProblem.category}
                </span>
              </div>
              <span
                className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                  selectedProblem.difficulty === 'Easy'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : selectedProblem.difficulty === 'Medium'
                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}
              >
                {selectedProblem.difficulty}
              </span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed whitespace-pre-line">
              {selectedProblem.description}
            </p>
          </div>

          {/* Database Schemas & Sample Rows */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
              <Table className="w-3.5 h-3.5 text-indigo-600" /> Database Schema Tables
            </h3>

            <div className="space-y-3">
              {selectedProblem.schemaDetails.map((tbl, tIdx) => (
                <div key={tIdx} className="rounded-lg bg-gray-50 border border-gray-200 p-3.5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-indigo-700 font-mono">Table: {tbl.tableName}</div>
                    <span className="text-[10px] text-gray-500 font-mono">{tbl.sampleData?.length || 0} sample rows</span>
                  </div>
                  <div className="overflow-x-auto rounded border border-gray-200 bg-white">
                    <table className="w-full text-left text-[11px] font-mono">
                      <thead>
                        <tr className="bg-gray-50 text-gray-600 border-b border-gray-200">
                          {tbl.columns.map((c, i) => (
                            <th key={i} className="py-1.5 px-2.5 font-semibold">
                              {c.name} {c.isKey && <span className="text-indigo-600 font-bold">(PK)</span>}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 text-gray-700">
                        {tbl.sampleData.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-gray-50/70">
                            {tbl.columns.map((c, i) => (
                              <td key={i} className="py-1.5 px-2.5">
                                {(row as any)[c.name] === null || (row as any)[c.name] === undefined ? (
                                  <span className="text-gray-400 italic font-sans">null</span>
                                ) : (
                                  String((row as any)[c.name])
                                )}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expected Output Target */}
          <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2">
            <h3 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Target Expected Output
            </h3>
            <div className="overflow-x-auto rounded border border-gray-200 bg-white">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="bg-gray-50 text-gray-600 border-b border-gray-200">
                    {Object.keys(selectedProblem.expectedResult[0] || {}).map((col, idx) => (
                      <th key={idx} className="py-1.5 px-2.5 font-semibold">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700">
                  {selectedProblem.expectedResult.map((row, idx) => (
                    <tr key={idx}>
                      {Object.values(row).map((val: any, cIdx) => (
                        <td key={cIdx} className="py-1.5 px-2.5">
                          {val === null || val === undefined ? (
                            <span className="text-gray-400 italic font-sans">null</span>
                          ) : (
                            String(val)
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right 7 cols: SQL Editor, Results, Diagnostics & Hints */}
        <div className="lg:col-span-7 space-y-4">
          {/* Query Editor */}
          <div className="rounded-xl bg-white border border-gray-200 shadow-xs overflow-hidden">
            <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <Code2 className="w-4 h-4 text-indigo-600" />
                <span className="font-mono font-semibold text-gray-800">SQL Query Editor</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleFormatCode}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium transition-colors cursor-pointer"
                  title="Auto Format SQL Query"
                >
                  <AlignLeft className="w-3 h-3 text-indigo-600" />
                  <span>Format</span>
                </button>
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium transition-colors cursor-pointer"
                  title="Copy Query"
                >
                  {copied ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-gray-500" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  onClick={() => {
                    setQuery(selectedProblem.initialQuery);
                    setExecutionResult(null);
                  }}
                  className="flex items-center gap-1 px-2 py-1 rounded bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3 h-3 text-gray-500" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
            <div className="relative">
              <textarea
                rows={9}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onPaste={handlePaste}
                placeholder="Write your SQL query here (e.g. SELECT ... FROM ...)"
                className="w-full p-4 bg-white text-gray-900 font-mono text-xs focus:outline-none leading-relaxed border-none resize-y"
              />
            </div>
            <div className="px-4 py-1.5 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
              <span>Auto-formatting supported on paste & format button</span>
              <span className="font-mono">{query.split('\n').length} lines • {query.length} chars</span>
            </div>
          </div>

          {/* Execution Result & Error Diagnostics */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                <span>Result & Test Case Verification</span>
              </h3>
              {executionResult && (
                <div>
                  {executionResult.success ? (
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Query Output Matches Expected
                    </span>
                  ) : executionResult.status === 'Syntax Error' ? (
                    <span className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" /> Syntax Error
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Wrong Answer / Output Mismatch
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Error / Diagnostic Box when query is incomplete or incorrect */}
            {executionResult && !executionResult.success && (
              <div className="p-4 rounded-xl bg-rose-50/80 border border-rose-200 text-xs space-y-2.5 animate-in fade-in">
                <div className="flex items-center gap-2 text-rose-800 font-bold">
                  <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{executionResult.status}: Query did not pass validation</span>
                </div>
                <div className="font-mono text-[11px] text-rose-700 bg-white/80 p-2.5 rounded-lg border border-rose-200">
                  {executionResult.errorMessage}
                </div>
                {executionResult.progressiveHint && (
                  <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                      <span>Diagnostic Hint</span>
                    </div>
                    <p className="text-amber-800 text-[11px] leading-relaxed">
                      {executionResult.progressiveHint}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Result Table display */}
            {executionResult && executionResult.actualResult && executionResult.actualResult.length > 0 ? (
              <div className="space-y-2">
                <div className="text-xs font-semibold text-gray-700 flex items-center justify-between">
                  <span>Actual Output Table ({executionResult.actualResult.length} rows)</span>
                  <span className="text-[11px] text-gray-500 font-mono">Execution: {executionResult.executionTimeMs}ms</span>
                </div>
                <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="bg-gray-50 text-gray-600 border-b border-gray-200">
                        {Object.keys(executionResult.actualResult[0] || {}).map((col, idx) => (
                          <th key={idx} className="p-2.5 font-semibold">{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-800">
                      {executionResult.actualResult.map((row, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          {Object.values(row).map((val: any, cIdx) => (
                            <td key={cIdx} className="p-2.5">
                              {val === null || val === undefined ? (
                                <span className="text-gray-400 italic">null</span>
                              ) : (
                                String(val)
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : executionResult && executionResult.success ? (
              <div className="text-center py-6 text-gray-400 text-xs">
                Query executed successfully (0 rows returned).
              </div>
            ) : !executionResult ? (
              <div className="text-center py-8 text-gray-400 text-xs flex flex-col items-center justify-center gap-2">
                <Play className="w-6 h-6 text-gray-300" />
                <span>Write your SQL query and click "Execute Query" to run against real tables.</span>
              </div>
            ) : null}

            {/* Interactive Progressive Hint Section */}
            <div className="pt-2 border-t border-gray-100">
              {!showHint ? (
                <button
                  onClick={() => setShowHint(true)}
                  className="flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>Need help? Show Interview Explanation & Hint</span>
                </button>
              ) : (
                <div className="p-3.5 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs text-gray-700 space-y-1.5 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <strong className="text-indigo-900 font-bold flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      Interview Solution Explanation
                    </strong>
                    <button
                      onClick={() => setShowHint(false)}
                      className="text-gray-400 hover:text-gray-600 text-xs font-medium cursor-pointer"
                    >
                      Hide
                    </button>
                  </div>
                  <p className="leading-relaxed text-gray-700">{selectedProblem.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
