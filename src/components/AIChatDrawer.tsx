import { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  RotateCcw,
  Copy,
  Check,
  ArrowUpRight,
  Bot,
  MessageSquare,
} from 'lucide-react';
import {
  createWelcomeMessage,
  generateAIResponse,
  QUICK_PROMPTS,
  type ChatMessage,
} from '../data/aiEngine';

interface EscalatePayload {
  team: string;
  subject: string;
  description: string;
}

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
  pendingPrompt: { text: string; stamp: number } | null;
  onEscalate: (payload: EscalatePayload) => void;
}

function renderRichText(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export function AIChatDrawer({
  isOpen,
  onClose,
  onOpen,
  pendingPrompt,
  onEscalate,
}: AIChatDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const lastHandledStamp = useRef<number>(0);

  const sendMessage = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Real AI answer from the server; the built-in answer is used if it fails
    const backup = generateAIResponse(trimmed);
    const history = messages.slice(-6).map((m) => ({ sender: m.sender, text: m.text }));
    fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: trimmed, history }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data): ChatMessage =>
        data.text
          ? { ...backup, text: data.text, card: undefined, timestamp: `${backup.timestamp} · AI` }
          : backup
      )
      .catch(() => backup)
      .then((reply) => {
        setMessages((prev) => [...prev, reply]);
        setIsTyping(false);
      });
  };

  useEffect(() => {
    if (pendingPrompt && pendingPrompt.stamp !== lastHandledStamp.current) {
      lastHandledStamp.current = pendingPrompt.stamp;
      if (pendingPrompt.text.trim()) {
        sendMessage(pendingPrompt.text);
      }
    }
  }, [pendingPrompt]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping, isOpen]);

  const handleCopy = (msg: ChatMessage) => {
    const plain = msg.text.replace(/\*\*/g, '');
    navigator.clipboard?.writeText(plain).catch(() => {});
    setCopiedId(msg.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const resetChat = () => {
    setMessages([createWelcomeMessage()]);
    setIsTyping(false);
  };

  return (
    <>
      {/* Persistent Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={onOpen}
          aria-label="Open ESJEC Racing AI Assistant"
          className="fixed bottom-5 right-5 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-5 py-3.5 shadow-[0_12px_36px_rgba(200,255,46,0.28)] font-semibold text-sm transition-all hover:scale-[1.03] cursor-pointer"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#07090C] opacity-50" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#07090C]" />
          </span>
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Ask ESJEC AI</span>
          <span className="sm:hidden">AI Help</span>
        </button>
      )}

      {/* Slide-Over Chat Drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <aside
            className="w-full max-w-md h-full bg-[#0B0E14] border-l border-white/12 flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            aria-label="ESJEC Racing 24/7 AI Assistant"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/10 bg-[#07090C] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#C8FF2E] text-[#07090C] flex items-center justify-center shrink-0">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display font-bold text-base text-white leading-none">
                      ESJEC AI Copilot
                    </h3>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#C8FF2E]/15 text-[#C8FF2E] font-mono-spec text-[9px] uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E]" />
                      24/7 Live
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400 mt-0.5">
                    Specs · Pricing · Maintenance · Diagnostics
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={resetChat}
                  title="Reset conversation"
                  className="w-8 h-8 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Reset conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 rounded-full hover:bg-white/10 text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close AI chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Topic Rail */}
            <div className="px-4 py-2.5 border-b border-white/10 bg-[#090C10] flex gap-1.5 overflow-x-auto no-scrollbar">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendMessage(chip)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-white/5 hover:bg-[#C8FF2E] hover:text-[#07090C] border border-white/10 text-[11px] font-medium text-zinc-300 transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Messages Thread */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
              {messages.map((msg) => {
                const isAI = msg.sender === 'ai';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isAI ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[92%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isAI
                          ? 'bg-[#131822] border border-white/10 text-zinc-200 rounded-tl-sm'
                          : 'bg-[#C8FF2E] text-[#07090C] font-medium rounded-tr-sm'
                      }`}
                    >
                      <div className="whitespace-pre-line">{renderRichText(msg.text)}</div>

                      {/* Structured Data Card inside AI Bubble */}
                      {isAI && msg.card && (
                        <div className="mt-3 rounded-xl bg-[#07090C] border border-white/10 p-3 space-y-2">
                          <div className="font-mono-spec text-[10px] uppercase tracking-wider text-[#C8FF2E]">
                            {msg.card.title}
                          </div>
                          <div className="divide-y divide-white/8">
                            {msg.card.items.map((item) => (
                              <div
                                key={item.label}
                                className="py-1.5 flex items-start justify-between gap-3 text-xs"
                              >
                                <span className="text-zinc-400 shrink-0">{item.label}</span>
                                <span className="text-white font-mono-spec text-right">
                                  {item.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Direct Escalation CTA */}
                      {isAI && msg.escalateSuggested && (
                        <button
                          type="button"
                          onClick={() => {
                            onEscalate(msg.escalateSuggested!);
                            onClose();
                          }}
                          className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-white/10 hover:bg-[#C8FF2E] hover:text-[#07090C] border border-white/15 px-3 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                        >
                          Escalate to Support Form
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Timestamp & Copy */}
                    <div className="mt-1 px-1 flex items-center gap-2 text-[10px] font-mono-spec text-zinc-500">
                      <span>{msg.timestamp}</span>
                      {isAI && (
                        <button
                          type="button"
                          onClick={() => handleCopy(msg)}
                          className="hover:text-zinc-300 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <>
                              <Check className="w-3 h-3 text-[#C8FF2E]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              Copy
                            </>
                          )}
                        </button>
                      )}
                    </div>

                    {/* Follow-up Suggestion Pills */}
                    {isAI && msg.followUps && msg.id === messages[messages.length - 1]?.id && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {msg.followUps.map((f) => (
                          <button
                            key={f}
                            type="button"
                            onClick={() => sendMessage(f)}
                            className="px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/12 border border-white/12 text-[11px] text-zinc-300 transition-colors cursor-pointer"
                          >
                            {f}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-tl-sm bg-[#131822] border border-white/10 px-4 py-3 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] animate-bounce [animation-delay:-0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] animate-bounce [animation-delay:-0.1s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C8FF2E] animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-4 border-t border-white/10 bg-[#07090C]"
            >
              <div className="flex items-center gap-2 rounded-full bg-[#131822] border border-white/15 focus-within:border-[#C8FF2E] pl-4 pr-1.5 py-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about specs, price, maintenance..."
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] disabled:opacity-40 text-[#07090C] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-2 text-center font-mono-spec text-[10px] text-zinc-500">
                Powered by ESJEC Racing Knowledge Engine · Instant offline guidance
              </p>
            </form>
          </aside>
        </div>
      )}
    </>
  );
}

interface InlineAIConciergeProps {
  onOpenAI: (prompt?: string) => void;
}

export function InlineAIConcierge({ onOpenAI }: InlineAIConciergeProps) {
  const [quickInput, setQuickInput] = useState('');

  return (
    <div className="bg-[#0B0E14] border-y border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 md:py-12">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-[#C8FF2E] font-mono-spec text-[11px] uppercase tracking-[0.2em]">
              <Sparkles className="w-3.5 h-3.5" />
              24/7 AI Customer Experience
            </div>
            <h3 className="mt-1.5 font-display font-bold text-2xl text-white">
              Need an instant answer on specs, pricing, or troubleshooting?
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (quickInput.trim()) {
                  onOpenAI(quickInput.trim());
                  setQuickInput('');
                } else {
                  onOpenAI();
                }
              }}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="text"
                value={quickInput}
                onChange={(e) => setQuickInput(e.target.value)}
                placeholder="Ask anything — e.g. 'Compare range and price across trims'"
                className="flex-1 rounded-full bg-[#131822] border border-white/15 focus:border-[#C8FF2E] px-5 py-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#C8FF2E] hover:bg-[#D6FF5C] text-[#07090C] px-6 py-3 text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                <Sparkles className="w-4 h-4" />
                Ask ESJEC AI
              </button>
            </form>

            <div className="flex flex-wrap gap-2">
              {QUICK_PROMPTS.slice(0, 4).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onOpenAI(p)}
                  className="px-3 py-1 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 text-[11px] text-zinc-300 transition-colors cursor-pointer"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
