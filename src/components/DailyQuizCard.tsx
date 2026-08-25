import React, { useState, useEffect } from 'react';
import { 
  HelpCircle, 
  Clock, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  BookOpen, 
  Building2, 
  RotateCcw,
  Share2,
  ChevronDown,
  ChevronUp,
  Award,
  Layers,
  Code2,
  Database,
  Cpu
} from 'lucide-react';
import { DAILY_QUIZ_QUESTIONS, getDailyQuizForDate, DailyQuizQuestion } from '../data/dailyQuizData';

interface DailyQuizCardProps {
  onAskAICoach?: (questionText: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export const DailyQuizCard: React.FC<DailyQuizCardProps> = ({
  onAskAICoach,
  onNavigateTab
}) => {
  const [quizData, setQuizData] = useState(() => getDailyQuizForDate());
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showDeepDive, setShowDeepDive] = useState(false);
  const [streak, setStreak] = useState(3);
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number | null>(null);
  const [showArchive, setShowArchive] = useState(false);

  // Active question being displayed (either today's question or selected from archive)
  const currentQuestion: DailyQuizQuestion = activeQuestionIndex !== null 
    ? DAILY_QUIZ_QUESTIONS[activeQuestionIndex] 
    : quizData.question;

  const storageKey = `cracklab_daily_quiz_${currentQuestion.id}`;
  const streakStorageKey = 'cracklab_quiz_streak';

  // Load saved state on mount or when currentQuestion changes
  useEffect(() => {
    try {
      const savedStreak = localStorage.getItem(streakStorageKey);
      if (savedStreak) {
        setStreak(parseInt(savedStreak, 10));
      }

      const savedState = localStorage.getItem(storageKey);
      if (savedState) {
        const parsed = JSON.parse(savedState);
        setSelectedOption(parsed.selectedOption);
        setIsSubmitted(parsed.isSubmitted);
      } else {
        setSelectedOption(null);
        setIsSubmitted(false);
      }
    } catch (e) {
      console.warn('Could not read quiz state from storage', e);
    }
  }, [currentQuestion.id, storageKey]);

  // Countdown timer to midnight UTC (24-hour cycle)
  useEffect(() => {
    const updateCountdown = () => {
      const { secondsUntilNext } = getDailyQuizForDate();
      const hours = Math.floor(secondsUntilNext / 3600);
      const minutes = Math.floor((secondsUntilNext % 3600) / 60);
      const seconds = secondsUntilNext % 60;
      setTimeLeft(
        `${hours.toString().padStart(2, '0')}h ${minutes.toString().padStart(2, '0')}m ${seconds.toString().padStart(2, '0')}s`
      );
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = () => {
    if (!selectedOption || isSubmitted) return;
    setIsSubmitted(true);
    const isCorrect = selectedOption === currentQuestion.correctOptionId;

    if (isCorrect) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      localStorage.setItem(streakStorageKey, newStreak.toString());
    }

    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          selectedOption,
          isSubmitted: true,
          isCorrect,
          timestamp: Date.now(),
        })
      );
    } catch (e) {
      console.warn('Could not save quiz state', e);
    }
  };

  const handleResetForPractice = () => {
    setIsSubmitted(false);
    setSelectedOption(null);
    setShowDeepDive(false);
    localStorage.removeItem(storageKey);
  };

  const isCorrect = isSubmitted && selectedOption === currentQuestion.correctOptionId;
  const isIncorrect = isSubmitted && selectedOption !== currentQuestion.correctOptionId;

  // Category Icon helper
  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case 'System Design':
        return <Layers className="w-3.5 h-3.5 text-indigo-600" />;
      case 'DSA Concepts':
        return <Code2 className="w-3.5 h-3.5 text-emerald-600" />;
      case 'Database Internals':
        return <Database className="w-3.5 h-3.5 text-amber-600" />;
      case 'Concurrency & JS':
        return <Cpu className="w-3.5 h-3.5 text-sky-600" />;
      default:
        return <Sparkles className="w-3.5 h-3.5 text-indigo-600" />;
    }
  };

  return (
    <div id="daily-quiz-card" className="p-6 rounded-2xl bg-white border border-gray-200 space-y-5 shadow-xs relative overflow-hidden">
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <HelpCircle className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-1.5">
                <span>Daily 24-Hour Conceptual Quiz</span>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  New Every Day
                </span>
              </h2>
            </div>
            <p className="text-xs text-gray-500 mt-0.5">
              Reinforce high-yield System Design & DSA interview mental models
            </p>
          </div>
        </div>

        {/* Right side stats: Streak & Timer */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{streak} Day Streak</span>
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gray-50 border border-gray-200 text-gray-600 text-xs font-mono">
            <Clock className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[11px]">Next: {timeLeft || '24h'}</span>
          </div>
        </div>
      </div>

      {/* Meta tags (Category, Topic, Difficulty, Companies) */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-gray-100 text-gray-800 border border-gray-200">
            {getCategoryIcon(currentQuestion.category)}
            <span>{currentQuestion.category}</span>
          </span>

          <span className="text-[11px] font-medium text-gray-600 bg-gray-50 px-2.5 py-1 rounded-md border border-gray-200">
            {currentQuestion.topic}
          </span>

          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${
              currentQuestion.difficulty === 'Easy'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : currentQuestion.difficulty === 'Medium'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : 'bg-rose-50 text-rose-700 border-rose-200'
            }`}
          >
            {currentQuestion.difficulty}
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-gray-500">
          <Building2 className="w-3.5 h-3.5 text-gray-400" />
          <span>Asked by:</span>
          <div className="flex items-center gap-1 font-medium text-gray-700">
            {currentQuestion.companies.map((company, idx) => (
              <span key={idx} className="bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="p-4 rounded-xl bg-gray-50/80 border border-gray-200/80">
        <h3 className="text-sm font-semibold text-gray-900 leading-relaxed">
          {currentQuestion.question}
        </h3>
      </div>

      {/* Options List */}
      <div className="space-y-2.5">
        {currentQuestion.options.map((option) => {
          const isSelected = selectedOption === option.id;
          const isThisCorrect = option.id === currentQuestion.correctOptionId;

          let optionStyle = 'bg-white border-gray-200 hover:border-indigo-300 hover:bg-indigo-50/20 text-gray-800';

          if (isSubmitted) {
            if (isThisCorrect) {
              optionStyle = 'bg-emerald-50/80 border-emerald-400 text-emerald-950 font-medium shadow-xs';
            } else if (isSelected && !isThisCorrect) {
              optionStyle = 'bg-rose-50/80 border-rose-400 text-rose-950';
            } else {
              optionStyle = 'bg-gray-50 border-gray-200 text-gray-400 opacity-60';
            }
          } else if (isSelected) {
            optionStyle = 'bg-indigo-50/80 border-indigo-500 text-indigo-950 font-medium shadow-xs ring-1 ring-indigo-500/20';
          }

          return (
            <button
              key={option.id}
              onClick={() => {
                if (!isSubmitted) {
                  setSelectedOption(option.id);
                }
              }}
              disabled={isSubmitted}
              className={`w-full text-left p-3.5 rounded-xl border transition-all flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${optionStyle}`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                  isSubmitted && isThisCorrect
                    ? 'bg-emerald-600 text-white'
                    : isSubmitted && isSelected && !isThisCorrect
                    ? 'bg-rose-600 text-white'
                    : isSelected
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {isSubmitted && isThisCorrect ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : isSubmitted && isSelected && !isThisCorrect ? (
                  <XCircle className="w-4 h-4" />
                ) : (
                  option.id
                )}
              </div>

              <div className="text-xs leading-relaxed flex-1 pt-0.5">
                {option.text}
              </div>
            </button>
          );
        })}
      </div>

      {/* Action Buttons & Feedback */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          {!isSubmitted ? (
            <p className="text-[11px] text-gray-500">
              Select the best answer and verify your technical understanding.
            </p>
          ) : isCorrect ? (
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Correct! Streak updated & +50 Interview XP earned.</span>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-rose-700 font-semibold text-xs">
              <XCircle className="w-4 h-4 text-rose-600" />
              <span>Incorrect choice. Review the Staff-Level concept breakdown below.</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={!selectedOption}
              className={`px-5 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 shadow-xs cursor-pointer ${
                selectedOption
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
              }`}
            >
              <span>Submit Answer</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <>
              <button
                onClick={handleResetForPractice}
                className="px-3 py-2 rounded-xl text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 font-medium text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Reset this question to test yourself again"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>

              {onAskAICoach && (
                <button
                  onClick={() => onAskAICoach(`Can you explain the daily quiz concept: "${currentQuestion.question}" and why option ${currentQuestion.correctOptionId} is the correct answer?`)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 font-semibold text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Ask AI Coach</span>
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Detailed Technical Explanation on submission */}
      {isSubmitted && (
        <div className="mt-4 p-5 rounded-xl bg-gray-50 border border-gray-200 space-y-3.5 text-xs animate-in fade-in duration-300">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-gray-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span>Technical Concept Explanation</span>
            </h4>
            <button
              onClick={() => setShowDeepDive(!showDeepDive)}
              className="text-[11px] text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>{showDeepDive ? 'Hide Staff Deep-Dive' : 'View Staff Deep-Dive'}</span>
              {showDeepDive ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <p className="text-gray-700 leading-relaxed">
            {currentQuestion.explanation}
          </p>

          {showDeepDive && (
            <div className="pt-3 border-t border-gray-200/80 space-y-2.5 text-[11px]">
              <div className="p-3 rounded-lg bg-white border border-gray-200 space-y-1">
                <span className="font-bold text-indigo-900 block">💡 Key Interview Takeaway:</span>
                <p className="text-gray-600 leading-relaxed">{currentQuestion.deepDive.keyTakeaway}</p>
              </div>

              <div className="p-3 rounded-lg bg-white border border-gray-200 space-y-1">
                <span className="font-bold text-indigo-900 block">🎯 Interviewer Signal (L5/L6):</span>
                <p className="text-gray-600 leading-relaxed">{currentQuestion.deepDive.interviewerTip}</p>
              </div>

              {currentQuestion.deepDive.complexityOrTradeoff && (
                <div className="p-3 rounded-lg bg-white border border-gray-200 space-y-1">
                  <span className="font-bold text-indigo-900 block">⚡ Complexity / Trade-off Breakdown:</span>
                  <p className="text-gray-600 leading-relaxed">{currentQuestion.deepDive.complexityOrTradeoff}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Archive / Previous Questions Toggle */}
      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
        <button
          onClick={() => setShowArchive(!showArchive)}
          className="text-xs text-gray-500 hover:text-indigo-600 font-medium flex items-center gap-1.5 cursor-pointer"
        >
          <Award className="w-3.5 h-3.5 text-indigo-500" />
          <span>{showArchive ? 'Hide Daily Quiz Vault' : 'Browse All Daily Quiz Questions (Vault)'}</span>
        </button>

        {activeQuestionIndex !== null && (
          <button
            onClick={() => setActiveQuestionIndex(null)}
            className="text-[11px] text-indigo-600 hover:underline font-semibold cursor-pointer"
          >
            ← Return to Today's Question
          </button>
        )}
      </div>

      {/* Question Vault / Archive Drawer */}
      {showArchive && (
        <div className="p-4 rounded-xl bg-gray-50/90 border border-gray-200 space-y-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-gray-800">Practice Past Daily Trivia Questions:</span>
            <span className="text-[11px] text-gray-500 font-mono">{DAILY_QUIZ_QUESTIONS.length} Questions</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {DAILY_QUIZ_QUESTIONS.map((q, idx) => {
              const isCurrent = (activeQuestionIndex === idx) || (activeQuestionIndex === null && quizData.question.id === q.id);
              const qState = localStorage.getItem(`cracklab_daily_quiz_${q.id}`);
              const parsedState = qState ? JSON.parse(qState) : null;

              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setActiveQuestionIndex(idx);
                    setShowDeepDive(false);
                  }}
                  className={`text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between cursor-pointer ${
                    isCurrent
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold'
                      : 'bg-white hover:bg-gray-100 border-gray-200 text-gray-700'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate pr-2">
                    <span className="w-5 h-5 rounded-full bg-gray-100 text-[10px] flex items-center justify-center font-bold text-gray-600 shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate">{q.topic}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="text-[10px] text-gray-400 font-medium">{q.category.split(' ')[0]}</span>
                    {parsedState?.isSubmitted && (
                      <CheckCircle2 className={`w-3.5 h-3.5 ${parsedState.isCorrect ? 'text-emerald-600' : 'text-rose-500'}`} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
