import React, { useState } from 'react';
import { Cpu, Play, CheckCircle2, Sparkles, Layers, RefreshCw, ChevronRight } from 'lucide-react';
import { MASTERCLASS_TOPICS, MasterclassTopic } from '../data/masterclassData';

export const MasterclassView: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState<MasterclassTopic>(MASTERCLASS_TOPICS[0]);
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const currentStep = selectedTopic.animatedExecutionSteps[stepIdx] || selectedTopic.animatedExecutionSteps[0];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-5">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">
                  JavaScript Engine & React Internals Masterclass
                </h1>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Interactive Execution Engine
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Step through the JavaScript Call Stack, Microtasks vs Macrotasks queues, and React Fiber Reconciliation phase by phase.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedTopic.id}
            onChange={(e) => {
              const found = MASTERCLASS_TOPICS.find((t) => t.id === e.target.value);
              if (found) {
                setSelectedTopic(found);
                setStepIdx(0);
              }
            }}
            className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 font-medium focus:outline-none focus:border-indigo-500 shadow-2xs"
          >
            {MASTERCLASS_TOPICS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.category}: {t.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Execution Canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 5 cols: Code snippet & Interview Answers */}
        <div className="lg:col-span-5 space-y-4">
          <div className="rounded-xl bg-white border border-gray-200 shadow-xs overflow-hidden">
            <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between text-xs text-gray-700">
              <span className="font-mono font-semibold">{selectedTopic.title}</span>
            </div>
            <pre className="p-4 bg-white text-xs font-mono text-gray-800 overflow-x-auto leading-relaxed border-none">
              {selectedTopic.codeSnippet}
            </pre>
          </div>

          {/* Interview Question & Answer */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3 text-xs">
            <h3 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              Big Tech Interview Question:
            </h3>
            <p className="font-semibold text-indigo-700">"{selectedTopic.interviewQuestion}"</p>
            <p className="text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-200">
              {selectedTopic.interviewAnswer}
            </p>
          </div>
        </div>

        {/* Right 7 cols: Step-by-Step Architecture Visualizer */}
        <div className="lg:col-span-7 space-y-4">
          {/* Visualizer Controls */}
          <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setStepIdx((p) => Math.max(0, p - 1))}
                disabled={stepIdx === 0}
                className="px-3.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200 text-xs font-medium text-gray-700 disabled:opacity-40 transition-colors"
              >
                Previous Step
              </button>
              <button
                onClick={() => setStepIdx((p) => Math.min(selectedTopic.animatedExecutionSteps.length - 1, p + 1))}
                disabled={stepIdx === selectedTopic.animatedExecutionSteps.length - 1}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-medium text-white disabled:opacity-40 shadow-2xs transition-colors"
              >
                Next Step
              </button>
            </div>
            <span className="text-xs font-mono font-medium text-gray-500">
              Step {stepIdx + 1} of {selectedTopic.animatedExecutionSteps.length}
            </span>
          </div>

          {/* Current Step Explanation */}
          <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-950 font-mono shadow-2xs">
            {currentStep.explanation}
          </div>

          {/* 4 Execution Boxes: Call Stack, Web APIs, Microtasks, Macrotasks */}
          <div className="grid grid-cols-2 gap-3.5">
            {/* Box 1: Call Stack */}
            <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2 min-h-[140px]">
              <div className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center justify-between border-b border-gray-200 pb-1.5">
                <span>Call Stack</span>
                <span className="text-[10px] text-gray-400 font-mono">LIFO</span>
              </div>
              <div className="space-y-1.5">
                {currentStep.callStack.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-indigo-50 border border-indigo-200 text-indigo-800 font-mono text-[11px] font-medium">
                    {item}
                  </div>
                ))}
                {currentStep.callStack.length === 0 && (
                  <div className="text-gray-400 text-xs italic text-center py-4">(Empty)</div>
                )}
              </div>
            </div>

            {/* Box 2: Web APIs */}
            <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2 min-h-[140px]">
              <div className="text-xs font-bold text-gray-900 uppercase tracking-wider flex items-center justify-between border-b border-gray-200 pb-1.5">
                <span>Web APIs / Timers</span>
                <span className="text-[10px] text-gray-400 font-mono">Async</span>
              </div>
              <div className="space-y-1.5">
                {currentStep.webApis.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-sky-50 border border-sky-200 text-sky-800 font-mono text-[11px] font-medium">
                    {item}
                  </div>
                ))}
                {currentStep.webApis.length === 0 && (
                  <div className="text-gray-400 text-xs italic text-center py-4">(Empty)</div>
                )}
              </div>
            </div>

            {/* Box 3: Microtask Queue */}
            <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2 min-h-[140px]">
              <div className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center justify-between border-b border-gray-200 pb-1.5">
                <span>Microtask Queue</span>
                <span className="text-[10px] text-emerald-600 font-mono font-medium">High Priority</span>
              </div>
              <div className="space-y-1.5">
                {currentStep.microtaskQueue.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-[11px] font-medium">
                    {item}
                  </div>
                ))}
                {currentStep.microtaskQueue.length === 0 && (
                  <div className="text-gray-400 text-xs italic text-center py-4">(Empty)</div>
                )}
              </div>
            </div>

            {/* Box 4: Macrotask Queue */}
            <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2 min-h-[140px]">
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center justify-between border-b border-gray-200 pb-1.5">
                <span>Macrotask Queue</span>
                <span className="text-[10px] text-amber-600 font-mono font-medium">Task Queue</span>
              </div>
              <div className="space-y-1.5">
                {currentStep.macrotaskQueue.map((item, idx) => (
                  <div key={idx} className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-mono text-[11px] font-medium">
                    {item}
                  </div>
                ))}
                {currentStep.macrotaskQueue.length === 0 && (
                  <div className="text-gray-400 text-xs italic text-center py-4">(Empty)</div>
                )}
              </div>
            </div>
          </div>

          {/* Console Output */}
          <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs space-y-2">
            <div className="text-[11px] font-bold text-gray-700 font-mono">Console Standard Output:</div>
            <div className="space-y-1 font-mono text-xs text-gray-800 bg-gray-50 p-3 rounded-lg border border-gray-200">
              {currentStep.consoleOutput.map((out, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="text-indigo-600 font-bold">&gt;</span> {out}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
