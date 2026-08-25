import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { DashboardView } from './components/DashboardView';
import { ProblemListView } from './components/ProblemListView';
import { ProblemSolvingView } from './components/ProblemSolvingView';
import { ResumeArchitectView } from './components/ResumeArchitectView';
import { SystemDesignLabView } from './components/SystemDesignLabView';
import { SQLLabView } from './components/SQLLabView';
import { MasterclassView } from './components/MasterclassView';
import { MockInterviewView } from './components/MockInterviewView';
import { StudyPlanView } from './components/StudyPlanView';
import { CharlesProfileView } from './components/CharlesProfileView';
import { AICoachDrawer } from './components/AICoachDrawer';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { OnboardingModal } from './components/OnboardingModal';
import { UserProfile, Problem } from './types';
import { getAll1000Problems } from './data/questions';
import { Bot, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [solvedProblemIds, setSolvedProblemIds] = useState<number[]>([1, 15, 3]);
  const [isAICoachOpen, setIsAICoachOpen] = useState<boolean>(false);
  const [aiCoachInitialPrompt, setAiCoachInitialPrompt] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(false);

  const [userProfile, setUserProfile] = useState<UserProfile>({
    name: 'Charles Modi',
    targetRole: 'Senior Full Stack / Distributed Systems Engineer',
    targetCompanies: ['Google', 'Meta', 'Amazon', 'Apple'],
    streakDays: 12,
    xpPoints: 3450,
    readinessScore: 78,
    solvedCount: {
      easy: 8,
      medium: 5,
      hard: 1,
    },
  });

  // Listen for global keyboard shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSelectProblem = (problem: Problem) => {
    setSelectedProblem(problem);
    setActiveTab('compiler');
  };

  const handleProblemSolved = (problemId: number) => {
    if (!solvedProblemIds.includes(problemId)) {
      setSolvedProblemIds((prev) => [...prev, problemId]);
      setUserProfile((prev) => ({
        ...prev,
        xpPoints: prev.xpPoints + 150,
        readinessScore: Math.min(100, prev.readinessScore + 2),
      }));
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-900 flex flex-col font-sans selection:bg-indigo-500/20 selection:text-indigo-900">
      {/* Top Universal Navbar */}
      <Header
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'problems') {
            setSelectedProblem(null);
          }
          setActiveTab(tab);
        }}
        userProfile={userProfile}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenAICoach={() => setIsAICoachOpen(true)}
        onOpenOnboarding={() => setIsOnboardingOpen(true)}
      />

      {/* Main Viewport Container */}
      <main className={`flex-1 w-full ${activeTab === 'compiler' ? 'h-[calc(100vh-3.5rem)] overflow-hidden pb-0' : 'pb-16'}`}>
        {activeTab === 'dashboard' && (
          <DashboardView
            userProfile={userProfile}
            onNavigateTab={setActiveTab}
            onSelectProblem={handleSelectProblem}
            solvedProblemIds={solvedProblemIds}
            onOpenAICoach={(prompt) => {
              setAiCoachInitialPrompt(prompt);
              setIsAICoachOpen(true);
            }}
          />
        )}

        {activeTab === 'problems' && (
          <ProblemListView
            onSelectProblem={handleSelectProblem}
            solvedProblemIds={solvedProblemIds}
          />
        )}

        {activeTab === 'compiler' && (
          <ProblemSolvingView
            problem={selectedProblem || getAll1000Problems()[0]}
            userProfile={userProfile}
            onBack={() => setActiveTab('problems')}
            onProblemSolved={handleProblemSolved}
            onOpenAICoach={(prompt) => {
              setAiCoachInitialPrompt(prompt);
              setIsAICoachOpen(true);
            }}
          />
        )}

        {activeTab === 'resume' && <ResumeArchitectView />}

        {activeTab === 'system-design' && <SystemDesignLabView />}

        {activeTab === 'sql' && <SQLLabView />}

        {activeTab === 'masterclass' && <MasterclassView />}

        {activeTab === 'mock-interview' && <MockInterviewView />}

        {activeTab === 'study-plan' && (
          <StudyPlanView onSelectProblem={handleSelectProblem} />
        )}

        {activeTab === 'profile' && (
          <CharlesProfileView onNavigateTab={setActiveTab} />
        )}
      </main>

      {/* Floating AI Coach Trigger Button (Bottom Right) */}
      <button
        onClick={() => setIsAICoachOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xl shadow-indigo-500/20 transition-all hover:scale-105 cursor-pointer border border-indigo-400/30"
      >
        <Bot className="w-4 h-4 text-white" />
        <span className="hidden sm:inline">Ask AI Coach</span>
        <Sparkles className="w-3.5 h-3.5 text-indigo-200" />
      </button>

      {/* AI Coach Socratic Drawer */}
      <AICoachDrawer
        isOpen={isAICoachOpen}
        onClose={() => {
          setIsAICoachOpen(false);
          setAiCoachInitialPrompt(undefined);
        }}
        initialPrompt={aiCoachInitialPrompt}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsAICoachOpen(false);
          setAiCoachInitialPrompt(undefined);
        }}
      />

      {/* Cmd+K Quick Search Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProblem={handleSelectProblem}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsSearchOpen(false);
        }}
      />

      {/* Guided 6-Step Onboarding Modal */}
      <OnboardingModal
        isOpen={isOnboardingOpen}
        onClose={() => setIsOnboardingOpen(false)}
        onNavigateTab={(tab) => {
          setActiveTab(tab);
          setIsOnboardingOpen(false);
        }}
      />
    </div>
  );
}
