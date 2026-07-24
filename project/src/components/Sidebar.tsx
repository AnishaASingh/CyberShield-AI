import { ShieldCheck, MessageSquareText, FileSearch, KeyRound, Lightbulb, AlertTriangle, Info, X } from 'lucide-react';
import type { View } from '@/lib/types';

interface SidebarProps {
  view: View;
  onNavigate: (view: View) => void;
  isOpen: boolean;
  onClose: () => void;
}

const navItems: { id: View; label: string; icon: typeof ShieldCheck }[] = [
  { id: 'chat', label: 'AI Assistant', icon: MessageSquareText },
  { id: 'phishing', label: 'Phishing Analyzer', icon: FileSearch },
  { id: 'password', label: 'Password Checker', icon: KeyRound },
  { id: 'tips', label: 'Safety Tips', icon: Lightbulb },
  { id: 'scams', label: 'Scam Awareness', icon: AlertTriangle },
  { id: 'about', label: 'About', icon: Info },
];

export default function Sidebar({ view, onNavigate, isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:static top-0 left-0 h-full w-72 bg-cyber-surface border-r border-cyber-border z-40 flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-6 border-b border-cyber-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-primary to-cyber-accent flex items-center justify-center animate-pulse-glow">
              <ShieldCheck className="w-6 h-6 text-cyber-bg" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-bold text-white text-base leading-tight">CyberShield</h1>
              <p className="text-xs text-cyber-primary">AI Assistant</p>
            </div>
          </div>
          <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyber-primary/20 to-cyber-accent/10 text-cyber-primary border border-cyber-primary/30'
                    : 'text-slate-400 hover:text-white hover:bg-cyber-surface-2'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-6 py-4 border-t border-cyber-border">
          <p className="text-xs text-slate-500 leading-relaxed">
            Built for IBM SkillsBuild. Educational use only — not a substitute for professional security advice.
          </p>
        </div>
      </aside>
    </>
  );
}
