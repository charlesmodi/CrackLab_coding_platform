import React, { useState } from 'react';
import { 
  Layers, 
  Play, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  RefreshCw, 
  Server, 
  Database as DbIcon, 
  Cpu, 
  Globe, 
  Sliders, 
  ShieldAlert, 
  ArrowRight 
} from 'lucide-react';
import { SYSTEM_DESIGN_SCENARIOS, SystemDesignScenario } from '../data/systemDesignData';
import { SystemDesignNode } from '../types';

export const SystemDesignLabView: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<SystemDesignScenario>(SYSTEM_DESIGN_SCENARIOS[0]);
  const [trafficRps, setTrafficRps] = useState<number>(20000);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [aiEvaluation, setAiEvaluation] = useState<any>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  // Calculate bottlenecks dynamically based on traffic
  const isCacheOverloaded = trafficRps > 150000;
  const isDbOverloaded = trafficRps > 50000;
  const isLoadBalancerHighCpu = trafficRps > 80000;

  const handleRunAiEvaluation = async () => {
    setIsEvaluating(true);
    try {
      const response = await fetch('/api/gemini/system-design-eval', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemTopic: selectedScenario.title,
          requirements: selectedScenario.keyRequirements,
          scaleParameters: selectedScenario.scaleRequirements,
          architectureSummary: `Nodes: ${selectedScenario.initialNodes.map((n) => n.label).join(', ')}. Current traffic: ${trafficRps} rps.`,
        }),
      });
      const data = await response.json();
      setAiEvaluation(data);
    } catch (err) {
      console.error('Error evaluating system design:', err);
    } finally {
      setIsEvaluating(false);
    }
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-5">
      {/* Top Header & Scenario Switcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">
                  Interactive System Design Lab & Traffic Simulator
                </h1>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Staff / Principal Level
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Simulate real-time traffic surges up to 1,000,000 req/sec, identify single points of failure, and get AI architectural audits.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedScenario.id}
            onChange={(e) => {
              const found = SYSTEM_DESIGN_SCENARIOS.find((s) => s.id === e.target.value);
              if (found) {
                setSelectedScenario(found);
                setAiEvaluation(null);
              }
            }}
            className="bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs text-gray-800 font-medium focus:outline-none focus:border-indigo-500 shadow-2xs"
          >
            {SYSTEM_DESIGN_SCENARIOS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title} ({s.difficulty})
              </option>
            ))}
          </select>

          <button
            onClick={handleRunAiEvaluation}
            disabled={isEvaluating}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-all cursor-pointer disabled:opacity-50"
          >
            <Sparkles className={`w-3.5 h-3.5 ${isEvaluating ? 'animate-spin' : ''}`} />
            <span>{isEvaluating ? 'Auditing Architecture...' : 'Ask AI Architect'}</span>
          </button>
        </div>
      </div>

      {/* Traffic Simulator Controls Bar */}
      <div className="p-4 rounded-xl bg-white border border-gray-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-gray-900 flex items-center gap-1.5">
            <Activity className="w-4 h-4 text-indigo-600" />
            <span>Traffic Surge Slider:</span>
          </span>
          <input
            type="range"
            min="1000"
            max="200000"
            step="5000"
            value={trafficRps}
            onChange={(e) => setTrafficRps(Number(e.target.value))}
            className="w-44 sm:w-64 accent-indigo-600 cursor-pointer"
          />
          <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
            {trafficRps.toLocaleString()} req/sec
          </span>
        </div>

        {/* Status Badges */}
        <div className="flex items-center gap-2 text-xs">
          {isDbOverloaded ? (
            <span className="flex items-center gap-1 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200 font-semibold">
              <AlertTriangle className="w-3.5 h-3.5 text-rose-600" /> Database Bottleneck Detected!
            </span>
          ) : (
            <span className="flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Normal System Throughput
            </span>
          )}
        </div>
      </div>

      {/* Canvas & Architecture Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 8 cols: Architecture Canvas */}
        <div className="lg:col-span-8 p-5 rounded-xl bg-white border border-gray-200 shadow-xs min-h-[450px] relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-gray-500 border-b border-gray-200 pb-3">
            <span className="font-mono uppercase text-[11px] font-semibold text-gray-800">{selectedScenario.title} — LIVE TOPOLOGY MAP</span>
            <span className="text-gray-500">Read/Write Ratio: {selectedScenario.scaleRequirements.readWriteRatio}</span>
          </div>

          {/* Node Grid Layout */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 my-6">
            {selectedScenario.initialNodes.map((node) => {
              const isBottleneck =
                (node.type === 'database' && isDbOverloaded) ||
                (node.type === 'cache' && isCacheOverloaded) ||
                (node.type === 'load_balancer' && isLoadBalancerHighCpu);

              return (
                <div
                  key={node.id}
                  className={`p-4 rounded-xl border transition-all ${
                    isBottleneck
                      ? 'bg-rose-50/70 border-rose-300 shadow-xs ring-1 ring-rose-400'
                      : 'bg-gray-50/70 border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-indigo-600 shadow-2xs">
                      {node.type === 'database' ? (
                        <DbIcon className="w-4 h-4" />
                      ) : node.type === 'cache' ? (
                        <Cpu className="w-4 h-4 text-amber-600" />
                      ) : node.type === 'cdn' ? (
                        <Globe className="w-4 h-4 text-sky-600" />
                      ) : (
                        <Server className="w-4 h-4" />
                      )}
                    </div>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded-full uppercase font-semibold border ${
                        isBottleneck
                          ? 'bg-rose-100 text-rose-700 border-rose-300'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {isBottleneck ? 'OVERLOAD' : 'HEALTHY'}
                    </span>
                  </div>

                  <h4 className="text-xs font-bold text-gray-900 truncate">{node.label}</h4>
                  <div className="text-[10px] text-gray-500 font-mono mt-1 space-y-0.5">
                    <div>Type: {node.type}</div>
                    {node.metrics?.latencyMs && (
                      <div className="text-emerald-700 font-medium">p99: {node.metrics.latencyMs}ms</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Tips & Bottleneck Alert */}
          {isDbOverloaded && (
            <div className="p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <strong className="text-rose-900">Database write lock contention: </strong>
                At {trafficRps.toLocaleString()} rps, direct database queries exceed disk I/O limits.
                <strong className="text-rose-900"> Recommended Fix: </strong> Implement Redis Read Replicas with LRU eviction and buffer analytics events through Kafka topics.
              </div>
            </div>
          )}
        </div>

        {/* Right 4 cols: Requirements & AI Evaluation Audit */}
        <div className="lg:col-span-4 space-y-4">
          {/* Key Scale Parameters */}
          <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3.5">
            <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Target Scale & SLA Constraints
            </h3>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                <div className="text-[10px] text-gray-500">DAU Active Users</div>
                <div className="text-gray-900 font-bold mt-0.5">{selectedScenario.scaleRequirements.dAU}</div>
              </div>
              <div className="p-2.5 rounded-lg bg-gray-50 border border-gray-200">
                <div className="text-[10px] text-gray-500">Peak QPS</div>
                <div className="text-indigo-600 font-bold mt-0.5">{selectedScenario.scaleRequirements.qpsPeak}</div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2.5 border-t border-gray-200">
              <h4 className="text-[11px] font-semibold text-gray-800">Core Functional Goals:</h4>
              <ul className="list-disc list-inside space-y-1 text-[11px] text-gray-600">
                {selectedScenario.keyRequirements.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* AI Architect Audit Result */}
          {aiEvaluation ? (
            <div className="p-5 rounded-xl bg-white border border-indigo-200 shadow-xs space-y-3.5 text-xs">
              <div className="flex items-center justify-between border-b border-gray-200 pb-2.5">
                <span className="font-bold text-indigo-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-indigo-600" /> AI Architectural Evaluation
                </span>
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                  {aiEvaluation.overallScore} / 100
                </span>
              </div>

              <p className="text-gray-700 leading-relaxed">{aiEvaluation.architectureFeedback}</p>

              <div>
                <div className="text-[11px] font-semibold text-emerald-700 mb-1">Architectural Strengths:</div>
                <ul className="list-disc list-inside text-gray-600 space-y-0.5 text-[11px]">
                  {aiEvaluation.strengths?.map((s: string, idx: number) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="text-[11px] font-semibold text-rose-700 mb-1">Identified SPOF & Vulnerabilities:</div>
                <ul className="list-disc list-inside text-gray-600 space-y-0.5 text-[11px]">
                  {aiEvaluation.vulnerabilities?.map((v: string, idx: number) => (
                    <li key={idx}>{v}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-3">
              <h4 className="text-xs font-bold text-indigo-700">Optimal Architecture Tips:</h4>
              <ul className="space-y-2 text-xs text-gray-700">
                {selectedScenario.optimalArchitectureTips.map((tip, idx) => (
                  <li key={idx} className="p-2.5 rounded-lg bg-gray-50 border border-gray-200 leading-relaxed">
                    💡 {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
