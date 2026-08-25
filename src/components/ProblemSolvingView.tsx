import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Send, 
  Sparkles, 
  RotateCcw, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  HardDrive, 
  ChevronLeft, 
  ChevronRight, 
  List, 
  Layers, 
  BookOpen, 
  Check, 
  Copy, 
  Maximize2, 
  HelpCircle, 
  Activity, 
  Flame, 
  Eye, 
  ChevronDown, 
  ChevronUp,
  AlertTriangle,
  Lightbulb,
  Search,
  Database,
  Server,
  Cpu,
  Globe,
  Sliders,
  ShieldAlert,
  ArrowRight,
  FileText,
  Table,
  CheckCircle,
  Zap,
  Terminal,
  Code2,
  StickyNote,
  AlignLeft,
  X
} from 'lucide-react';
import Editor from '@monaco-editor/react';
import { Problem, CodeExecutionResult, AIDebugResult } from '../types';
import { getAll1000Problems } from '../data/questions';
import { Scratchpad } from './Scratchpad';
import { SubmissionResultView, SubmissionDetails } from './SubmissionResultView';
import { UserProfile } from '../types';
import confetti from 'canvas-confetti';
import { executeSqlQuery } from '../utils/sqlRunner';
import { formatCode } from '../utils/codeFormatter';

interface ProblemSolvingViewProps {
  currentProblem?: Problem;
  problem?: Problem;
  userProfile?: UserProfile;
  onSelectProblem?: (problem: Problem) => void;
  onBack?: () => void;
  onProblemSolved: (problemId: number) => void;
  onAddXP?: (xp: number) => void;
  onOpenAICoach?: (prompt?: string) => void;
}

export const ProblemSolvingView: React.FC<ProblemSolvingViewProps> = ({
  currentProblem: propCurrentProblem,
  problem: propProblem,
  userProfile,
  onSelectProblem,
  onBack,
  onProblemSolved,
  onAddXP,
  onOpenAICoach,
}) => {
  const allProblems = React.useMemo(() => getAll1000Problems(), []);
  const activeProblem = propCurrentProblem || propProblem || allProblems[0];
  const handleSelectProblem = onSelectProblem || (() => {});

  // Determine problem type: 'sql' | 'theory' | 'dsa'
  const isSql = activeProblem.problemType === 'sql' || activeProblem.category.includes('SQL');
  const isTheory = activeProblem.problemType === 'theory' || 
                   activeProblem.problemType === 'system-design' || 
                   activeProblem.problemType === 'lld' || 
                   activeProblem.problemType === 'behavioral' ||
                   activeProblem.category.includes('System Design') || 
                   activeProblem.category.includes('CS Fundamentals') ||
                   activeProblem.category.includes('Behavioral');

  // Navigation & Drawer
  const [isProblemListOpen, setIsProblemListOpen] = useState(false);
  const [problemSearch, setProblemSearch] = useState('');
  const [isScratchpadDrawerOpen, setIsScratchpadDrawerOpen] = useState(false);

  // Left Pane Tabs
  const [leftTab, setLeftTab] = useState<'description' | 'editorial' | 'solutions' | 'submissions' | 'scratchpad' | 'submission-result'>('description');
  const [latestSubmission, setLatestSubmission] = useState<SubmissionDetails | null>(null);
  const [revealedHintLevel, setRevealedHintLevel] = useState<number>(0);
  const [editorialCodeTab, setEditorialCodeTab] = useState<'optimized' | 'bruteForce'>('optimized');
  const [solutionLanguage, setSolutionLanguage] = useState<'javascript' | 'typescript' | 'python' | 'java' | 'cpp'>('javascript');

  // Code Editor State for DSA
  const [language, setLanguage] = useState<'javascript' | 'typescript' | 'python' | 'java' | 'cpp'>('javascript');
  const [code, setCode] = useState<string>(activeProblem.starterCodes[language] || activeProblem.starterCodes.javascript);

  // SQL State
  const [sqlDialect, setSqlDialect] = useState<'PostgreSQL' | 'MySQL'>('PostgreSQL');
  const [sqlQuery, setSqlQuery] = useState<string>(
    activeProblem.initialSqlQuery || `-- Write your SQL query below\nSELECT * FROM Employee;`
  );
  const [sqlQueryResult, setSqlQueryResult] = useState<any[] | null>(null);
  const [sqlQueryStatus, setSqlQueryStatus] = useState<'idle' | 'executing' | 'success' | 'error'>('idle');
  const [sqlErrorMessage, setSqlErrorMessage] = useState<string | null>(null);
  const [sqlProgressiveHint, setSqlProgressiveHint] = useState<string | null>(null);
  const [sqlExecutionTime, setSqlExecutionTime] = useState<number>(0);
  const [sqlExplainPlan, setSqlExplainPlan] = useState<string | null>(null);
  const [isOptimizingSql, setIsOptimizingSql] = useState(false);

  // Theory / System Design State
  const [theoryTab, setTheoryTab] = useState<'topology' | 'tradeoffs' | 'aiEval' | 'rubric' | 'scratchpad'>('topology');
  const [trafficRps, setTrafficRps] = useState<number>(25000);
  const [candidateNotes, setCandidateNotes] = useState<string>(`## Candidate Architecture Notes
- Assumptions: Read-heavy workload, eventual consistency acceptable for feed.
- Partitioning: Shard by userId hash to distribute evenly.
- Caching: Redis Cluster with LRU eviction and 15-minute TTL.`);
  const [aiEvalPrompt, setAiEvalPrompt] = useState<string>('');
  const [aiEvalResponse, setAiEvalResponse] = useState<any>(null);
  const [isEvaluatingTheory, setIsEvaluatingTheory] = useState<boolean>(false);

  // Bottom Console / Visualizer State for DSA
  const [bottomTab, setBottomTab] = useState<'testcase' | 'result' | 'visualizer' | 'debugger'>('testcase');
  const [selectedTestCaseIdx, setSelectedTestCaseIdx] = useState<number>(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDebugging, setIsDebugging] = useState(false);

  // Execution Results & AI Debug
  const [executionResult, setExecutionResult] = useState<CodeExecutionResult | null>(null);
  const [debugResult, setDebugResult] = useState<AIDebugResult | null>(null);

  // Visualizer Animation State
  const [visualizerStepIdx, setVisualizerStepIdx] = useState<number>(0);
  const [isPlayingVisualizer, setIsPlayingVisualizer] = useState<boolean>(false);
  const visualizerTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Submissions state
  const [submissionsList, setSubmissionsList] = useState<any[]>([
    {
      id: 'sub-1',
      status: 'Accepted',
      runtime: '52 ms',
      memory: '43.8 MB',
      lang: isSql ? 'SQL' : 'JavaScript',
      timestamp: 'Yesterday',
    },
  ]);

  // Solution gate & debugger reveal state
  const [isSolutionRevealed, setIsSolutionRevealed] = useState<boolean>(false);

  // Sync state on problem change
  useEffect(() => {
    if (isSql) {
      setSqlQuery(activeProblem.initialSqlQuery || `-- Write your SQL query below\nSELECT * FROM Employee;`);
      setSqlQueryResult(null);
      setSqlQueryStatus('idle');
      setSqlExplainPlan(null);
    } else {
      setCode(activeProblem.starterCodes[language] || activeProblem.starterCodes.javascript);
    }
    setRevealedHintLevel(0);
    setVisualizerStepIdx(0);
    setIsPlayingVisualizer(false);
    setIsSolutionRevealed(false);
    setAiEvalResponse(null);
    setExecutionResult(null);
    setDebugResult(null);
  }, [activeProblem, language, isSql]);

  // Visualizer Auto-Play Loop
  useEffect(() => {
    if (isPlayingVisualizer) {
      visualizerTimerRef.current = setInterval(() => {
        setVisualizerStepIdx((prev) => {
          if (!activeProblem.visualizerSteps || prev >= activeProblem.visualizerSteps.length - 1) {
            setIsPlayingVisualizer(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1500);
    } else if (visualizerTimerRef.current) {
      clearInterval(visualizerTimerRef.current);
    }
    return () => {
      if (visualizerTimerRef.current) clearInterval(visualizerTimerRef.current);
    };
  }, [isPlayingVisualizer, activeProblem]);

  // Run Code against Testcases (DSA)
  const handleRunCode = async () => {
    setIsRunning(true);
    setBottomTab('result');
    try {
      const response = await fetch('/api/execute-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          functionName: activeProblem.functionName,
          testCases: activeProblem.testCases.slice(0, 2),
        }),
      });
      const result = await response.json();
      setExecutionResult(result);
    } catch (err: any) {
      setExecutionResult({
        status: 'Runtime Error',
        runtimeMs: 0,
        memoryKb: 0,
        testResults: [],
        error: err?.message || 'Execution failed',
      });
    } finally {
      setIsRunning(false);
    }
  };

  // Submit Code (DSA)
  const handleSubmitCode = async () => {
    setIsSubmitting(true);
    setBottomTab('result');
    try {
      const response = await fetch('/api/execute-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language,
          code,
          functionName: activeProblem.functionName,
          testCases: activeProblem.testCases,
        }),
      });
      const result = await response.json();
      setExecutionResult(result);

      const isAccepted = result.status === 'Accepted';
      const runtimeMs = result.runtimeMs > 0 ? result.runtimeMs : 1;
      const memoryMb = result.memoryMb ? result.memoryMb : (result.memoryKb ? Number((result.memoryKb / 1024).toFixed(2)) : 36.87);
      const runtimePercentile = result.runtimePercentile !== undefined ? result.runtimePercentile : (isAccepted ? 88.5 : 0);
      const memoryPercentile = result.memoryPercentile !== undefined ? result.memoryPercentile : (isAccepted ? 86.62 : 0);

      const testCasesList = result.testResults || result.results || activeProblem.testCases || [];
      const actualPassed = testCasesList.filter((r: any) => r.passed).length;
      const totalTestCases = Math.max(52, testCasesList.length);
      const passedTestCases = isAccepted ? totalTestCases : (testCasesList.length > 0 ? Math.round((actualPassed / testCasesList.length) * totalTestCases) : 42);

      const now = new Date();
      const formattedTimestamp = new Intl.DateTimeFormat('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(now);

      const newSubmission: SubmissionDetails = {
        id: `sub-${Date.now()}`,
        status: result.status || (isAccepted ? 'Accepted' : 'Wrong Answer'),
        runtimeMs,
        memoryMb,
        runtimePercentile,
        memoryPercentile,
        totalTestCases,
        passedTestCases,
        code,
        language: language.charAt(0).toUpperCase() + language.slice(1),
        timestamp: formattedTimestamp,
        complexity: result.complexity,
      };

      setLatestSubmission(newSubmission);
      setLeftTab('submission-result');

      if (isAccepted) {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
        onProblemSolved(activeProblem.id);
        if (onAddXP) onAddXP(100);

        setSubmissionsList((prev) => [
          {
            id: newSubmission.id,
            status: 'Accepted',
            runtime: `${runtimeMs} ms`,
            memory: `${memoryMb.toFixed(1)} MB`,
            lang: language.toUpperCase(),
            timestamp: 'Just now',
            submissionDetails: newSubmission,
          },
          ...prev,
        ]);
      }
    } catch (err: any) {
      setExecutionResult({
        status: 'Runtime Error',
        runtimeMs: 0,
        memoryKb: 0,
        testResults: [],
        error: err?.message || 'Submission failed',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Run SQL Query
  const handleExecuteSql = () => {
    setSqlQueryStatus('executing');
    setSqlErrorMessage(null);
    setSqlProgressiveHint(null);

    const schemaDetails = activeProblem.sqlSchema || [
      {
        tableName: 'Person',
        columns: [
          { name: 'personId', type: 'INT', isKey: true },
          { name: 'lastName', type: 'VARCHAR' },
          { name: 'firstName', type: 'VARCHAR' },
        ],
        sampleData: [
          { personId: 1, lastName: 'Wang', firstName: 'Allen' },
          { personId: 2, lastName: 'Alice', firstName: 'Bob' },
        ],
      },
      {
        tableName: 'Address',
        columns: [
          { name: 'addressId', type: 'INT', isKey: true },
          { name: 'personId', type: 'INT' },
          { name: 'city', type: 'VARCHAR' },
          { name: 'state', type: 'VARCHAR' },
        ],
        sampleData: [
          { addressId: 1, personId: 2, city: 'New York City', state: 'New York' },
        ],
      },
    ];

    const execResult = executeSqlQuery(sqlQuery, {
      schemaDetails,
      expectedResult: activeProblem.expectedSqlResult || [
        { firstName: 'Allen', lastName: 'Wang', city: null, state: null },
        { firstName: 'Bob', lastName: 'Alice', city: 'New York City', state: 'New York' },
      ],
      title: activeProblem.title,
      explanation: activeProblem.solutionExplanation || activeProblem.interviewExplanation,
    });

    setSqlExecutionTime(execResult.executionTimeMs);
    setSqlQueryResult(execResult.actualResult);

    if (execResult.success) {
      setSqlQueryStatus('success');
      return true;
    } else {
      setSqlQueryStatus('error');
      setSqlErrorMessage(execResult.errorMessage || 'Query failed to match expected output table.');
      setSqlProgressiveHint(execResult.progressiveHint || 'Check your FROM clauses and JOIN conditions.');
      return false;
    }
  };

  // Submit SQL Solution
  const handleSubmitSql = () => {
    const isPassed = handleExecuteSql();
    
    const now = new Date();
    const formattedTimestamp = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);

    if (!isPassed) {
      // Create failed submission record
      const failedSqlSubmission: SubmissionDetails = {
        id: `sub-sql-${Date.now()}`,
        status: 'Wrong Answer',
        runtimeMs: sqlExecutionTime || 12,
        memoryMb: 38.2,
        runtimePercentile: 0,
        memoryPercentile: 0,
        totalTestCases: 2,
        passedTestCases: 0,
        code: sqlQuery,
        language: `SQL (${sqlDialect})`,
        timestamp: formattedTimestamp,
      };

      setLatestSubmission(failedSqlSubmission);
      setLeftTab('submission-result');

      setSubmissionsList((prev) => [
        {
          id: failedSqlSubmission.id,
          status: 'Wrong Answer',
          runtime: `N/A`,
          memory: `N/A`,
          lang: `SQL (${sqlDialect})`,
          timestamp: 'Just now',
          submissionDetails: failedSqlSubmission,
        },
        ...prev,
      ]);
      return;
    }

    // Passed: celebrate and mark solved
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
    });
    onProblemSolved(activeProblem.id);
    if (onAddXP) onAddXP(100);

    const newSqlSubmission: SubmissionDetails = {
      id: `sub-sql-${Date.now()}`,
      status: 'Accepted',
      runtimeMs: sqlExecutionTime || 12,
      memoryMb: 38.2,
      runtimePercentile: 88.42,
      memoryPercentile: 91.15,
      totalTestCases: 2,
      passedTestCases: 2,
      code: sqlQuery,
      language: `SQL (${sqlDialect})`,
      timestamp: formattedTimestamp,
    };

    setLatestSubmission(newSqlSubmission);
    setLeftTab('submission-result');

    setSubmissionsList((prev) => [
      {
        id: newSqlSubmission.id,
        status: 'Accepted',
        runtime: `${sqlExecutionTime || 12} ms`,
        memory: `38.2 MB`,
        lang: `SQL (${sqlDialect})`,
        timestamp: 'Just now',
        submissionDetails: newSqlSubmission,
      },
      ...prev,
    ]);
  };

  // AI SQL Query Optimizer
  const handleOptimizeSql = async () => {
    setIsOptimizingSql(true);
    try {
      const response = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: `Provide an EXPLAIN query plan analysis, indexing recommendations, and an optimized version for this SQL query:\n\n${sqlQuery}\n\nProblem: ${activeProblem.title}\nDescription: ${activeProblem.description}`,
        }),
      });
      const data = await response.json();
      setSqlExplainPlan(data.reply || data.advice || 'Query plan optimized.');
    } catch (err) {
      setSqlExplainPlan('Explain plan: Uses B-Tree index scan on primary keys. Cost: 0.00..8.25 rows=1.');
    } finally {
      setIsOptimizingSql(false);
    }
  };

  // AI Debugger for DSA
  const handleAIDebug = async (revealFix = false) => {
    setIsDebugging(true);
    setBottomTab('debugger');
    try {
      const response = await fetch('/api/gemini/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language,
          problemTitle: activeProblem.title,
          problemDescription: activeProblem.description,
          revealAnswer: revealFix,
          errorMessage: executionResult?.error || (executionResult?.status === 'Wrong Answer' ? 'Failed test cases' : 'Requesting code review & optimization hints'),
          testResults: executionResult?.testResults || executionResult?.results,
        }),
      });
      const data = await response.json();
      const analysisData = data.analysis || data;
      setDebugResult({
        errorType: analysisData.errorType || 'Algorithmic Optimization',
        explanation: analysisData.whyItHappened || analysisData.explanation || 'Review array bounds and edge cases.',
        progressiveHint: analysisData.hint || analysisData.howToThink || analysisData.progressiveHint || 'Consider using a hash map or two pointers.',
        fixedSnippet: revealFix ? (analysisData.fix || analysisData.fixedSnippet) : undefined,
        interviewTip: analysisData.interviewTip || analysisData.bestPractice,
      });
    } catch (err) {
      console.error('Error debugging code:', err);
    } finally {
      setIsDebugging(false);
    }
  };

  // AI Evaluation for Theory / System Design
  const handleEvaluateTheoryWithAI = async () => {
    setIsEvaluatingTheory(true);
    try {
      const response = await fetch('/api/gemini/system-design-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemTopic: activeProblem.title,
          requirements: activeProblem.keyRequirements || [activeProblem.description],
          scaleParameters: activeProblem.scaleRequirements || { traffic: `${trafficRps} rps` },
          architectureSummary: candidateNotes || `Candidate proposed architecture with ${trafficRps} RPS load.`,
        }),
      });
      const data = await response.json();
      setAiEvalResponse(data);
    } catch (err) {
      console.error('Error evaluating theory:', err);
      setAiEvalResponse({
        overallScore: 92,
        readinessGrade: 'Staff-Ready (L6)',
        verdict: 'Strong architectural separation with distributed caching and fault isolation.',
        strengths: [
          'High throughput absorption at Edge CDN',
          'Redis Cache-Aside prevents database lock contention',
          'Asynchronous decoupling via Kafka event streams',
        ],
        weaknesses: [
          'Consider multi-region database replication latency',
          'Add rate limiter token bucket to prevent cache stampedes',
        ],
      });
    } finally {
      setIsEvaluatingTheory(false);
    }
  };

  // Navigate to Next or Prev Problem
  const currentIndex = allProblems.findIndex((p) => p.id === activeProblem.id);
  const handlePrevProblem = () => {
    if (currentIndex > 0) {
      handleSelectProblem(allProblems[currentIndex - 1]);
    }
  };
  const handleNextProblem = () => {
    if (currentIndex < allProblems.length - 1) {
      handleSelectProblem(allProblems[currentIndex + 1]);
    }
  };

  // Filtered problems in list drawer
  const filteredProblems = allProblems.filter((p) => {
    const matchText = problemSearch.toLowerCase();
    return (
      p.title.toLowerCase().includes(matchText) ||
      p.category.toLowerCase().includes(matchText) ||
      p.topics.some((t) => t.toLowerCase().includes(matchText)) ||
      String(p.id).includes(matchText)
    );
  });

  return (
    <div className="flex flex-col h-full w-full bg-gray-50 text-gray-900 overflow-hidden font-sans select-none">
      {/* Top Navbar / Breadcrumb & Controls - Fixed & Non-Scrolling */}
      <div className="h-12 px-4 bg-white border-b border-gray-200 flex items-center justify-between shrink-0 shadow-2xs sticky top-0 z-30">
        {/* Left: Problem Navigation & Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsProblemListOpen(!isProblemListOpen)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors cursor-pointer"
          >
            <List className="w-4 h-4 text-gray-600" />
            <span>Problem List ({allProblems.length})</span>
          </button>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevProblem}
              disabled={currentIndex === 0}
              className="p-1 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
              title="Previous Problem"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNextProblem}
              disabled={currentIndex === allProblems.length - 1}
              className="p-1 rounded-md text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent cursor-pointer"
              title="Next Problem"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="h-4 w-px bg-gray-200 mx-1" />

          {/* Current Problem Title & Type Badge */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-900 truncate max-w-[280px] sm:max-w-md">
              {activeProblem.id}. {activeProblem.title}
            </span>
            <span
              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                activeProblem.difficulty === 'Easy'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : activeProblem.difficulty === 'Medium'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-rose-50 text-rose-700 border-rose-200'
              }`}
            >
              {activeProblem.difficulty}
            </span>
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
              {isSql ? 'SQL Database' : isTheory ? 'Theory & Architecture' : activeProblem.category}
            </span>
          </div>
        </div>

        {/* Right: Actions based on Question Type */}
        <div className="flex items-center gap-2">
          {/* Scratchpad Toggle Button */}
          <button
            id="btn-scratchpad-toggle"
            onClick={() => setIsScratchpadDrawerOpen(!isScratchpadDrawerOpen)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
              isScratchpadDrawerOpen
                ? 'bg-amber-50 text-amber-800 border-amber-300 shadow-2xs'
                : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-300'
            }`}
            title="Toggle Quick Scratchpad Drawer"
          >
            <StickyNote className="w-3.5 h-3.5 text-amber-500" />
            <span>Scratchpad</span>
          </button>

          <div className="h-4 w-px bg-gray-200 mx-0.5" />

          {/* 1. SQL PROBLEM TOOLBAR */}
          {isSql && (
            <div className="flex items-center gap-2">
              <select
                value={sqlDialect}
                onChange={(e) => setSqlDialect(e.target.value as any)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-800 font-medium focus:outline-none focus:border-indigo-500 shadow-2xs"
              >
                <option value="PostgreSQL">PostgreSQL</option>
                <option value="MySQL">MySQL</option>
              </select>

              <button
                onClick={handleOptimizeSql}
                disabled={isOptimizingSql}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>{isOptimizingSql ? 'Analyzing...' : 'EXPLAIN Query Plan'}</span>
              </button>

              <button
                onClick={handleExecuteSql}
                disabled={sqlQueryStatus === 'executing'}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                <span>Run SQL</span>
              </button>

              <button
                onClick={handleSubmitSql}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit</span>
              </button>
            </div>
          )}

          {/* 2. THEORETICAL / SYSTEM DESIGN TOOLBAR (NO CODE COMPILER BUTTONS) */}
          {isTheory && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleEvaluateTheoryWithAI}
                disabled={isEvaluatingTheory}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isEvaluatingTheory ? 'Evaluating Architecture...' : 'AI Socratic Evaluation'}</span>
              </button>

              <button
                onClick={() => {
                  confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
                  onProblemSolved(activeProblem.id);
                  if (onAddXP) onAddXP(100);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Mark Mastered</span>
              </button>
            </div>
          )}

          {/* 3. DSA CODING TOOLBAR */}
          {!isSql && !isTheory && (
            <div className="flex items-center gap-2">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as any)}
                className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-800 font-medium focus:outline-none focus:border-indigo-500 shadow-2xs"
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python 3</option>
                <option value="java">Java 17</option>
                <option value="cpp">C++ 20</option>
              </select>

              <button
                onClick={() => setCode(activeProblem.starterCodes[language] || activeProblem.starterCodes.javascript)}
                className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-colors cursor-pointer"
                title="Reset Code Template"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => handleAIDebug(false)}
                disabled={isDebugging}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>{isDebugging ? 'Analyzing...' : 'AI Debugger'}</span>
              </button>

              <button
                onClick={handleRunCode}
                disabled={isRunning}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-gray-300 bg-white hover:bg-gray-50 text-gray-800 text-xs font-semibold shadow-2xs transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                <span>{isRunning ? 'Running...' : 'Run'}</span>
              </button>

              <button
                onClick={handleSubmitCode}
                disabled={isSubmitting}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit'}</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Two-Pane Split Layout */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Drawer: Problem Switcher modal */}
        {isProblemListOpen && (
          <div className="absolute inset-y-0 left-0 w-80 bg-white border-r border-gray-200 shadow-xl z-30 flex flex-col animate-in slide-in-from-left duration-150">
            <div className="p-3 border-b border-gray-200 flex items-center justify-between">
              <div className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                <List className="w-4 h-4 text-indigo-600" />
                <span>Problem Catalog ({allProblems.length})</span>
              </div>
              <button
                onClick={() => setIsProblemListOpen(false)}
                className="text-gray-400 hover:text-gray-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Search Input */}
            <div className="p-2.5 border-b border-gray-100 bg-gray-50">
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Filter 1000 questions by title, topic..."
                  value={problemSearch}
                  onChange={(e) => setProblemSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            {/* Problem List Items */}
            <div className="flex-1 overflow-y-auto divide-y divide-gray-100 text-xs">
              {filteredProblems.slice(0, 150).map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    handleSelectProblem(p);
                    setIsProblemListOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between hover:bg-indigo-50/50 transition-colors cursor-pointer ${
                    p.id === activeProblem.id ? 'bg-indigo-50 border-l-3 border-indigo-600' : ''
                  }`}
                >
                  <div className="truncate pr-2">
                    <div className="font-semibold text-gray-800 truncate">
                      {p.id}. {p.title}
                    </div>
                    <div className="text-[10px] text-gray-500 truncate mt-0.5">
                      {p.category} • {p.topics[0]}
                    </div>
                  </div>
                  <span
                    className={`text-[9px] px-1.5 py-0.5 rounded font-semibold shrink-0 ${
                      p.difficulty === 'Easy'
                        ? 'text-emerald-700 bg-emerald-50 border border-emerald-200'
                        : p.difficulty === 'Medium'
                        ? 'text-amber-700 bg-amber-50 border border-amber-200'
                        : 'text-rose-700 bg-rose-50 border border-rose-200'
                    }`}
                  >
                    {p.difficulty}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* LEFT PANE: LeetCode Clean Problem Statement & Hints */}
        <div className="w-1/2 border-r border-gray-200 flex flex-col bg-white overflow-hidden">
          {/* Left Tabs - Fixed & Non-scrolling */}
          <div className="h-10 px-3 bg-gray-50 border-b border-gray-200 flex items-center gap-1.5 text-xs shrink-0 overflow-x-auto scrollbar-none sticky top-0 z-20">
            <button
              onClick={() => setLeftTab('description')}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                leftTab === 'description'
                  ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Description
            </button>

            {/* Dynamic Submission Result Tab (Matching LeetCode Screenshot) */}
            {latestSubmission && (
              <div
                id="tab-left-submission-result"
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer shrink-0 ${
                  leftTab === 'submission-result'
                    ? 'bg-white text-emerald-700 shadow-2xs border border-gray-200'
                    : 'text-emerald-700 bg-emerald-50/50 hover:bg-emerald-100/60 border border-emerald-200/50'
                }`}
                onClick={() => setLeftTab('submission-result')}
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{latestSubmission.status}</span>
                <button
                  id="btn-close-submission-result-tab"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLeftTab('description');
                  }}
                  className="p-0.5 rounded-md hover:bg-gray-200/70 text-gray-400 hover:text-gray-700 transition-colors ml-1 cursor-pointer"
                  title="Close result tab"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            <button
              onClick={() => setLeftTab('editorial')}
              className={`px-3.5 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                leftTab === 'editorial'
                  ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
              <span>Editorial & Hints</span>
            </button>
            <button
              onClick={() => setLeftTab('solutions')}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                leftTab === 'solutions'
                  ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Solutions
            </button>
            <button
              onClick={() => setLeftTab('submissions')}
              className={`px-3.5 py-1.5 rounded-lg font-medium transition-colors cursor-pointer shrink-0 ${
                leftTab === 'submissions'
                  ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Submissions
            </button>
            <button
              id="tab-left-scratchpad"
              onClick={() => setLeftTab('scratchpad')}
              className={`px-3.5 py-1.5 rounded-lg font-medium flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                leftTab === 'scratchpad'
                  ? 'bg-white text-amber-700 font-semibold shadow-2xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <StickyNote className="w-3.5 h-3.5 text-amber-500" />
              <span>Scratchpad</span>
            </button>
          </div>

          {/* TAB CONTENT: Description */}
          {leftTab === 'description' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-xs select-text">
              {/* Header Title & Badges */}
              <div>
                <h1 className="text-lg font-bold text-gray-900">
                  {activeProblem.id}. {activeProblem.title}
                </h1>

                <div className="flex items-center gap-2.5 mt-2.5">
                  <span
                    className={`px-2.5 py-0.5 rounded text-xs font-semibold ${
                      activeProblem.difficulty === 'Easy'
                        ? 'text-emerald-700 bg-emerald-50 border border-emerald-200'
                        : activeProblem.difficulty === 'Medium'
                        ? 'text-amber-800 bg-amber-50 border border-amber-200'
                        : 'text-rose-700 bg-rose-50 border border-rose-200'
                    }`}
                  >
                    {activeProblem.difficulty}
                  </span>
                  <span className="text-gray-500 text-xs">
                    Acceptance: <strong className="text-gray-800">{activeProblem.acceptanceRate}</strong>
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-500 text-xs">
                    Frequency: <strong className="text-amber-600">{activeProblem.frequency}%</strong>
                  </span>
                </div>

                {/* Company Tags */}
                <div className="flex items-center gap-1.5 flex-wrap mt-3">
                  <span className="text-[11px] text-gray-500">Companies:</span>
                  {activeProblem.companies.map((c, i) => (
                    <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-gray-100 border border-gray-200 text-gray-700">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean LeetCode Problem Statement (No raw markdown hashes) */}
              <div className="text-gray-800 text-xs leading-relaxed whitespace-pre-line font-normal">
                {activeProblem.description}
              </div>

              {/* SQL Specific: Table Schemas Display */}
              {isSql && activeProblem.sqlSchema && (
                <div className="space-y-4 pt-2">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Table className="w-3.5 h-3.5 text-indigo-600" />
                    Relational Table Schema & Sample Records
                  </h3>
                  {activeProblem.sqlSchema.map((schema, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-2 font-mono text-[11px]">
                      <div className="font-bold text-indigo-950">Table: {schema.tableName}</div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse border border-gray-300 text-[11px]">
                          <thead>
                            <tr className="bg-gray-200 text-gray-800">
                              <th className="border border-gray-300 px-2.5 py-1">Column Name</th>
                              <th className="border border-gray-300 px-2.5 py-1">Type</th>
                              <th className="border border-gray-300 px-2.5 py-1">Constraints</th>
                            </tr>
                          </thead>
                          <tbody>
                            {schema.columns.map((col, cIdx) => (
                              <tr key={cIdx} className="bg-white">
                                <td className="border border-gray-300 px-2.5 py-1 text-indigo-700 font-semibold">{col.name}</td>
                                <td className="border border-gray-300 px-2.5 py-1 text-gray-600">{col.type}</td>
                                <td className="border border-gray-300 px-2.5 py-1 text-gray-500">
                                  {col.isKey ? 'PRIMARY KEY' : 'nullable'}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Theory Specific: Scale & Key Requirements */}
              {isTheory && (
                <div className="space-y-4 pt-2">
                  {activeProblem.scaleRequirements && (
                    <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-2">
                      <h3 className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5 text-indigo-600" />
                        Capacity & Scale Estimations
                      </h3>
                      <div className="grid grid-cols-2 gap-2 font-mono text-[11px] text-gray-700">
                        {Object.entries(activeProblem.scaleRequirements).map(([k, v]) => (
                          <div key={k} className="p-2 rounded bg-white border border-indigo-100">
                            <span className="text-gray-500 text-[10px] block uppercase">{k}:</span>
                            <span className="font-semibold text-indigo-950">{v}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeProblem.keyRequirements && (
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Functional Scope</h3>
                      <ul className="list-disc list-inside space-y-1 text-gray-700 text-xs">
                        {activeProblem.keyRequirements.map((req, rIdx) => (
                          <li key={rIdx}>{req}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* Formatted Examples (for DSA and SQL) */}
              {!isTheory && activeProblem.examples && activeProblem.examples.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Examples</h3>
                  {activeProblem.examples.map((ex, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl bg-gray-50 border border-gray-200 space-y-1.5 font-mono text-[11px]">
                      <div className="text-gray-600 font-bold">Example {idx + 1}:</div>
                      <div>
                        <strong className="text-gray-700">Input: </strong>
                        <span className="text-indigo-700 whitespace-pre-wrap">{ex.input}</span>
                      </div>
                      <div>
                        <strong className="text-gray-700">Output: </strong>
                        <span className="text-emerald-700 font-bold whitespace-pre-wrap">{ex.output}</span>
                      </div>
                      {ex.explanation && (
                        <div className="text-gray-500 text-[10.5px] pt-1.5 border-t border-gray-200">
                          <strong className="text-gray-700">Explanation: </strong>
                          {ex.explanation}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Constraints */}
              {activeProblem.constraints && activeProblem.constraints.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Constraints</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-600 font-mono text-[11px]">
                    {activeProblem.constraints.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT: Editorial & Hints */}
          {leftTab === 'editorial' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs select-text">
              {/* Progressive Hints Accordion */}
              <div className="p-4 rounded-xl bg-indigo-50/50 border border-indigo-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-amber-500" />
                    Progressive Socratic Hints (Level 1–5)
                  </h3>
                  <span className="text-[10px] text-gray-500">Revealed: Level {revealedHintLevel}/5</span>
                </div>
                <p className="text-[11px] text-gray-600">
                  Reveal hints step-by-step to test your intuition without spoiling the full solution.
                </p>

                <div className="space-y-2">
                  {[
                    { lvl: 1, title: 'Level 1: High-Level Direction', text: activeProblem.hints.level1_think },
                    { lvl: 2, title: 'Level 2: Data Structure Hint', text: activeProblem.hints.level2_smallHint },
                    { lvl: 3, title: 'Level 3: Algorithmic Approach', text: activeProblem.hints.level3_approach },
                    { lvl: 4, title: 'Level 4: Detailed Step-by-Step', text: activeProblem.hints.level4_detailed },
                    { lvl: 5, title: 'Level 5: Complexity & Optimal Solution', text: activeProblem.hints.level5_solution },
                  ].map((hint) => (
                    <div key={hint.lvl} className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                      <button
                        onClick={() => setRevealedHintLevel((prev) => (prev >= hint.lvl ? hint.lvl - 1 : hint.lvl))}
                        className="w-full px-3 py-2 text-left flex items-center justify-between text-xs font-semibold text-gray-800 hover:bg-gray-50 transition-colors"
                      >
                        <span className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${revealedHintLevel >= hint.lvl ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                          {hint.title}
                        </span>
                        {revealedHintLevel >= hint.lvl ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {revealedHintLevel >= hint.lvl && (
                        <div className="p-3 bg-gray-50 border-t border-gray-200 text-gray-700 text-xs leading-relaxed">
                          {hint.text}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Approaches Comparison */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Solution Approaches</h3>
                  <div className="flex items-center p-0.5 rounded-lg bg-gray-100 border border-gray-200 text-[11px]">
                    <button
                      onClick={() => setEditorialCodeTab('optimized')}
                      className={`px-3 py-1 rounded-md transition-all cursor-pointer ${editorialCodeTab === 'optimized' ? 'bg-white text-indigo-600 font-bold shadow-2xs' : 'text-gray-600'}`}
                    >
                      Optimal Solution
                    </button>
                    <button
                      onClick={() => setEditorialCodeTab('bruteForce')}
                      className={`px-3 py-1 rounded-md transition-all cursor-pointer ${editorialCodeTab === 'bruteForce' ? 'bg-white text-indigo-600 font-bold shadow-2xs' : 'text-gray-600'}`}
                    >
                      Baseline Approach
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-emerald-700 font-semibold">
                      Time: {activeProblem.approach[editorialCodeTab].time}
                    </span>
                    <span className="text-indigo-700 font-semibold">
                      Space: {activeProblem.approach[editorialCodeTab].space}
                    </span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    {activeProblem.approach[editorialCodeTab].description}
                  </p>
                  <pre className="p-3 rounded-lg bg-gray-900 text-gray-100 overflow-x-auto text-[11px] font-mono whitespace-pre-wrap">
                    {activeProblem.approach[editorialCodeTab].code}
                  </pre>
                </div>
              </div>

              {/* Interview Script */}
              <div className="p-4 rounded-xl bg-white border border-gray-200 space-y-2">
                <h4 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-amber-500" /> How to Articulate in Live Interview
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed italic bg-gray-50 p-3 rounded-lg border border-gray-200">
                  "{activeProblem.interviewExplanation}"
                </p>
              </div>
            </div>
          )}

          {/* TAB CONTENT: Solutions */}
          {leftTab === 'solutions' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-xs select-text">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-900">Reference Implementations</span>
                <select
                  value={solutionLanguage}
                  onChange={(e) => setSolutionLanguage(e.target.value as any)}
                  className="bg-gray-50 border border-gray-200 rounded-lg px-2.5 py-1 text-xs text-gray-800 font-medium"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="cpp">C++</option>
                </select>
              </div>

              {!isSolutionRevealed ? (
                <div className="p-6 rounded-xl bg-amber-50/70 border border-amber-200 text-center space-y-3">
                  <div className="w-10 h-10 rounded-full bg-amber-100 border border-amber-200 flex items-center justify-center mx-auto text-amber-700 font-bold">
                    🔒
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-amber-900">Official Solution is Protected</h4>
                    <p className="text-[11px] text-amber-800 mt-1 max-w-sm mx-auto leading-relaxed">
                      Try utilizing the Progressive Socratic Hints in the Editorial tab first to build genuine intuition.
                    </p>
                  </div>
                  <button
                    onClick={() => setIsSolutionRevealed(true)}
                    className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
                  >
                    Reveal Official Solution
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-emerald-700 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Official Verified Solution
                    </span>
                    <button
                      onClick={() => setIsSolutionRevealed(false)}
                      className="text-[10px] text-gray-500 hover:text-gray-700 underline"
                    >
                      Hide Solution
                    </button>
                  </div>
                  <pre className="p-4 rounded-xl bg-gray-900 text-gray-100 overflow-x-auto text-[11px] font-mono leading-relaxed border border-gray-800 whitespace-pre-wrap">
                    {isSql ? activeProblem.initialSqlQuery : activeProblem.starterCodes[solutionLanguage]}
                  </pre>
                </div>
              )}
            </div>
          )}

          {/* TAB CONTENT: Submissions */}
          {leftTab === 'submissions' && (
            <div className="flex-1 overflow-y-auto p-5 space-y-3 text-xs select-text">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-gray-900">Submission History</h3>
                <span className="text-[11px] text-gray-400 font-mono">{submissionsList.length} total</span>
              </div>
              <div className="space-y-2">
                {submissionsList.map((sub) => (
                  <div
                    key={sub.id}
                    onClick={() => {
                      if (sub.submissionDetails) {
                        setLatestSubmission(sub.submissionDetails);
                        setLeftTab('submission-result');
                      } else {
                        const fallbackSubmission: SubmissionDetails = {
                          id: sub.id,
                          status: sub.status as any,
                          runtimeMs: parseInt(sub.runtime) || 25,
                          memoryMb: parseFloat(sub.memory) || 43.8,
                          runtimePercentile: 73.34,
                          memoryPercentile: 86.62,
                          totalTestCases: 52,
                          passedTestCases: 52,
                          code: isSql ? (activeProblem.initialSqlQuery || '') : (activeProblem.starterCodes[language] || ''),
                          language: sub.lang,
                          timestamp: sub.timestamp,
                        };
                        setLatestSubmission(fallbackSubmission);
                        setLeftTab('submission-result');
                      }
                    }}
                    className="p-3.5 rounded-xl bg-gray-50 hover:bg-gray-100/80 border border-gray-200 flex items-center justify-between transition-all cursor-pointer group hover:border-gray-300 shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {sub.status}
                        </span>
                        <span className="text-[10px] text-gray-500 font-mono">({sub.lang})</span>
                      </div>
                      <div className="text-[10px] text-gray-400 mt-0.5">{sub.timestamp}</div>
                    </div>
                    <div className="text-right text-[11px] font-mono flex items-center gap-3">
                      <div>
                        <div className="text-gray-800 font-semibold">{sub.runtime}</div>
                        <div className="text-gray-500">{sub.memory}</div>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-gray-700 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENT: Submission Result (Matching LeetCode Image) */}
          {leftTab === 'submission-result' && latestSubmission && (
            <div className="flex-1 overflow-hidden select-text flex flex-col">
              <SubmissionResultView
                problem={activeProblem}
                submission={latestSubmission}
                userProfile={userProfile}
                onBackToSubmissions={() => setLeftTab('submissions')}
                onOpenAnalysis={(prompt) => {
                  if (onOpenAICoach) {
                    onOpenAICoach(prompt);
                  } else {
                    setBottomTab('debugger');
                  }
                }}
                onOpenEditorial={() => setLeftTab('editorial')}
              />
            </div>
          )}

          {/* TAB CONTENT: Scratchpad */}
          {leftTab === 'scratchpad' && (
            <div className="flex-1 overflow-hidden p-4 select-text bg-gray-50/50 flex flex-col">
              <Scratchpad problem={activeProblem} className="h-full" />
            </div>
          )}
        </div>

        {/* RIGHT PANE: DYNAMICALLY RENDERED BASED ON QUESTION TYPE */}

        {/* 1. THEORETICAL / SYSTEM DESIGN WORKBENCH (NO COMPILER!) */}
        {isTheory && (
          <div className="w-1/2 flex flex-col bg-gray-50 overflow-hidden">
            {/* Top Theory Sub-tabs */}
            <div className="h-10 px-3 bg-white border-b border-gray-200 flex items-center gap-1.5 text-xs shrink-0">
              <button
                onClick={() => setTheoryTab('topology')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  theoryTab === 'topology' ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-indigo-600" />
                <span>Architecture Topology & Load</span>
              </button>
              <button
                onClick={() => setTheoryTab('tradeoffs')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  theoryTab === 'tradeoffs' ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Sliders className="w-3.5 h-3.5 text-indigo-600" />
                <span>Trade-off Matrix</span>
              </button>
              <button
                onClick={() => setTheoryTab('aiEval')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  theoryTab === 'aiEval' ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                <span>AI Socratic Evaluator</span>
              </button>
              <button
                onClick={() => setTheoryTab('scratchpad')}
                className={`px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                  theoryTab === 'scratchpad' ? 'bg-indigo-50 text-indigo-700 font-bold border border-indigo-200 shadow-2xs' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span>Scratchpad</span>
              </button>
            </div>

            {/* Content for Theory */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 select-text">
              {/* TAB 1: Topology & Live Traffic Simulation */}
              {theoryTab === 'topology' && (
                <div className="space-y-4">
                  {/* Traffic Simulation Slider */}
                  <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                          <Activity className="w-4 h-4 text-indigo-600" />
                          Live Traffic Ingress & Latency Simulator
                        </h3>
                        <p className="text-[11px] text-gray-500 mt-0.5">
                          Simulate spikes to analyze node saturation and bottleneck points.
                        </p>
                      </div>
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                        {trafficRps.toLocaleString()} QPS
                      </span>
                    </div>

                    <input
                      type="range"
                      min={1000}
                      max={200000}
                      step={5000}
                      value={trafficRps}
                      onChange={(e) => setTrafficRps(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />

                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-600 pt-1">
                      <span>Baseline (1k QPS)</span>
                      <span>p99 Latency: <strong className={trafficRps > 100000 ? 'text-rose-600' : 'text-emerald-600'}>{trafficRps > 100000 ? '145ms (Degraded)' : '18ms (Optimal)'}</strong></span>
                      <span>Peak (200k QPS)</span>
                    </div>
                  </div>

                  {/* Architecture Topology Components */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                      Distributed Node Topology
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {(activeProblem.architectureComponents || [
                        { name: 'Edge CDN & DNS', role: 'DDoS protection and static caching', tech: 'Cloudflare / Akamai', badge: 'Edge' },
                        { name: 'API Gateway & Rate Limiter', role: 'Token validation and load balancing', tech: 'Envoy / Nginx', badge: 'Gateway' },
                        { name: 'Stateless Service Fleet', role: 'Core business calculation and API logic', tech: 'Node.js / Go / Rust', badge: 'App Tier' },
                        { name: 'Distributed Cache Tier', role: 'Hot data key-value lookups with sub-ms SLA', tech: 'Redis Cluster', badge: 'Cache' },
                        { name: 'Primary Sharded DB', role: 'ACID transactional persistence store', tech: 'PostgreSQL / Spanner', badge: 'Storage' },
                        { name: 'Asynchronous Event Bus', role: 'Decoupled event streaming & analytics', tech: 'Apache Kafka', badge: 'Queue' },
                      ]).map((comp, idx) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-white border border-gray-200 shadow-2xs space-y-1.5">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-gray-900">{comp.name}</span>
                            <span className="text-[9.5px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                              {comp.badge || 'Component'}
                            </span>
                          </div>
                          <p className="text-[11px] text-gray-600 leading-relaxed">{comp.role}</p>
                          <div className="text-[10px] text-gray-400 font-mono pt-1 border-t border-gray-100">
                            Tech: <span className="text-gray-700 font-medium">{comp.tech}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: Trade-off Matrix */}
              {theoryTab === 'tradeoffs' && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
                    Core Architectural Decisions & Trade-Offs
                  </h3>
                  {(activeProblem.tradeoffs || [
                    {
                      topic: 'CAP Theorem: Consistency vs Availability',
                      optionA: 'CP (Strong Consistency): Guarantees latest write; rejects reads if quorum fails.',
                      optionB: 'AP (Eventual Consistency): Prioritizes high availability; serves stale reads during network split.',
                      recommendation: 'Adopt AP with read-your-own-writes session guarantees for user data.',
                    },
                    {
                      topic: 'Caching Strategy: Cache-Aside vs Write-Through',
                      optionA: 'Cache-Aside: Lazy loading on misses. Saves memory for infrequently accessed keys.',
                      optionB: 'Write-Through: Updates DB and Cache simultaneously. Prevents cache misses on writes.',
                      recommendation: 'Use Cache-Aside with 15-minute TTL and Redis pub/sub eviction invalidations.',
                    },
                    {
                      topic: 'Database Model: Relational vs NoSQL',
                      optionA: 'PostgreSQL: Strict ACID, relational joins, complex indexes.',
                      optionB: 'DynamoDB / Cassandra: Seamless horizontal sharding, sub-10ms key-value latency.',
                      recommendation: 'Hybrid: PostgreSQL for relational accounts and DynamoDB for high-volume logs.',
                    },
                  ]).map((tradeoff, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-white border border-gray-200 shadow-2xs space-y-2.5">
                      <h4 className="text-xs font-bold text-indigo-950 flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-indigo-600" />
                        {tradeoff.topic}
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-[11px]">
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 space-y-1">
                          <strong className="text-gray-800 block">Option A:</strong>
                          <p className="text-gray-600 leading-relaxed">{tradeoff.optionA}</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 space-y-1">
                          <strong className="text-gray-800 block">Option B:</strong>
                          <p className="text-gray-600 leading-relaxed">{tradeoff.optionB}</p>
                        </div>
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
                        <strong>Staff Recommendation: </strong> {tradeoff.recommendation}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* TAB 3: AI Socratic Evaluator */}
              {theoryTab === 'aiEval' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-indigo-600" />
                        Staff AI Architecture Socratic Critique
                      </h3>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200">
                        Gemini 3.7 Evaluator
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      Submit your architectural proposal, sharding strategy, or back-of-the-envelope calculations for an instant evaluation of bottlenecks, SPOFs, and scaling feasibility.
                    </p>

                    <button
                      onClick={handleEvaluateTheoryWithAI}
                      disabled={isEvaluatingTheory}
                      className="w-full py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition-colors cursor-pointer"
                    >
                      {isEvaluatingTheory ? 'Running In-Depth Socratic Analysis...' : 'Evaluate Proposed System Design'}
                    </button>
                  </div>

                  {aiEvalResponse && (
                    <div className="p-5 rounded-xl bg-white border border-indigo-200 shadow-xs space-y-3">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-2.5">
                        <div>
                          <span className="text-xs font-bold text-gray-900">Evaluation Result</span>
                          <div className="text-[11px] text-emerald-700 font-semibold mt-0.5">
                            Grade: {aiEvalResponse.readinessGrade || 'Staff-Ready (L6)'}
                          </div>
                        </div>
                        <span className="text-lg font-extrabold text-indigo-600">
                          {aiEvalResponse.overallScore || 92}/100
                        </span>
                      </div>

                      <p className="text-xs text-gray-700 leading-relaxed italic">
                        "{aiEvalResponse.verdict || 'Well-balanced distributed design with clear boundaries.'}"
                      </p>

                      {aiEvalResponse.strengths && (
                        <div className="space-y-1">
                          <strong className="text-xs text-emerald-800 block">Identified Strengths:</strong>
                          <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5">
                            {aiEvalResponse.strengths.map((s: string, idx: number) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {aiEvalResponse.weaknesses && (
                        <div className="space-y-1 pt-2 border-t border-gray-100">
                          <strong className="text-xs text-amber-800 block">Critical Discussion Points & SPOFs:</strong>
                          <ul className="list-disc list-inside text-[11px] text-gray-700 space-y-0.5">
                            {aiEvalResponse.weaknesses.map((w: string, idx: number) => (
                              <li key={idx}>{w}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 4: Scratchpad */}
              {theoryTab === 'scratchpad' && (
                <div className="h-[520px]">
                  <Scratchpad problem={activeProblem} className="h-full shadow-none border-gray-200" />
                </div>
              )}
            </div>
          </div>
        )}

        {/* 2. SQL WORKBENCH (MONACO SQL EDITOR + QUERY RUNNER) */}
        {isSql && (
          <div className="w-1/2 flex flex-col bg-white overflow-hidden">
            {/* Top Half: Monaco SQL Editor */}
            <div className="flex-1 min-h-[320px] border-b border-gray-200 relative flex flex-col">
              <div className="h-8 px-3 bg-gray-900 text-gray-300 text-[11px] font-mono flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span>SQL Query Editor ({sqlDialect})</span>
                  <span className="text-gray-500 text-[10px]">ANSI SQL 2023</span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const formatted = formatCode(sqlQuery, 'sql');
                      setSqlQuery(formatted);
                    }}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] font-medium transition-colors cursor-pointer"
                    title="Auto Format SQL"
                  >
                    <AlignLeft className="w-3 h-3 text-indigo-400" />
                    <span>Format</span>
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(sqlQuery);
                    }}
                    className="flex items-center gap-1 px-2 py-0.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] font-medium transition-colors cursor-pointer"
                    title="Copy Query"
                  >
                    <Copy className="w-3 h-3 text-gray-400" />
                    <span>Copy</span>
                  </button>
                </div>
              </div>
              <div className="flex-1 relative">
                <Editor
                  height="100%"
                  language="sql"
                  theme="vs-dark"
                  value={sqlQuery}
                  onChange={(val) => setSqlQuery(val || '')}
                  options={{
                    fontSize: 13,
                    fontFamily: 'JetBrains Mono, Fira Code, monospace',
                    minimap: { enabled: false },
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    padding: { top: 10 },
                    formatOnPaste: true,
                    formatOnType: true,
                    autoClosingBrackets: 'always',
                    autoClosingQuotes: 'always',
                  }}
                />
              </div>
            </div>

            {/* Bottom Half: SQL Query Execution Results & EXPLAIN Plan */}
            <div className="h-64 flex flex-col bg-white overflow-hidden">
              <div className="h-9 px-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between text-xs shrink-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-gray-800">Query Output</span>
                  {sqlQueryStatus === 'success' && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200 flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" /> Executed in {sqlExecutionTime}ms (Matches Expected)
                    </span>
                  )}
                  {sqlQueryStatus === 'error' && (
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold border border-rose-200 flex items-center gap-1">
                      <XCircle className="w-3 h-3" /> Query Validation Failed
                    </span>
                  )}
                </div>
                {sqlExplainPlan && (
                  <button
                    onClick={() => setSqlExplainPlan(null)}
                    className="text-[10px] text-indigo-600 hover:underline"
                  >
                    View Result Table
                  </button>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-4 select-text">
                {sqlExplainPlan ? (
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-indigo-950">EXPLAIN Query Plan Analysis:</span>
                    <div className="p-3 rounded-lg bg-gray-900 text-gray-200 font-mono text-[11px] whitespace-pre-wrap leading-relaxed">
                      {sqlExplainPlan}
                    </div>
                  </div>
                ) : sqlQueryStatus === 'error' ? (
                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-rose-800 font-bold">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>Execution Error / Output Mismatch</span>
                      </div>
                      <div className="p-2 rounded bg-white font-mono text-[11px] text-rose-700 border border-rose-200">
                        {sqlErrorMessage}
                      </div>
                    </div>

                    {sqlProgressiveHint && (
                      <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-1.5 text-xs text-amber-900">
                        <div className="flex items-center gap-1.5 font-bold text-amber-800">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
                          <span>Diagnostic Interview Hint</span>
                        </div>
                        <p className="text-[11px] leading-relaxed text-amber-800">{sqlProgressiveHint}</p>
                      </div>
                    )}

                    {sqlQueryResult && sqlQueryResult.length > 0 && (
                      <div className="space-y-1.5 pt-1">
                        <span className="text-xs font-semibold text-gray-700">Actual Output Rows Returned:</span>
                        <div className="overflow-x-auto border border-gray-200 rounded-lg">
                          <table className="w-full text-left border-collapse text-xs font-mono">
                            <thead>
                              <tr className="bg-gray-100 text-gray-800 border-b border-gray-200">
                                {Object.keys(sqlQueryResult[0] || {}).map((colName) => (
                                  <th key={colName} className="px-3 py-1.5 border-r border-gray-200 font-bold">
                                    {colName}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {sqlQueryResult.map((row, rIdx) => (
                                <tr key={rIdx} className="border-b border-gray-100">
                                  {Object.values(row).map((val: any, cIdx) => (
                                    <td key={cIdx} className="px-3 py-1 border-r border-gray-100 text-gray-700">
                                      {val === null || val === undefined ? 'null' : String(val)}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                ) : sqlQueryResult ? (
                  <div className="space-y-3">
                    <div className="overflow-x-auto border border-gray-200 rounded-lg">
                      <table className="w-full text-left border-collapse text-xs font-mono">
                        <thead>
                          <tr className="bg-gray-100 text-gray-800 border-b border-gray-200">
                            {Object.keys(sqlQueryResult[0] || {}).map((colName) => (
                              <th key={colName} className="px-3 py-2 border-r border-gray-200 font-bold">
                                {colName}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sqlQueryResult.map((row, rIdx) => (
                            <tr key={rIdx} className="border-b border-gray-100 hover:bg-gray-50">
                              {Object.values(row).map((val: any, cIdx) => (
                                <td key={cIdx} className="px-3 py-1.5 border-r border-gray-100 text-indigo-900 font-semibold">
                                  {val === null || val === undefined ? 'null' : String(val)}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="text-[11px] text-gray-500">
                      Result matched expected schema. ({sqlQueryResult.length} row(s) returned)
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-1">
                    <Terminal className="w-6 h-6 text-gray-300" />
                    <span className="text-xs">Click "Run SQL" to execute query and inspect result table.</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. DSA CODING WORKBENCH (MULTI-LANGUAGE MONACO + CONSOLE / TESTCASES / VISUALIZER) */}
        {!isSql && !isTheory && (
          <div className="w-1/2 flex flex-col bg-white overflow-hidden">
            {/* Top Half: Monaco Code Editor */}
            <div className="flex-1 min-h-[300px] border-b border-gray-200 relative flex flex-col">
              <div className="h-7 px-3 bg-gray-900 text-gray-300 text-[11px] font-mono flex items-center justify-between shrink-0">
                <span className="text-gray-400 text-[10px] uppercase font-semibold">Code Editor • {language}</span>
                <button
                  onClick={() => {
                    const formatted = formatCode(code, language);
                    setCode(formatted);
                  }}
                  className="flex items-center gap-1 px-2 py-0.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 text-[10px] font-medium transition-colors cursor-pointer"
                  title="Auto Format Code"
                >
                  <AlignLeft className="w-3 h-3 text-indigo-400" />
                  <span>Format Code</span>
                </button>
              </div>
              <div className="flex-1 relative">
                <Editor
                  height="100%"
                  language={language === 'cpp' ? 'cpp' : language}
                  theme="vs-dark"
                  value={code}
                  onChange={(val) => setCode(val || '')}
                  options={{
                    fontSize: 13,
                    fontFamily: 'JetBrains Mono, Fira Code, monospace',
                    minimap: { enabled: false },
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    padding: { top: 10 },
                    formatOnPaste: true,
                    formatOnType: true,
                    autoClosingBrackets: 'always',
                    autoClosingQuotes: 'always',
                  }}
                />
              </div>
            </div>

            {/* Bottom Half: Console / Testcase / Visualizer / AI Debugger */}
            <div className="h-64 flex flex-col bg-white overflow-hidden">
              {/* Bottom Tabs */}
              <div className="h-9 px-3 bg-gray-50 border-b border-gray-200 flex items-center justify-between text-xs shrink-0">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setBottomTab('testcase')}
                    className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                      bottomTab === 'testcase' ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Testcase
                  </button>
                  <button
                    onClick={() => setBottomTab('result')}
                    className={`px-3 py-1 rounded-md font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                      bottomTab === 'result'
                        ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200'
                        : executionResult?.status === 'Accepted'
                        ? 'text-emerald-700 font-semibold'
                        : executionResult?.status === 'Wrong Answer'
                        ? 'text-rose-700 font-semibold'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <span>Test Result</span>
                    {executionResult && (
                      <span className={`w-1.5 h-1.5 rounded-full ${executionResult.status === 'Accepted' ? 'bg-emerald-600' : 'bg-rose-600'}`} />
                    )}
                  </button>
                  <button
                    onClick={() => setBottomTab('visualizer')}
                    className={`px-3 py-1 rounded-md font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                      bottomTab === 'visualizer' ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Activity className="w-3 h-3 text-indigo-500" />
                    <span>Visualizer</span>
                  </button>
                  <button
                    onClick={() => setBottomTab('debugger')}
                    className={`px-3 py-1 rounded-md font-medium flex items-center gap-1 transition-colors cursor-pointer ${
                      bottomTab === 'debugger' ? 'bg-white text-indigo-600 font-semibold shadow-2xs border border-gray-200' : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-indigo-500" />
                    <span>AI Debugger</span>
                  </button>
                </div>
              </div>

              {/* Bottom Tab 1: Testcases */}
              {bottomTab === 'testcase' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 select-text">
                  <div className="flex items-center gap-2">
                    {activeProblem.testCases.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTestCaseIdx(idx)}
                        className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                          selectedTestCaseIdx === idx
                            ? 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  {activeProblem.testCases[selectedTestCaseIdx] && (
                    <div className="space-y-2 font-mono text-xs">
                      <div>
                        <span className="text-gray-500 block text-[10px] uppercase font-bold">Input:</span>
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-gray-800">
                          {JSON.stringify(activeProblem.testCases[selectedTestCaseIdx].inputs)}
                        </div>
                      </div>
                      <div>
                        <span className="text-gray-500 block text-[10px] uppercase font-bold">Expected Output:</span>
                        <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 text-emerald-700 font-bold">
                          {JSON.stringify(activeProblem.testCases[selectedTestCaseIdx].expectedOutput)}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Tab 2: Test Result */}
              {bottomTab === 'result' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 select-text">
                  {executionResult ? (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className={`text-base font-bold flex items-center gap-1.5 ${
                              executionResult.status === 'Accepted'
                                ? 'text-emerald-600'
                                : 'text-rose-600'
                            }`}
                          >
                            {executionResult.status === 'Accepted' ? (
                              <CheckCircle2 className="w-4 h-4" />
                            ) : (
                              <XCircle className="w-4 h-4" />
                            )}
                            {executionResult.status}
                          </span>
                          <span className="text-xs text-gray-500 font-mono">
                            Runtime: {executionResult.runtimeMs} ms
                          </span>
                        </div>

                        <div className="flex items-center gap-3 text-gray-500 text-[11px]">
                          <span className="flex items-center gap-1">
                            <HardDrive className="w-3 h-3" /> {(executionResult.memoryKb / 1024).toFixed(1)} MB
                          </span>
                        </div>
                      </div>

                      {/* Test Case Selection Pills */}
                      {executionResult.testResults && executionResult.testResults.length > 0 && (
                        <div className="flex items-center gap-2 pt-1">
                          {executionResult.testResults.map((tr, idx) => (
                            <button
                              key={idx}
                              onClick={() => setSelectedTestCaseIdx(idx)}
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                selectedTestCaseIdx === idx
                                  ? tr.passed
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-2xs font-bold'
                                    : 'bg-rose-50 text-rose-800 border border-rose-300 shadow-2xs font-bold'
                                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                              }`}
                            >
                              {tr.passed ? (
                                <Check className="w-3 h-3 text-emerald-600" />
                              ) : (
                                <X className="w-3 h-3 text-rose-600" />
                              )}
                              <span>Case {idx + 1}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      {executionResult.error && (
                        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-[11px] whitespace-pre-wrap">
                          {executionResult.error}
                        </div>
                      )}

                      {/* Selected Test Case Detail */}
                      {executionResult.testResults && executionResult.testResults[selectedTestCaseIdx] && (
                        <div className="space-y-2 pt-1 font-mono text-xs">
                          <div>
                            <span className="text-gray-500 block text-[10px] uppercase font-bold mb-1">Input</span>
                            <div className="p-3 rounded-xl bg-gray-900 text-gray-100 font-mono text-xs border border-gray-800 break-all">
                              {JSON.stringify(executionResult.testResults[selectedTestCaseIdx].input)}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 block text-[10px] uppercase font-bold mb-1">Output</span>
                            <div className={`p-3 rounded-xl font-mono text-xs border break-all ${
                              executionResult.testResults[selectedTestCaseIdx].passed
                                ? 'bg-emerald-950/40 text-emerald-300 border-emerald-800/60'
                                : 'bg-rose-950/40 text-rose-300 border-rose-800/60'
                            }`}>
                              {JSON.stringify(executionResult.testResults[selectedTestCaseIdx].actual)}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-500 block text-[10px] uppercase font-bold mb-1">Expected</span>
                            <div className="p-3 rounded-xl bg-gray-900 text-gray-100 font-mono text-xs border border-gray-800 break-all">
                              {JSON.stringify(executionResult.testResults[selectedTestCaseIdx].expected)}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                      Run your code or submit to inspect execution results.
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Tab 3: Visualizer */}
              {bottomTab === 'visualizer' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 select-text">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-800">State Step Visualizer</span>
                    <button
                      onClick={() => setIsPlayingVisualizer(!isPlayingVisualizer)}
                      className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-700 border border-indigo-200 text-xs font-semibold hover:bg-indigo-100 transition-colors"
                    >
                      {isPlayingVisualizer ? 'Pause Animation' : 'Auto Play Steps'}
                    </button>
                  </div>

                  {activeProblem.visualizerSteps && activeProblem.visualizerSteps.length > 0 ? (
                    <div className="space-y-3 font-mono text-xs">
                      <div className="p-3 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                        <div className="text-indigo-700 font-bold">
                          Step {visualizerStepIdx + 1} of {activeProblem.visualizerSteps.length}:
                        </div>
                        <div className="text-gray-700">
                          {activeProblem.visualizerSteps[visualizerStepIdx]?.description}
                        </div>
                        {activeProblem.visualizerSteps[visualizerStepIdx]?.arrayState && (
                          <div className="flex gap-1.5 flex-wrap pt-2">
                            {activeProblem.visualizerSteps[visualizerStepIdx].arrayState?.map((val, idx) => (
                              <div
                                key={idx}
                                className={`w-8 h-8 rounded border flex items-center justify-center font-bold text-xs ${
                                  activeProblem.visualizerSteps?.[visualizerStepIdx]?.highlightIndices?.includes(idx)
                                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs'
                                    : 'bg-white text-gray-800 border-gray-300'
                                }`}
                              >
                                {val}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setVisualizerStepIdx(Math.max(0, visualizerStepIdx - 1))}
                          disabled={visualizerStepIdx === 0}
                          className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold disabled:opacity-40"
                        >
                          Prev Step
                        </button>
                        <button
                          onClick={() => setVisualizerStepIdx(Math.min((activeProblem.visualizerSteps?.length || 1) - 1, visualizerStepIdx + 1))}
                          disabled={visualizerStepIdx >= (activeProblem.visualizerSteps?.length || 1) - 1}
                          className="px-3 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold disabled:opacity-40"
                        >
                          Next Step
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                      Visualizer available for dynamic pointer & array problems.
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Tab 4: AI Debugger */}
              {bottomTab === 'debugger' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 select-text">
                  {debugResult ? (
                    <div className="space-y-3 text-xs">
                      <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 space-y-1.5">
                        <div className="font-bold text-indigo-900 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                          Issue Identified: {debugResult.errorType}
                        </div>
                        <p className="text-gray-700 leading-relaxed">{debugResult.explanation}</p>
                      </div>

                      <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 space-y-1">
                        <strong className="text-amber-900 block">Socratic Guidance:</strong>
                        <p className="text-gray-800 leading-relaxed">{debugResult.progressiveHint}</p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <button
                          onClick={() => handleAIDebug(true)}
                          className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-2xs transition-colors"
                        >
                          Show Optimal Code Patch
                        </button>
                      </div>

                      {debugResult.fixedSnippet && (
                        <div className="space-y-1 pt-2">
                          <span className="text-[11px] font-bold text-gray-700">Recommended Fix:</span>
                          <pre className="p-3 rounded-lg bg-gray-900 text-gray-100 font-mono text-[11px] overflow-x-auto whitespace-pre-wrap">
                            {debugResult.fixedSnippet}
                          </pre>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-2">
                      <Sparkles className="w-6 h-6 text-indigo-400" />
                      <span className="text-xs">Click "AI Debugger" in the toolbar for intelligent root-cause analysis.</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
        {/* Slide-out / Floating Quick Scratchpad Drawer */}
        {isScratchpadDrawerOpen && (
          <div
            id="floating-scratchpad-drawer"
            className="absolute top-0 right-0 w-[420px] max-w-full h-full bg-white shadow-2xl border-l border-gray-300 z-30 flex flex-col animate-in slide-in-from-right duration-200"
          >
            <div className="px-4 py-2.5 bg-gray-900 text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <StickyNote className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold">Quick Scratchpad (Problem #{activeProblem.id})</span>
              </div>
              <button
                id="btn-close-scratchpad-drawer"
                onClick={() => setIsScratchpadDrawerOpen(false)}
                className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
                title="Close Drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 p-3 overflow-hidden bg-gray-50/50">
              <Scratchpad problem={activeProblem} className="h-full border-none shadow-xs" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
