import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  Clock,
  HardDrive,
  Sparkles,
  BookOpen,
  ArrowLeft,
  Link as LinkIcon,
  Copy,
  Check,
  ChevronRight,
  Crown,
  FileCode,
  Share2,
  Leaf,
  Layers,
} from 'lucide-react';
import { Problem, UserProfile } from '../types';

export interface ComplexityReport {
  timeComplexity: string;
  spaceComplexity: string;
  timeExplanation: string;
  spaceExplanation: string;
  isOptimal: boolean;
}

export interface SubmissionDetails {
  id: string;
  status: 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Runtime Error' | 'Memory Limit Exceeded';
  runtimeMs: number;
  memoryMb: number;
  runtimePercentile: number;
  memoryPercentile: number;
  totalTestCases: number;
  passedTestCases: number;
  code: string;
  language: string;
  timestamp: string;
  complexity?: ComplexityReport;
}

interface SubmissionResultViewProps {
  problem: Problem;
  submission: SubmissionDetails;
  userProfile?: UserProfile;
  onBackToSubmissions: () => void;
  onOpenAnalysis?: (prompt?: string) => void;
  onOpenEditorial?: () => void;
}

export const SubmissionResultView: React.FC<SubmissionResultViewProps> = ({
  problem,
  submission,
  userProfile,
  onBackToSubmissions,
  onOpenAnalysis,
  onOpenEditorial,
}) => {
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [hoveredBarIdx, setHoveredBarIdx] = useState<number | null>(null);
  const [activeChartMetric, setActiveChartMetric] = useState<'runtime' | 'memory'>('runtime');

  const candidateName = userProfile?.name || 'Charls Modi';
  const candidateAvatar = userProfile?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80';

  // Generate dynamic Gaussian-like distribution histogram bars tailored to runtime and memory
  const distributionData = useMemo(() => {
    if (activeChartMetric === 'runtime') {
      const userRuntime = submission.runtimeMs > 0 ? submission.runtimeMs : 1;
      
      // Calculate dynamic min/max range based on runtime
      let minMs = 1;
      let maxMs = 35;
      let tickLabels = ['1ms', '10ms', '18ms', '26ms', '35ms'];

      if (userRuntime > 50) {
        minMs = Math.max(1, userRuntime - 40);
        maxMs = userRuntime + 50;
        const step = Math.round((maxMs - minMs) / 4);
        tickLabels = [
          `${minMs}ms`,
          `${minMs + step}ms`,
          `${minMs + step * 2}ms`,
          `${minMs + step * 3}ms`,
          `${maxMs}ms`,
        ];
      }

      // Generate 19 bins
      const binCount = 19;
      const step = (maxMs - minMs) / (binCount - 1);
      const centerPeakMs = userRuntime <= 5 ? 12 : userRuntime > 50 ? userRuntime - 15 : 22;

      const bins = Array.from({ length: binCount }, (_, i) => {
        const ms = Math.round(minMs + i * step);
        const dist = Math.abs(ms - centerPeakMs);
        const count = Math.max(0.5, 14 * Math.exp(-0.5 * Math.pow(dist / 8, 2)));
        return {
          val: ms,
          label: `${ms} ms`,
          count: Number(count.toFixed(1)),
        };
      });

      // Find closest bin to user runtime
      let closestIdx = 0;
      let minDiff = Infinity;
      bins.forEach((b, idx) => {
        const diff = Math.abs(b.val - userRuntime);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });

      return { bins, userBinIdx: closestIdx, tickLabels, unit: 'ms' };
    } else {
      // Memory distribution
      const userMem = submission.memoryMb > 0 ? submission.memoryMb : 36.87;
      const minMb = 32;
      const maxMb = 48;
      const tickLabels = ['32MB', '36MB', '40MB', '44MB', '48MB'];

      const binCount = 19;
      const step = (maxMb - minMb) / (binCount - 1);
      const centerPeakMb = 38.5;

      const bins = Array.from({ length: binCount }, (_, i) => {
        const mb = Number((minMb + i * step).toFixed(1));
        const dist = Math.abs(mb - centerPeakMb);
        const count = Math.max(0.5, 14 * Math.exp(-0.5 * Math.pow(dist / 3.5, 2)));
        return {
          val: mb,
          label: `${mb} MB`,
          count: Number(count.toFixed(1)),
        };
      });

      let closestIdx = 0;
      let minDiff = Infinity;
      bins.forEach((b, idx) => {
        const diff = Math.abs(b.val - userMem);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });

      return { bins, userBinIdx: closestIdx, tickLabels, unit: 'MB' };
    }
  }, [submission.runtimeMs, submission.memoryMb, activeChartMetric]);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(submission.code);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const codeLines = submission.code.split('\n');

  return (
    <div className="flex flex-col h-full bg-[#1e1e1e] text-gray-200 overflow-y-auto font-sans select-text scrollbar-thin">
      {/* Top Header Breadcrumb & Actions */}
      <div className="px-5 py-3 border-b border-neutral-800 bg-[#252526] flex items-center justify-between shrink-0">
        <button
          onClick={onBackToSubmissions}
          className="flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors font-medium cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-gray-400" />
          <span>All Submissions</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyLink}
            className="p-1.5 rounded-md hover:bg-neutral-700/60 text-gray-400 hover:text-gray-200 transition-colors cursor-pointer"
            title="Copy submission link"
          >
            {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <LinkIcon className="w-4 h-4" />}
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Status Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-emerald-400 tracking-tight flex items-center gap-2">
                <span>{submission.status}</span>
              </h2>
              <span className="text-xs text-gray-400 font-mono">
                {submission.passedTestCases} / {submission.totalTestCases} testcases passed
              </span>
            </div>

            <div className="flex items-center gap-2 mt-1.5">
              <img
                src={candidateAvatar}
                alt={candidateName}
                className="w-5 h-5 rounded-full object-cover ring-1 ring-neutral-700"
              />
              <span className="text-xs font-semibold text-gray-300">{candidateName}</span>
              <span className="text-xs text-gray-400">submitted at {submission.timestamp}</span>
            </div>
          </div>

          {/* Action Buttons: Analysis & Solution */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                if (onOpenAnalysis) {
                  onOpenAnalysis(`Analyze my ${submission.language} submission for Problem #${problem.id} "${problem.title}". Can it be optimized further in time/space complexity?`);
                }
              }}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#6366f1]/20 hover:bg-[#6366f1]/30 text-indigo-300 hover:text-indigo-200 border border-indigo-500/40 text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Analysis</span>
            </button>

            <button
              onClick={onOpenEditorial}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Solution</span>
            </button>
          </div>
        </div>

        {/* Pro Banner Matching LeetCode UI */}
        <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#2c2718] via-[#24211a] to-[#1c1c1e] border border-amber-500/30 flex items-center justify-between gap-4 group cursor-pointer hover:border-amber-400/50 transition-all">
          <div className="flex items-center gap-3">
            <div className="px-2.5 py-1.5 rounded-lg bg-amber-400 text-amber-950 font-black text-[11px] flex flex-col items-center leading-tight shadow-sm shrink-0">
              <span className="font-bold text-[10px]">₹583.25<span className="text-[9px] font-normal">/mo</span></span>
              <span className="text-[8px] font-bold text-amber-900">Save over 56%</span>
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span>Unlock the Full CrackLab Pro Experience</span>
              </div>
              <p className="text-[11px] text-gray-400">
                Company-tagged questions, live mock interviewers, and staff-level editorials — all in one plan.
              </p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 text-amber-400/70 group-hover:text-amber-300 group-hover:translate-x-0.5 transition-all shrink-0" />
        </div>

        {/* Performance Metric Cards (Runtime & Memory) */}
        <div className="grid grid-cols-2 gap-3">
          {/* Runtime Card */}
          <div
            onClick={() => setActiveChartMetric('runtime')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeChartMetric === 'runtime'
                ? 'bg-[#252830] border-blue-500/50 ring-1 ring-blue-500/30'
                : 'bg-[#252526] border-neutral-800 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-medium">Runtime</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white tracking-tight">{submission.runtimeMs} ms</span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
                Beats <span className="underline decoration-emerald-500/40 ml-0.5">{submission.runtimePercentile.toFixed(2)}%</span>
                <Leaf className="w-3 h-3 text-emerald-400 inline ml-0.5" />
              </span>
            </div>
          </div>

          {/* Memory Card */}
          <div
            onClick={() => setActiveChartMetric('memory')}
            className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
              activeChartMetric === 'memory'
                ? 'bg-[#252830] border-blue-500/50 ring-1 ring-blue-500/30'
                : 'bg-[#252526] border-neutral-800 hover:border-neutral-700'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs text-gray-400 mb-1">
              <HardDrive className="w-3.5 h-3.5 text-purple-400" />
              <span className="font-medium">Memory</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white tracking-tight">{submission.memoryMb.toFixed(2)} MB</span>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-0.5">
                Beats <span className="underline decoration-emerald-500/40 ml-0.5">{submission.memoryPercentile.toFixed(2)}%</span>
                <Leaf className="w-3 h-3 text-emerald-400 inline ml-0.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Complexity Analysis Card */}
        {submission.complexity && (
          <div className="p-4 rounded-xl bg-[#252526] border border-neutral-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-gray-200 uppercase tracking-wider">
                  Algorithmic Complexity Report
                </span>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  submission.complexity.isOptimal
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}
              >
                {submission.complexity.isOptimal ? 'Optimal Time Complexity' : 'Optimization Available'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Time Complexity */}
              <div className="p-3 rounded-lg bg-[#1e1e1e] border border-neutral-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-400 font-medium">Time Complexity</span>
                  <span className="font-mono font-bold text-sm text-blue-400">
                    {submission.complexity.timeComplexity}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {submission.complexity.timeExplanation}
                </p>
              </div>

              {/* Space Complexity */}
              <div className="p-3 rounded-lg bg-[#1e1e1e] border border-neutral-800">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-gray-400 font-medium">Space Complexity</span>
                  <span className="font-mono font-bold text-sm text-purple-400">
                    {submission.complexity.spaceComplexity}
                  </span>
                </div>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {submission.complexity.spaceExplanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Runtime / Memory Distribution Histogram Chart */}
        <div className="p-4 rounded-xl bg-[#252526] border border-neutral-800 space-y-3">
          {/* Chart Header with Interactive Metric Toggles */}
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveChartMetric('runtime')}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                  activeChartMetric === 'runtime'
                    ? 'bg-blue-600 text-white'
                    : 'bg-neutral-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                Runtime (ms)
              </button>
              <button
                onClick={() => setActiveChartMetric('memory')}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all cursor-pointer ${
                  activeChartMetric === 'memory'
                    ? 'bg-purple-600 text-white'
                    : 'bg-neutral-800 text-gray-400 hover:text-gray-200'
                }`}
              >
                Memory (MB)
              </button>
            </div>
            <span className="text-[11px] text-gray-500 font-mono">Dynamic Benchmark Distribution</span>
          </div>

          {/* Main Histogram Canvas */}
          <div className="relative pt-6 pb-2">
            {/* Y-Axis guide labels & lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none text-[10px] text-gray-500 font-mono pr-2">
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-0.5">
                <span>15%</span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-0.5">
                <span>8%</span>
              </div>
              <div className="flex items-center justify-between border-b border-neutral-800/80 pb-0.5">
                <span>0%</span>
              </div>
            </div>

            {/* Bars container */}
            <div className="relative h-28 flex items-end justify-between gap-1 px-8 pt-4 z-10">
              {distributionData.bins.map((bin, idx) => {
                const isUserBin = idx === distributionData.userBinIdx;
                const heightPercent = Math.min(100, Math.round((bin.count / 14) * 100));
                const isHovered = hoveredBarIdx === idx;

                return (
                  <div
                    key={idx}
                    className="relative flex-1 flex flex-col items-center h-full justify-end group cursor-pointer"
                    onMouseEnter={() => setHoveredBarIdx(idx)}
                    onMouseLeave={() => setHoveredBarIdx(null)}
                  >
                    {/* User Avatar floating marker on top of user's bucket bar */}
                    {isUserBin && (
                      <div className="absolute -top-7 z-20 flex flex-col items-center animate-bounce duration-1000">
                        <div className="w-5 h-5 rounded-full ring-2 ring-blue-500 overflow-hidden shadow-md">
                          <img
                            src={candidateAvatar}
                            alt="You"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-1.5 h-1.5 bg-blue-500 rotate-45 -mt-0.5" />
                      </div>
                    )}

                    {/* Tooltip on hover */}
                    {isHovered && (
                      <div className="absolute -top-9 z-30 px-2 py-1 rounded bg-neutral-900 text-white text-[10px] font-mono border border-neutral-700 shadow-xl whitespace-nowrap">
                        {bin.label} : {bin.count.toFixed(1)}% of submissions
                      </div>
                    )}

                    {/* The bar element */}
                    <div
                      style={{ height: `${heightPercent}%` }}
                      className={`w-full rounded-t-sm transition-all duration-200 ${
                        isUserBin
                          ? activeChartMetric === 'runtime'
                            ? 'bg-[#3b82f6] shadow-sm shadow-blue-500/40 ring-1 ring-blue-400'
                            : 'bg-[#a855f7] shadow-sm shadow-purple-500/40 ring-1 ring-purple-400'
                          : isHovered
                          ? activeChartMetric === 'runtime' ? 'bg-[#60a5fa]' : 'bg-[#c084fc]'
                          : activeChartMetric === 'runtime' ? 'bg-[#2563eb]/80 group-hover:bg-[#3b82f6]' : 'bg-[#9333ea]/80 group-hover:bg-[#a855f7]'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {/* X-Axis Dynamic Tick Labels */}
            <div className="flex items-center justify-between px-8 text-[10px] text-gray-500 font-mono pt-1">
              {distributionData.tickLabels.map((tick, i) => (
                <span key={i}>{tick}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Submitted Code Section */}
        <div className="rounded-xl bg-[#252526] border border-neutral-800 overflow-hidden space-y-0">
          <div className="px-4 py-2.5 bg-[#2d2d2d] border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-semibold text-gray-200">
                Code <span className="text-gray-400 font-normal">| {submission.language}</span>
              </span>
            </div>

            <button
              onClick={handleCopyCode}
              className="flex items-center gap-1 px-2 py-1 rounded bg-[#3c3c3c] hover:bg-[#4a4a4a] text-gray-300 text-[11px] font-medium transition-colors cursor-pointer"
            >
              {copiedCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCode ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <div className="p-3 bg-[#1e1e1e] overflow-x-auto max-h-96 font-mono text-xs text-gray-300 leading-relaxed scrollbar-thin">
            <table className="w-full border-collapse">
              <tbody>
                {codeLines.map((line, idx) => (
                  <tr key={idx} className="hover:bg-neutral-800/40 transition-colors">
                    <td className="pr-4 py-0.5 text-right text-gray-600 select-none text-[11px] w-8 align-top font-mono">
                      {idx + 1}
                    </td>
                    <td className="py-0.5 whitespace-pre font-mono text-[12px] text-gray-200">
                      {line || ' '}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
