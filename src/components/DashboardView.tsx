import React from 'react';
import { 
  Zap, 
  Flame, 
  Target, 
  CheckCircle2, 
  FileText, 
  Code2, 
  Layers, 
  Database, 
  Cpu, 
  Mic, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  Building2, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Award
} from 'lucide-react';
import { UserProfile, Problem } from '../types';
import { getAll1000Problems } from '../data/questions';
import { DailyQuizCard } from './DailyQuizCard';

interface DashboardViewProps {
  userProfile: UserProfile;
  onNavigateTab: (tab: string) => void;
  onSelectProblem: (problem: Problem) => void;
  solvedProblemIds: number[];
  onOpenAICoach?: (initialPrompt?: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  userProfile,
  onNavigateTab,
  onSelectProblem,
  solvedProblemIds,
  onOpenAICoach,
}) => {
  const allProblems = React.useMemo(() => getAll1000Problems(), []);
  const dailyProblem = allProblems.find((p) => p.id === 707) || allProblems[0];

  const readinessBreakdown = [
    { name: 'Data Structures & Alg (DSA)', score: 85, target: 90, color: 'bg-indigo-600' },
    { name: 'JavaScript & React Internals', score: 90, target: 95, color: 'bg-emerald-500' },
    { name: 'Node.js & Backend Architecture', score: 82, target: 85, color: 'bg-sky-500' },
    { name: 'System Design & Distributed Systems', score: 72, target: 85, color: 'bg-indigo-500' },
    { name: 'SQL Querying & Index Tuning', score: 78, target: 80, color: 'bg-amber-500' },
    { name: 'Behavioral & STAR Leadership', score: 88, target: 90, color: 'bg-purple-500' },
  ];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-6">
      {/* Top Welcome & Mission Banner */}
      <div className="p-6 sm:p-7 rounded-2xl bg-white border border-gray-200 relative overflow-hidden shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-semibold uppercase px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 font-mono">
                MISSION DAY {userProfile.streakDays} / 30
              </span>
              <span className="text-xs text-gray-500">Targeting {userProfile.targetRole} @ {userProfile.targetCompanies.join(', ')}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Ready to crack your technical interview, {userProfile.name}?
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-1.5 max-w-2xl leading-relaxed">
              Your AI coach prioritized <strong>Linked List Design (Problem 707)</strong> and <strong>ATS Resume JD Alignment</strong> for today's session.
            </p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <button
              onClick={() => onNavigateTab('resume')}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4 text-white" />
              <span>Optimize ATS Resume & Match JD</span>
            </button>
            <button
              onClick={() => onSelectProblem(dailyProblem)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-800 font-semibold text-xs border border-gray-200 transition-colors cursor-pointer"
            >
              <Code2 className="w-4 h-4 text-indigo-600" />
              <span>Solve Problem of the Day</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: 3 Main Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 4 cols: Readiness Gauge & Breakdown */}
        <div className="lg:col-span-4 space-y-4">
          {/* Readiness Score Card */}
          <div className="p-6 rounded-xl bg-white border border-gray-200 space-y-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600" />
                <span>Overall Interview Readiness</span>
              </h2>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                FAANG L5 Ready
              </span>
            </div>

            {/* Score Ring / Gauge */}
            <div className="flex items-center gap-4 py-1">
              <div className="relative w-16 h-16 shrink-0 flex items-center justify-center rounded-full bg-indigo-50 border-4 border-indigo-500">
                <div className="text-center">
                  <span className="text-lg font-black text-indigo-900 font-mono">{userProfile.readinessScore}%</span>
                </div>
              </div>
              <div className="text-xs space-y-1">
                <p className="font-semibold text-gray-800">Tier-1 Benchmark: 80%+</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">
                  Based on 14 solved problems, 2 system design labs, and current resume ATS keyword match.
                </p>
              </div>
            </div>

            {/* Breakdown Bars */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              {readinessBreakdown.map((item, idx) => (
                <div key={idx} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-gray-700 font-medium">{item.name}</span>
                    <span className="font-mono text-gray-500">{item.score}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Coach Weak Spot Recommendation */}
          <div className="p-5 rounded-xl bg-indigo-50/60 border border-indigo-100 space-y-2.5 shadow-xs">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <h3 className="text-xs font-bold text-indigo-900">AI Coach Recommended Focus</h3>
            </div>
            <p className="text-xs text-indigo-950 leading-relaxed">
              "Your DSA & JavaScript core are very strong. Focus today on <strong>System Design (Redis Caching Bottlenecks)</strong> and <strong>adding quantifiable STAR metrics</strong> to your resume projects."
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => onNavigateTab('system-design')}
                className="text-xs text-indigo-600 hover:text-indigo-800 hover:underline flex items-center gap-1 font-semibold cursor-pointer"
              >
                Open System Design Lab <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Center/Right 8 cols: Daily Quiz, Quick Launchers & Today's Checklist */}
        <div className="lg:col-span-8 space-y-5">
          {/* New 24-Hour Daily Trivia / Quiz Feature */}
          <DailyQuizCard
            onAskAICoach={(prompt) => {
              if (onOpenAICoach) {
                onOpenAICoach(prompt);
              }
            }}
            onNavigateTab={onNavigateTab}
          />

          {/* Quick Launch Action Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Card 1: Problem List & Compiler */}
            <div
              onClick={() => onNavigateTab('problems')}
              className="p-5 rounded-xl bg-white hover:bg-gray-50/80 border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer group space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:scale-105 transition-transform">
                  <Code2 className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-gray-400 group-hover:text-indigo-600 flex items-center gap-1">
                  Practice <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                LeetCode-Style DSA Compiler
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Sandboxed multi-language IDE with progressive Level 1-5 hints, live test runner, and step-by-step algorithm visualizer.
              </p>
            </div>

            {/* Card 2: ATS Resume & JD Matcher */}
            <div
              onClick={() => onNavigateTab('resume')}
              className="p-5 rounded-xl bg-white hover:bg-gray-50/80 border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer group space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:scale-105 transition-transform">
                  <FileText className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-indigo-600 flex items-center gap-1">
                  Highlight <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                ATS Resume & JD Matcher
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Paste any Job Description to audit ATS scores, extract missing keywords, and generate role-specific STAR engineering projects.
              </p>
            </div>

            {/* Card 3: Interactive System Design */}
            <div
              onClick={() => onNavigateTab('system-design')}
              className="p-5 rounded-xl bg-white hover:bg-gray-50/80 border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer group space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:scale-105 transition-transform">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-gray-400 group-hover:text-indigo-600 flex items-center gap-1">
                  Interactive Lab <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                System Design Simulator
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Design TinyURL & YouTube architectures, stress test with 100k req/sec traffic simulator, and find single points of failure.
              </p>
            </div>

            {/* Card 4: JS & React Masterclass */}
            <div
              onClick={() => onNavigateTab('masterclass')}
              className="p-5 rounded-xl bg-white hover:bg-gray-50/80 border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer group space-y-2.5 shadow-xs"
            >
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100 group-hover:scale-105 transition-transform">
                  <Cpu className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-medium text-gray-400 group-hover:text-indigo-600 flex items-center gap-1">
                  Deep Dive <ChevronRight className="w-3 h-3" />
                </span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                JavaScript & React Internals
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Animated execution tracing for the Event Loop, Microtask vs Macrotask queues, Closures, and React Fiber Reconciliation.
              </p>
            </div>
          </div>

          {/* Today's Mission Checklist */}
          <div className="p-6 rounded-xl bg-white border border-gray-200 space-y-4 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-600" />
                <span>Today's Daily Preparation Checklist</span>
              </h2>
              <span className="text-xs text-gray-500 font-mono">2 of 4 Completed</span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  title: 'Design Linked List with Sentinel Dummy Nodes (707)',
                  category: 'DSA Problem',
                  time: '25 min',
                  done: false,
                  action: () => onSelectProblem(dailyProblem),
                },
                {
                  title: 'Audit Resume against Google Full Stack Engineer JD & add Project Metrics',
                  category: 'ATS Resume',
                  time: '15 min',
                  done: true,
                  action: () => onNavigateTab('resume'),
                },
                {
                  title: 'Trace Event Loop Microtask Execution order',
                  category: 'JS Masterclass',
                  time: '10 min',
                  done: true,
                  action: () => onNavigateTab('masterclass'),
                },
                {
                  title: 'Simulate 100k req/sec TinyURL Caching Layer',
                  category: 'System Design',
                  time: '20 min',
                  done: false,
                  action: () => onNavigateTab('system-design'),
                },
              ].map((task, idx) => (
                <div
                  key={idx}
                  onClick={task.action}
                  className="flex items-center justify-between p-3.5 rounded-lg bg-gray-50/70 hover:bg-gray-100 border border-gray-200/80 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded flex items-center justify-center ${task.done ? 'bg-emerald-100 text-emerald-700 border border-emerald-300' : 'border border-gray-300 bg-white'}`}>
                      {task.done && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <div className={`text-xs font-medium ${task.done ? 'line-through text-gray-400' : 'text-gray-900 group-hover:text-indigo-600'}`}>
                        {task.title}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-gray-500 mt-0.5">
                        <span className="text-indigo-600 font-medium">{task.category}</span>
                        <span>•</span>
                        <span>{task.time}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-900 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

