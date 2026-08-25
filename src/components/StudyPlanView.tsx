import React, { useState, useMemo } from 'react';
import { Calendar, CheckCircle2, Circle, Clock, Flame, ChevronRight, BookOpen, Target, Sparkles } from 'lucide-react';
import { Problem } from '../types';
import { getAll1000Problems } from '../data/questions';

interface StudyPlanViewProps {
  onSelectProblem: (problem: Problem) => void;
}

export const StudyPlanView: React.FC<StudyPlanViewProps> = ({ onSelectProblem }) => {
  const [selectedWeek, setSelectedWeek] = useState<number>(2);
  const allProblems = useMemo(() => getAll1000Problems(), []);

  const planWeeks = [
    {
      weekNumber: 1,
      title: 'Week 1: Core DSA & Two Pointers / Sliding Window Mastery',
      goal: 'Solidify linear data structures, sliding window techniques, and O(1) hash map complement lookups.',
      days: [
        { day: 1, title: 'Two Sum & Hash Table Complements', category: 'DSA', problemId: 1, done: true },
        { day: 2, title: 'Valid Palindrome & Two Pointers', category: 'DSA', problemId: 15, done: true },
        { day: 3, title: 'Longest Substring Without Repeating Characters (Sliding Window)', category: 'DSA', problemId: 3, done: true },
        { day: 4, title: '3Sum & Duplicate Skipping Logic', category: 'DSA', problemId: 15, done: true },
        { day: 5, title: 'JavaScript Event Loop & Microtasks Scheduling', category: 'JS Core', done: true },
        { day: 6, title: 'TinyURL System Design Caching (Redis 80-20 Rule)', category: 'System Design', done: true },
        { day: 7, title: 'Mock Interview: Arrays & Two Pointers', category: 'Mock Round', done: true },
      ],
    },
    {
      weekNumber: 2,
      title: 'Week 2: Linked Lists, Trees & Graph Traversals',
      goal: 'Sentinel dummy nodes, pointer manipulations, LRU Cache implementation, and BFS/DFS matrix algorithms.',
      days: [
        { day: 8, title: 'Reverse Linked List & In-Place Pointer Manipulation', category: 'DSA', done: true },
        { day: 9, title: 'Design Linked List with Dummy Sentinel Head (707)', category: 'DSA', problemId: 707, done: true },
        { day: 10, title: 'LRU Cache Design with Doubly-Linked List & Hash Map', category: 'DSA', problemId: 146, done: true },
        { day: 11, title: 'Number of Islands & Matrix DFS Flood Fill (200)', category: 'DSA', problemId: 200, done: true },
        { day: 12, title: 'ATS Resume Tailoring & JD Role-Specific Project Injection', category: 'ATS Resume', done: false, isToday: true },
        { day: 13, title: 'YouTube Video Streaming Architecture & HLS Transcoding', category: 'System Design', done: false },
        { day: 14, title: 'Mock Interview: Linked Lists & Graphs', category: 'Mock Round', done: false },
      ],
    },
    {
      weekNumber: 3,
      title: 'Week 3: Advanced Graphs, Dynamic Programming & SQL',
      goal: 'Topological sorting (Course Schedule), 1D/2D DP memoization, and SQL Window Functions (DENSE_RANK).',
      days: [
        { day: 15, title: 'Course Schedule & Topological Sort Kahn’s Algorithm', category: 'DSA', done: false },
        { day: 16, title: 'Coin Change & Minimum Path Sum (Dynamic Programming)', category: 'DSA', done: false },
        { day: 17, title: 'Department Highest Salary (SQL DENSE_RANK)', category: 'SQL Lab', done: false },
        { day: 18, title: 'Combine Two Tables (SQL LEFT OUTER JOIN)', category: 'SQL Lab', done: false },
        { day: 19, title: 'React 18 Fiber Reconciliation & Concurrent Features', category: 'React Core', done: false },
        { day: 20, title: 'Uber Real-Time Driver Matching (Geohash / QuadTree)', category: 'System Design', done: false },
        { day: 21, title: 'Mock Interview: Dynamic Programming & SQL', category: 'Mock Round', done: false },
      ],
    },
    {
      weekNumber: 4,
      title: 'Week 4: FAANG Simulation & Behavioral STAR Mastery',
      goal: 'End-to-end full loop simulation: 2x DSA rounds, 1x System Design round, and STAR behavioral narratives.',
      days: [
        { day: 22, title: 'Google High-Frequency Graph Problems (Hard)', category: 'DSA', done: false },
        { day: 23, title: 'Meta Blind 75 Hard Marathon', category: 'DSA', done: false },
        { day: 24, title: 'Behavioral Round: Google X-Y-Z and Amazon Leadership Principles', category: 'Behavioral', done: false },
        { day: 25, title: 'Distributed Rate Limiter & Token Bucket Architecture', category: 'System Design', done: false },
        { day: 26, title: 'Resume ATS Final Score Optimization (90%+ Benchmark)', category: 'ATS Resume', done: false },
        { day: 27, title: 'Full 4-Hour Onsite Mock Interview Simulation', category: 'Mock Round', done: false },
        { day: 28, title: 'Offer Negotiation Strategy & Leveling Playbook', category: 'Career', done: false },
      ],
    },
  ];

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-5">
      {/* Top Banner */}
      <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-gray-900">
                  30-Day FAANG & Big Tech Adaptive Roadmap
                </h1>
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Active Streak: Day 12
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Structured daily curriculum tailored to Charles Modi's target role: Senior Full Stack / Distributed Systems Engineer.
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {planWeeks.map((w) => (
            <button
              key={w.weekNumber}
              onClick={() => setSelectedWeek(w.weekNumber)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedWeek === w.weekNumber
                  ? 'bg-indigo-600 text-white shadow-2xs font-semibold'
                  : 'bg-gray-50 text-gray-700 hover:text-gray-900 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              Week {w.weekNumber}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Week Curriculum */}
      {planWeeks
        .filter((w) => w.weekNumber === selectedWeek)
        .map((week) => (
          <div key={week.weekNumber} className="space-y-4">
            <div className="p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-1">
              <h2 className="text-base font-bold text-gray-900">{week.title}</h2>
              <p className="text-xs text-gray-500">{week.goal}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {week.days.map((d) => (
                <div
                  key={d.day}
                  onClick={() => {
                    if (d.problemId) {
                      const p = allProblems.find((item) => item.id === d.problemId);
                      if (p) onSelectProblem(p);
                    }
                  }}
                  className={`p-4.5 rounded-xl border transition-all cursor-pointer space-y-3.5 ${
                    d.isToday
                      ? 'bg-indigo-50/40 border-indigo-400 shadow-xs ring-1 ring-indigo-400'
                      : d.done
                      ? 'bg-white border-gray-200 shadow-xs hover:border-indigo-300'
                      : 'bg-white border-gray-200 shadow-xs hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full border ${
                        d.isToday
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : d.done
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-gray-100 text-gray-600 border-gray-200'
                      }`}
                    >
                      Day {d.day} {d.isToday ? '• TODAY' : ''}
                    </span>
                    {d.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Circle className="w-4 h-4 text-gray-300" />
                    )}
                  </div>

                  <h3 className="text-xs font-bold text-gray-900 leading-snug">{d.title}</h3>

                  <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-gray-100">
                    <span className="text-indigo-600 font-medium">{d.category}</span>
                    <span className="text-gray-400 flex items-center gap-1 hover:text-gray-700">
                      Start <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </div>
  );
};
