import { ShieldCheck, Code2, Server, Lock, Cpu, Database, Github, ExternalLink } from 'lucide-react';

export default function About() {
  const techStack = [
    { icon: Code2, name: 'React + TypeScript', desc: 'Component-based UI with type safety' },
    { icon: Server, name: 'Supabase Edge Functions', desc: 'Serverless backend (Deno runtime)' },
    { icon: Cpu, name: 'AI / LLM Integration', desc: 'OpenAI GPT or IBM Granite API ready' },
    { icon: Database, name: 'Supabase', desc: 'Postgres, auth, and edge functions' },
    { icon: Lock, name: 'RLS Security', desc: 'Row-level security policies' },
    { icon: ShieldCheck, name: 'Tailwind CSS', desc: 'Responsive, modern styling' },
  ];

  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-fade-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyber-primary to-cyber-accent flex items-center justify-center animate-pulse-glow">
              <ShieldCheck className="w-7 h-7 text-cyber-bg" strokeWidth={2.5} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">About CyberShield AI Assistant</h2>
              <p className="text-sm text-cyber-primary">AI-powered cybersecurity awareness platform</p>
            </div>
          </div>
        </div>

        <div className="cyber-card p-6 mb-6 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <h3 className="text-base font-semibold text-white mb-3">Purpose</h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            CyberShield AI Assistant is an educational cybersecurity awareness platform built as part of the
            IBM SkillsBuild program. It empowers everyday users to understand and defend against common cyber
            threats — phishing, identity theft, UPI and OTP fraud, ransomware, and more.
          </p>
          <p className="text-sm text-slate-300 leading-relaxed">
            The platform combines an AI chatbot, a phishing message analyzer, a password strength checker,
            curated safety tips, and a scam awareness guide into a single, accessible interface. The goal is
            to make cybersecurity knowledge approachable, actionable, and available to everyone.
          </p>
        </div>

        <div className="cyber-card p-6 mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <h3 className="text-base font-semibold text-white mb-4">Technologies Used</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {techStack.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.name} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-cyber-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-cyber-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="cyber-card p-6 mb-6 animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <h3 className="text-base font-semibold text-white mb-3">Features</h3>
          <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-slate-300">
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> AI Cybersecurity Chatbot</li>
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> Phishing Message Analyzer</li>
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> Password Strength Checker</li>
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> Categorized Safety Tips</li>
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> Scam Awareness Guide</li>
            <li className="flex gap-2.5"><ShieldCheck className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" /> Fully Responsive Design</li>
          </ul>
        </div>

        <div className="cyber-card p-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-base font-semibold text-white mb-3">Deployment</h3>
          <p className="text-sm text-slate-300 leading-relaxed mb-4">
            The application is containerized with Docker and ready for deployment on AWS App Runner. API keys
            are managed via environment variables for security.
          </p>
          <div className="flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface-2 border border-cyber-border text-xs text-slate-300">
              <Github className="w-4 h-4" /> GitHub Version Control
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-surface-2 border border-cyber-border text-xs text-slate-300">
              <ExternalLink className="w-4 h-4" /> AWS App Runner Ready
            </span>
          </div>
        </div>

        <p className="text-center text-xs text-slate-600 mt-8">
          Built for IBM SkillsBuild · Educational cybersecurity awareness · 2026
        </p>
      </div>
    </div>
  );
}
