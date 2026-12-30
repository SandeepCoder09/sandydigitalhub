'use client';

import { useState, useRef, useEffect } from 'react';
import { Bot, Sparkles, X, Send, RefreshCw, ShieldAlert, BarChart3, ShoppingBag, Loader2, Minimize2, Maximize2, Trash2 } from 'lucide-react';
import { usePathname } from 'next/navigation';

interface Message {
  id: string;
  sender: 'sara' | 'admin';
  text: string;
  quickActions?: string[];
  timestamp: string;
}

export function SaraWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'sara',
      text: '🤖 **Hello Admin! I am SARA Ai, your AI Admin Copilot.**\n\nI can analyze store sales, check security firewall alerts, monitor traffic, and help you manage Sandy Digital Hub in real time. How can I help you today?',
      quickActions: [
        'Show today sales & order summary',
        'Check security firewall status',
        'What are top visited pages?'
      ],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (customQuery?: string) => {
    const queryText = (customQuery || input).trim();
    if (!queryText || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'admin',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customQuery) setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/admin/sara', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText }),
      });

      if (res.ok) {
        const data = await res.json();
        const saraMsg: Message = {
          id: (Date.now() + 1).toString(),
          sender: 'sara',
          text: data.reply || 'SARA Ai processed your request.',
          quickActions: data.quickActions || [],
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, saraMsg]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            sender: 'sara',
            text: '⚠️ Unable to connect to SARA Ai server. Please try again.',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          }
        ]);
      }
    } catch (error) {
      console.error('SARA Ai Agent error:', error);
    } finally {
      setLoading(false);
    }
  };

  // Only render SARA Ai widget inside Admin routes
  if (!pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-[90]">
      {/* Floating SARA Ai Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex cursor-pointer items-center justify-center rounded-full border border-[#8B5CF6]/55 bg-[#161422] px-4 py-3 text-white shadow-[0_18px_40px_-14px_rgba(124,58,237,0.75)] transition-all duration-300 hover:scale-105 hover:border-[#A78BFA] hover:bg-[#1e1b2d]"
          title="SARA Ai Admin Copilot"
        >
          <span className="relative z-10 flex items-center gap-2">
            <Bot size={20} className="text-[#C4B5FD]" />
            <span className="hidden pr-0.5 sdh-display text-xs font-bold text-white sm:inline-block">SARA Ai</span>
          </span>
          <span className="absolute -right-0.5 -top-0.5 z-20 h-3 w-3 rounded-full border-2 border-[#0b0a12] bg-emerald-400" />
        </button>
      )}

      {/* SARA Ai Assistant Chat Drawer */}
      {isOpen && (
        <div className="flex h-[580px] max-h-[82vh] w-[calc(100vw-2.5rem)] max-w-[400px] flex-col overflow-hidden rounded-3xl border border-[#8B5CF6]/35 bg-[#111019] text-[#F8F7FC] shadow-2xl animate-in fade-in slide-in-from-bottom-5">
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0b0a12] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/20 text-[#C4B5FD]">
                <Bot size={21} />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-[#0b0a12] bg-emerald-400" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="sdh-display text-sm font-bold text-white">SARA Ai</h3>
                  <span className="rounded-md border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 px-2 py-0.5 sdh-mono text-[9px] font-bold uppercase text-[#C4B5FD]">
                    Copilot
                  </span>
                </div>
                <p className="text-[10px] font-medium text-[#9B93AC]">Virtual Admin Assistant · Online</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages(messages.slice(0, 1))}
                className="cursor-pointer rounded-xl p-2 text-[#9B93AC] transition-colors hover:bg-white/10 hover:text-white"
                title="Clear Chat History"
              >
                <Trash2 size={16} />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="cursor-pointer rounded-xl p-2 text-[#9B93AC] transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close SARA Ai"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Quick Command Bar */}
          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-white/10 bg-[#161422] px-3 py-2 text-[11px]">
            <button
              type="button"
              onClick={() => handleSend('Show today sales & order summary')}
              className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-white/12 bg-[#0e0d16] px-2.5 py-1 font-semibold text-[#D8D3E4] transition-colors hover:border-[#8B5CF6] hover:text-white"
            >
              <ShoppingBag size={12} className="text-[#A78BFA]" /> Sales
            </button>
            <button
              type="button"
              onClick={() => handleSend('Check security firewall status')}
              className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-white/12 bg-[#0e0d16] px-2.5 py-1 font-semibold text-[#D8D3E4] transition-colors hover:border-[#8B5CF6] hover:text-white"
            >
              <ShieldAlert size={12} className="text-rose-400" /> Firewall
            </button>
            <button
              type="button"
              onClick={() => handleSend('What are top visited pages?')}
              className="flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-white/12 bg-[#0e0d16] px-2.5 py-1 font-semibold text-[#D8D3E4] transition-colors hover:border-[#8B5CF6] hover:text-white"
            >
              <BarChart3 size={12} className="text-emerald-400" /> Analytics
            </button>
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-[#0b0a12] p-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'admin' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] space-y-2 rounded-2xl p-3.5 text-xs leading-relaxed ${msg.sender === 'admin'
                    ? 'rounded-br-none bg-[#7C3AED] font-semibold text-white'
                    : 'rounded-bl-none border border-white/10 bg-[#161422] font-medium text-[#E4DEF2]'
                    }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {msg.quickActions && msg.quickActions.length > 0 && (
                    <div className="mt-2 flex flex-col gap-1.5 border-t border-white/10 pt-2">
                      <span className="sdh-mono text-[10px] font-bold uppercase text-[#9B93AC]">Suggested Follow-ups:</span>
                      {msg.quickActions.map((action, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSend(action)}
                          className="cursor-pointer rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 p-2 text-left text-[11px] font-semibold text-[#EDE7FF] transition-colors hover:bg-[#7C3AED]/40"
                        >
                          ⚡ {action}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span className="mt-1 px-1 sdh-mono text-[9px] text-[#7f7791]">{msg.timestamp}</span>
              </div>
            ))}

            {loading && (
              <div className="flex w-fit items-center gap-2 rounded-2xl border border-white/10 bg-[#161422] p-3 text-xs font-semibold text-[#D8D3E4]">
                <Loader2 size={15} className="animate-spin text-[#A78BFA]" />
                <span>SARA Ai is analyzing platform data...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input Bar */}
          <div className="border-t border-white/10 bg-[#111019] p-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SARA Ai about sales, users, firewall..."
                className="adm-input flex-1 px-3.5 py-2.5 text-xs font-medium text-white placeholder:text-[#7f7791]"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="shrink-0 cursor-pointer rounded-xl bg-[#7C3AED] p-2.5 text-white transition-all hover:bg-[#8B5CF6] disabled:opacity-50"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
