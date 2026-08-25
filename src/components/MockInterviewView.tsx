import React, { useState, useEffect } from 'react';
import { Mic, Send, Bot, User, Clock, Award, Sparkles, AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Message {
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
}

export const MockInterviewView: React.FC = () => {
  const [roundType, setRoundType] = useState<'DSA' | 'System Design' | 'Behavioral'>('DSA');
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'ai',
      text: "Hello Charles! I'm your interviewer today for the Senior Full Stack / Distributed Systems position at Google. We'll spend the next 45 minutes on algorithmic problem solving and system scalability. To kick things off, could you walk me through your high-level approach to designing an LRU Cache with true O(1) get and put operations?",
      timestamp: '10:00 AM',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(45 * 60);
  const [evaluation, setEvaluation] = useState<any>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((p) => Math.max(0, p - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMsg: Message = {
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/mock-interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roundType,
          company: 'Google',
          conversationHistory: newHistory.map((m) => ({
            role: m.sender === 'ai' ? 'assistant' : 'user',
            content: m.text,
          })),
        }),
      });

      const data = await response.json();

      const aiMsg: Message = {
        sender: 'ai',
        text: data.interviewerResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, aiMsg]);

      if (data.evaluationReport) {
        setEvaluation(data.evaluationReport);
        if (data.evaluationReport.hiringDecision === 'STRONG HIRE' || data.evaluationReport.hiringDecision === 'HIRE') {
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        }
      }
    } catch (err) {
      console.error('Error in mock interview:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-[1700px] mx-auto px-4 sm:px-6 py-6 text-gray-900 space-y-5">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl bg-white border border-gray-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900 flex items-center gap-2">
              Google / Tier-1 AI Mock Interview Round
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">
              Interactive conversational interview simulation with dynamic follow-up probing and final hiring rubric.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Round Selector */}
          <div className="flex items-center p-1 rounded-lg bg-gray-100 border border-gray-200 text-xs">
            {(['DSA', 'System Design', 'Behavioral'] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRoundType(r)}
                className={`px-3 py-1 rounded-md font-medium transition-colors ${
                  roundType === r ? 'bg-white text-indigo-700 shadow-2xs font-semibold' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-50 border border-gray-200 text-xs font-mono font-semibold text-indigo-700">
            <Clock className="w-3.5 h-3.5 text-indigo-600" />
            <span>{formatTime(secondsRemaining)}</span>
          </div>
        </div>
      </div>

      {/* Main Conversation & Evaluation Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Chat Messages */}
        <div className={`${evaluation ? 'lg:col-span-8' : 'lg:col-span-12'} flex flex-col h-[600px] rounded-xl bg-white border border-gray-200 shadow-xs overflow-hidden`}>
          {/* Messages Feed */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${
                  m.sender === 'user' ? 'flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    m.sender === 'ai'
                      ? 'bg-indigo-50 text-indigo-600 border-indigo-200 shadow-2xs'
                      : 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-2xs'
                  }`}
                >
                  {m.sender === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>

                <div
                  className={`p-4 rounded-xl max-w-[80%] leading-relaxed border ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                      : 'bg-gray-50 text-gray-800 border-gray-200 shadow-2xs'
                  }`}
                >
                  <div className={`flex items-center justify-between gap-4 mb-1.5 text-[10px] ${
                    m.sender === 'user' ? 'text-indigo-100' : 'text-gray-400'
                  }`}>
                    <span className="font-semibold">
                      {m.sender === 'ai' ? 'Staff Interviewer' : 'Charles (Candidate)'}
                    </span>
                    <span>{m.timestamp}</span>
                  </div>
                  <p className="whitespace-pre-line text-xs">{m.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex items-center gap-2 text-gray-500 text-xs italic pl-11">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
                <span>Interviewer is evaluating your response and preparing follow-up...</span>
              </div>
            )}
          </div>

          {/* Input Box */}
          <div className="p-3.5 bg-gray-50 border-t border-gray-200 flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your explanation, trade-off analysis, or clarifying question..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              className="flex-1 bg-white border border-gray-200 rounded-lg px-4 py-2.5 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 shadow-2xs"
            />
            <button
              onClick={handleSendMessage}
              disabled={isLoading || !inputText.trim()}
              className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs flex items-center gap-1.5 transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Answer</span>
            </button>
          </div>
        </div>

        {/* Live Evaluation Report (when available) */}
        {evaluation && (
          <div className="lg:col-span-4 p-5 rounded-xl bg-white border border-gray-200 shadow-xs space-y-4 text-xs overflow-y-auto max-h-[600px]">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <span className="font-bold text-gray-900 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-600" /> Hiring Rubric Decision
              </span>
              <span
                className={`font-mono font-bold px-2.5 py-0.5 rounded-full text-[11px] border ${
                  evaluation.hiringDecision?.includes('HIRE')
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                {evaluation.hiringDecision}
              </span>
            </div>

            <div className="space-y-3">
              <div className="text-gray-700 leading-relaxed bg-gray-50 p-3 rounded-lg border border-gray-200">{evaluation.summary}</div>

              <div>
                <span className="text-[11px] text-emerald-700 font-semibold">Demonstrated Strengths:</span>
                <ul className="list-disc list-inside text-gray-600 text-[11px] space-y-1 mt-1">
                  {evaluation.strengths?.map((s: string, idx: number) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-[11px] text-rose-700 font-semibold">Areas for Improvement:</span>
                <ul className="list-disc list-inside text-gray-600 text-[11px] space-y-1 mt-1">
                  {evaluation.improvements?.map((i: string, idx: number) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
