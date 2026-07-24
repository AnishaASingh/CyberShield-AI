import { useState, useRef, useEffect } from 'react';
import { Send, ShieldCheck, User, Sparkles } from 'lucide-react';
import type { ChatMessage } from '@/lib/types';
import { askAssistant } from '@/lib/ai';

const suggestions = [
  'How do I spot a phishing email?',
  'What makes a strong password?',
  'How can I protect myself from UPI fraud?',
  'What is ransomware and how do I prevent it?',
];

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Hi! I'm your CyberShield AI Assistant. Ask me anything about cybersecurity — phishing, passwords, OTP and UPI scams, ransomware, identity theft, and more.",
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    const history = [...messages, userMsg].map((m) => ({ role: m.role, content: m.content }));
    const answer = await askAssistant(trimmed, history);

    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now()}`, role: 'assistant', content: answer, timestamp: Date.now() },
    ]);
    setLoading(false);
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-4 md:px-8 py-6" ref={scrollRef}>
        <div className="max-w-3xl mx-auto space-y-6">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 animate-fade-up ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-primary to-cyber-accent flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-cyber-bg" strokeWidth={2.5} />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-br from-cyber-primary to-cyber-accent text-cyber-bg font-medium'
                    : 'cyber-card text-slate-200'
                }`}
              >
                {msg.content}
              </div>
              {msg.role === 'user' && (
                <div className="w-9 h-9 rounded-lg bg-cyber-surface-2 border border-cyber-border flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-slate-400" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 animate-fade-in">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyber-primary to-cyber-accent flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-cyber-bg" strokeWidth={2.5} />
              </div>
              <div className="cyber-card rounded-2xl px-5 py-4 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyber-primary typing-dot" style={{ animationDelay: '0s' }} />
                <span className="w-2 h-2 rounded-full bg-cyber-primary typing-dot" style={{ animationDelay: '0.2s' }} />
                <span className="w-2 h-2 rounded-full bg-cyber-primary typing-dot" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}

          {messages.length <= 1 && !loading && (
            <div className="pt-4">
              <p className="text-xs text-slate-500 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyber-primary" />
                Try asking:
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="cyber-card text-left px-4 py-3 text-sm text-slate-300 hover:text-cyber-primary"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-cyber-border px-4 md:px-8 py-4">
        <div className="max-w-3xl mx-auto">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a cybersecurity question..."
              className="cyber-input flex-1 px-5 py-3.5 text-sm"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="cyber-btn-primary px-6 py-3.5 flex items-center gap-2 text-sm"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
          <p className="text-xs text-slate-600 mt-2 text-center">
            AI guidance for educational purposes only. Always verify critical security decisions.
          </p>
        </div>
      </div>
    </div>
  );
}
