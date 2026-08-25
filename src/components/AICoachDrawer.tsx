import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  User, 
  Lightbulb, 
  Code2, 
  Layers, 
  FileText, 
  Trash2, 
  Copy, 
  Check, 
  Terminal,
  HelpCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';

interface AICoachDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
  initialPrompt?: string;
}

export const AICoachDrawer: React.FC<AICoachDrawerProps> = ({ isOpen, onClose, onNavigateTab, initialPrompt }) => {
  const [messages, setMessages] = useState<Array<{ sender: 'ai' | 'user'; text: string; timestamp?: string }>>([
    {
      sender: 'ai',
      text: "👋 Hey Charles! I'm your CrackLab AI Senior Engineering Coach. Need a Level 1 hint on a tricky LeetCode problem, advice on explaining Redis caching in System Design, or want me to tailor your resume projects for Google? Ask me anything!",
      timestamp: 'Just now',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<'all' | 'dsa' | 'sysdesign' | 'resume'>('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasHandledInitialPrompt = useRef<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen && initialPrompt && hasHandledInitialPrompt.current !== initialPrompt) {
      hasHandledInitialPrompt.current = initialPrompt;
      handleSend(initialPrompt);
    }
  }, [isOpen, initialPrompt]);

  if (!isOpen) return null;

  const quickPromptsByCat = {
    all: [
      'How do I explain LRU Cache DLL vs Map in a live interview?',
      'What are the best metrics to include on an ATS resume for Google?',
      'Explain the JavaScript Event Loop & Microtasks in 2 sentences.',
      'Give me a System Design trade-off analysis for Cassandra vs PostgreSQL.',
    ],
    dsa: [
      'How do I identify when to use Two Pointers vs Sliding Window?',
      'What is the standard template for Monotonic Stack problems?',
      'Explain Tarjan algorithm vs Kosaraju for strongly connected components.',
      'Give me a Level 1 intuition hint for Trapping Rain Water.',
    ],
    sysdesign: [
      'How to design a Distributed Rate Limiter with Redis Lua scripts?',
      'Compare WebSockets vs SSE vs Long-Polling with trade-offs.',
      'Explain Consistency vs Availability in CAP theorem for DynamoDB.',
      'How to avoid cache stampede / thundering herd problem?',
    ],
    resume: [
      'Rewrite my project bullet points using the Google X-Y-Z formula.',
      'What keywords will boost my ATS score for Senior Distributed Systems roles?',
      'How should I highlight concurrency & latency optimizations on my resume?',
      'What metrics impress FAANG hiring managers the most?',
    ],
  };

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim() || isLoading) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = { sender: 'user' as const, text, timestamp: timeStr };
    const updatedHistory = [...messages, userMsg];
    setMessages(updatedHistory);
    if (!textToSend) setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/gemini/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userPrompt: text,
          conversationHistory: updatedHistory,
          userContext: {
            name: 'Charles Modi',
            targetRole: 'Senior Full Stack / Distributed Systems Engineer',
            targetCompany: 'Google / Meta / Big Tech',
          },
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}`);
      }

      const data = await response.json();
      const aiReply = data.reply || data.advice || data.text || 'I am ready to help you prepare!';
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: aiReply, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
    } catch (err: any) {
      console.error('Error in AI Coach:', err);
      // Helpful error recovery message
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `### ⚠️ Connection Notice\nUnable to reach the AI coaching service directly right now. Please verify your connection or try again in a moment.\n\n*Question asked:* "${text}"`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        sender: 'ai',
        text: "👋 Chat refreshed. What technical concept, LeetCode question, or System Design topic would you like to master next?",
        timestamp: 'Just now',
      },
    ]);
  };

  // Helper to format basic markdown-like syntax (bolding, code blocks, lists)
  const renderFormattedText = (rawText: string) => {
    const lines = rawText.split('\n');
    return (
      <div className="space-y-1.5 leading-relaxed">
        {lines.map((line, lIdx) => {
          // Headers
          if (line.startsWith('### ')) {
            return (
              <h3 key={lIdx} className="text-xs font-bold text-gray-900 mt-2 mb-1 border-b border-gray-200 pb-0.5">
                {line.replace('### ', '')}
              </h3>
            );
          }
          if (line.startsWith('## ')) {
            return (
              <h2 key={lIdx} className="text-sm font-bold text-gray-900 mt-2 mb-1">
                {line.replace('## ', '')}
              </h2>
            );
          }
          // Bullet points
          if (line.startsWith('• ') || line.startsWith('- ') || line.startsWith('* ')) {
            const content = line.replace(/^[•\-\*]\s+/, '');
            return (
              <div key={lIdx} className="flex items-start gap-1.5 pl-1.5">
                <span className="text-indigo-600 font-bold">•</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineCode(content) }} />
              </div>
            );
          }
          // Numbered lists
          if (/^\d+\.\s+/.test(line)) {
            const num = line.match(/^(\d+\.)\s+/)?.[1];
            const content = line.replace(/^\d+\.\s+/, '');
            return (
              <div key={lIdx} className="flex items-start gap-1.5 pl-1.5">
                <span className="text-indigo-600 font-bold font-mono text-[11px]">{num}</span>
                <span dangerouslySetInnerHTML={{ __html: formatInlineCode(content) }} />
              </div>
            );
          }
          if (!line.trim()) {
            return <div key={lIdx} className="h-1" />;
          }
          return (
            <p key={lIdx} dangerouslySetInnerHTML={{ __html: formatInlineCode(line) }} />
          );
        })}
      </div>
    );
  };

  const formatInlineCode = (str: string) => {
    // Bold: **text**
    let formatted = str.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>');
    // Inline code: `code`
    formatted = formatted.replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-gray-200/70 text-indigo-700 font-mono text-[11px]">$1</code>');
    return formatted;
  };

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:w-[460px] bg-white border-l border-gray-200 shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="p-3.5 bg-white border-b border-gray-200 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-xs font-bold text-gray-900 flex items-center gap-1.5">
              CrackLab AI Mentor <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            </h2>
            <p className="text-[10px] text-gray-500">FAANG Socratic Interview Coach</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleClearHistory}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
            title="Clear Chat History"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-700 transition-colors"
            title="Close Drawer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-1 px-3 py-1.5 bg-gray-50 border-b border-gray-200 overflow-x-auto text-[11px]">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
            activeCategory === 'all' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-600 hover:bg-gray-200/70'
          }`}
        >
          Featured
        </button>
        <button
          onClick={() => setActiveCategory('dsa')}
          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
            activeCategory === 'dsa' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-600 hover:bg-gray-200/70'
          }`}
        >
          DSA & LeetCode
        </button>
        <button
          onClick={() => setActiveCategory('sysdesign')}
          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
            activeCategory === 'sysdesign' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-600 hover:bg-gray-200/70'
          }`}
        >
          System Design
        </button>
        <button
          onClick={() => setActiveCategory('resume')}
          className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap ${
            activeCategory === 'resume' ? 'bg-indigo-600 text-white font-semibold' : 'text-gray-600 hover:bg-gray-200/70'
          }`}
        >
          ATS Resume
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 text-xs select-text">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-2.5 ${
              m.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 border ${
                m.sender === 'ai'
                  ? 'bg-indigo-50 text-indigo-600 border-indigo-200 shadow-2xs'
                  : 'bg-emerald-50 text-emerald-600 border-emerald-200 shadow-2xs'
              }`}
            >
              {m.sender === 'ai' ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
            </div>
            <div
              className={`p-3 rounded-xl max-w-[86%] border relative group ${
                m.sender === 'user'
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                  : 'bg-gray-50 text-gray-800 border-gray-200 shadow-2xs'
              }`}
            >
              {m.sender === 'ai' ? renderFormattedText(m.text) : <p className="whitespace-pre-line leading-relaxed">{m.text}</p>}
              
              {/* Copy message button */}
              {m.sender === 'ai' && (
                <button
                  onClick={() => handleCopyText(m.text, idx)}
                  className="absolute top-2 right-2 p-1 rounded bg-white/80 hover:bg-white text-gray-400 hover:text-gray-700 opacity-0 group-hover:opacity-100 transition-opacity border border-gray-200 shadow-2xs"
                  title="Copy response"
                >
                  {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                </button>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-gray-500 text-xs italic pl-8 py-1">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600 animate-spin" />
            <span>AI Mentor is crafting guidance...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts Carousel */}
      <div className="p-2.5 bg-gray-50 border-t border-gray-200 space-y-1.5">
        <span className="text-[10px] text-gray-500 uppercase font-semibold">Suggested Questions:</span>
        <div className="flex flex-col gap-1 max-h-24 overflow-y-auto">
          {quickPromptsByCat[activeCategory].map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qp)}
              className="text-left text-[11px] p-1.5 rounded-lg bg-white hover:bg-indigo-50 text-gray-700 hover:text-indigo-700 border border-gray-200 hover:border-indigo-200 truncate transition-colors shadow-2xs"
            >
              💡 {qp}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
        <input
          type="text"
          placeholder="Ask AI Mentor for hints, system design, or resume advice..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2 text-xs text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 shadow-2xs"
        />
        <button
          onClick={() => handleSend()}
          disabled={isLoading || !inputText.trim()}
          className="p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors disabled:opacity-50 cursor-pointer shadow-xs"
          title="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

