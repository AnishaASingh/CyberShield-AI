import { useState } from 'react';
import { Menu, ShieldCheck } from 'lucide-react';
import Sidebar from '@/components/Sidebar';
import Chatbot from '@/components/Chatbot';
import PhishingAnalyzer from '@/components/PhishingAnalyzer';
import PasswordChecker from '@/components/PasswordChecker';
import SafetyTips from '@/components/SafetyTips';
import ScamAwareness from '@/components/ScamAwareness';
import About from '@/components/About';
import type { View } from '@/lib/types';

export default function App() {
  const [view, setView] = useState<View>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-cyber-bg grid-bg overflow-hidden">
      <Sidebar
        view={view}
        onNavigate={setView}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-cyber-border bg-cyber-surface">
          <button onClick={() => setSidebarOpen(true)} className="text-slate-300 hover:text-white">
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyber-primary" />
            <span className="font-bold text-white text-sm">CyberShield AI</span>
          </div>
          <div className="w-6" />
        </header>

        <main className="flex-1 min-h-0">
          {view === 'chat' && <Chatbot />}
          {view === 'phishing' && <PhishingAnalyzer />}
          {view === 'password' && <PasswordChecker />}
          {view === 'tips' && <SafetyTips />}
          {view === 'scams' && <ScamAwareness />}
          {view === 'about' && <About />}
        </main>
      </div>
    </div>
  );
}
