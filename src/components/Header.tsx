import React from 'react';
import { 
  Terminal, 
  FileText, 
  Cpu, 
  Database, 
  Flame, 
  Zap, 
  Target, 
  Search, 
  Bot, 
  Layers, 
  Mic, 
  Calendar, 
  User, 
  CheckCircle2,
  Code2,
  Sparkles
} from 'lucide-react';
import { UserProfile } from '../types';

interface HeaderProps {
  activeTab?: string;
  currentTab?: string;
  onSelectTab?: (tab: string) => void;
  setCurrentTab?: (tab: string) => void;
  userProfile: UserProfile;
  onOpenSearch: () => void;
  onOpenAICoach?: () => void;
  onToggleCoach?: () => void;
  onOpenOnboarding: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  currentTab,
  onSelectTab,
  setCurrentTab,
  userProfile,
  onOpenSearch,
  onOpenAICoach,
  onToggleCoach,
  onOpenOnboarding,
}) => {
  const selectedTab = activeTab || currentTab || 'dashboard';
  const handleTabChange = onSelectTab || setCurrentTab || (() => {});
  const handleCoachToggle = onOpenAICoach || onToggleCoach || (() => {});

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Zap },
    { id: 'problems', label: 'Practice', icon: Code2 },
    { id: 'compiler', label: 'DSA IDE', icon: Terminal },
    { id: 'resume', label: 'Resume & JD Match', icon: FileText, highlight: true },
    { id: 'system-design', label: 'System Design', icon: Layers },
    { id: 'sql', label: 'SQL Lab', icon: Database },
    { id: 'masterclass', label: 'JS & React Core', icon: Cpu },
    { id: 'mock-interview', label: 'AI Mock Round', icon: Mic },
    { id: 'study-plan', label: '30-Day Plan', icon: Calendar },
    { id: 'profile', label: 'Charles Modi', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-gray-200 text-gray-900 shadow-xs">
      <div className="max-w-[1700px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
        {/* Left: Brand Logo & Target Goal */}
        <div className="flex items-center gap-3 shrink-0">
          <button 
            onClick={() => handleTabChange('dashboard')}
            className="flex items-center gap-2.5 group text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-sm group-hover:bg-indigo-700 transition-colors">
              <Terminal className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold tracking-tight text-gray-900 text-base">CrackLab</span>
                <span className="text-[10px] font-semibold uppercase px-1.5 py-0.2 rounded bg-indigo-50 text-indigo-600 border border-indigo-100">PRO</span>
              </div>
            </div>
          </button>

          <button 
            onClick={onOpenOnboarding}
            className="hidden xl:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-xs text-gray-700 transition-colors"
            title="Update Target Goal"
          >
            <Target className="w-3.5 h-3.5 text-indigo-600" />
            <span className="truncate max-w-[160px] font-medium">{userProfile.targetRole}</span>
            <span className="text-[10px] text-gray-400">({userProfile.targetCompanies[0] || 'FAANG'})</span>
          </button>
        </div>

        {/* Center: Scrollable Main Navigation */}
        <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1 text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = selectedTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleTabChange(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition-all cursor-pointer relative ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600 border border-indigo-200/80 font-semibold shadow-2xs'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-gray-500'}`} />
                <span>{item.label}</span>
                {item.highlight && !isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Search, Stats & Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Quick Search */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-gray-100 hover:bg-gray-200/70 border border-gray-200 text-xs text-gray-600 hover:text-gray-900 transition-colors"
          >
            <Search className="w-3.5 h-3.5 text-gray-500" />
            <span className="hidden md:inline font-medium">Search (⌘K)</span>
          </button>

          {/* Gamification Stats */}
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs">
            <div className="flex items-center gap-1 text-amber-600 font-semibold" title="Daily Streak">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{userProfile.streakDays}d</span>
            </div>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-1 text-indigo-600 font-medium" title="XP Points">
              <Zap className="w-3.5 h-3.5 fill-indigo-600 text-indigo-600" />
              <span>{userProfile.xpPoints || userProfile.xp || 3450} XP</span>
            </div>
            <span className="text-gray-300">|</span>
            <div className="flex items-center gap-1 text-emerald-600 font-medium" title="Interview Readiness Score">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{userProfile.readinessScore}%</span>
            </div>
          </div>

          {/* AI Coach Floating Drawer Toggle */}
          <button
            onClick={handleCoachToggle}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm transition-all cursor-pointer"
          >
            <Bot className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">Ask Coach</span>
            <Sparkles className="w-3 h-3 text-indigo-200" />
          </button>
        </div>
      </div>
    </header>
  );
};
