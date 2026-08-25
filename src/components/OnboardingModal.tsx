import React, { useState } from 'react';
import { Sparkles, Code2, FileText, Layers, Bot, Check, ArrowRight, X, ShieldCheck } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose, onNavigateTab }) => {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      title: 'Welcome to CrackLab AI',
      subtitle: 'The Ultimate FAANG & Tier-1 Technical Interview Prep Suite',
      description: 'Engineered specifically for ambitious software engineers targeting Senior/Staff roles at Google, Meta, Apple, Amazon, Netflix, and Microsoft.',
      icon: Sparkles,
      color: 'bg-indigo-600',
    },
    {
      title: 'LeetCode-Style Compiler & Algorithm Visualizer',
      subtitle: 'Multi-Language Sandboxed IDE with Step-by-Step State Tracing',
      description: 'Write, debug, and execute code in JavaScript, TypeScript, Python, and C++. Inspect memory pointers, sentinel nodes, and recursion stacks visually step-by-step.',
      icon: Code2,
      color: 'bg-indigo-700',
    },
    {
      title: 'ATS Resume Architect & JD Matching Engine',
      subtitle: 'Never Get Screened Out By Automated ATS Filters',
      description: 'Paste any job description to instantly extract required skills, compute ATS match score, and generate role-specific STAR engineering projects with quantifiable impact.',
      icon: FileText,
      color: 'bg-emerald-600',
    },
    {
      title: 'Interactive System Design & Traffic Simulator',
      subtitle: 'Design Distributed Systems Under 1M req/sec Load',
      description: 'Architect distributed systems (TinyURL, YouTube, Uber). Slide the traffic surge slider to trigger bottlenecks, read/write locks, and cache stampedes in real time.',
      icon: Layers,
      color: 'bg-indigo-800',
    },
    {
      title: 'Gemini Socratic AI Coach & Mock Interviewer',
      subtitle: 'Live Interview Simulations with Real-Time Probing',
      description: 'Simulate full FAANG interview rounds with voice/text prompts. Receive progressive 5-tier hints without spoiling solutions, plus hiring rubric decisions.',
      icon: Bot,
      color: 'bg-indigo-600',
    },
  ];

  const current = steps[step];
  const Icon = current.icon;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white border border-gray-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top visual graphic */}
        <div className={`p-8 ${current.color} flex items-center justify-between relative overflow-hidden text-white`}>
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white mb-3 shadow-2xs">
              <Icon className="w-6 h-6" />
            </div>
            <div className="text-[11px] font-semibold text-white/80 uppercase tracking-wider">
              Step {step + 1} of {steps.length}
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight leading-tight mt-1">
              {current.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/10 text-white/80 hover:text-white hover:bg-black/20 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4 text-xs">
          <h3 className="text-sm font-bold text-gray-900">{current.subtitle}</h3>
          <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
            {current.description}
          </p>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-1.5 py-2">
            {steps.map((_, idx) => (
              <div
                key={idx}
                className={`h-1.5 rounded-full transition-all ${
                  idx === step ? 'w-6 bg-indigo-600' : 'w-1.5 bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Footer Controls */}
          <div className="flex items-center justify-between pt-3 border-t border-gray-150">
            {step > 0 ? (
              <button
                onClick={() => setStep((p) => p - 1)}
                className="px-3.5 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-medium transition-colors cursor-pointer"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep((p) => p + 1)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={onClose}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-xs transition-all cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span>Start Interview Preparation</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
