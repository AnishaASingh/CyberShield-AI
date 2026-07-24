import { useState } from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { scams } from '@/lib/scams';

const iconMap = Icons as unknown as Record<string, LucideIcon>;

export default function ScamAwareness() {
  const [active, setActive] = useState(scams[0].id);
  const scam = scams.find((s) => s.id === active)!;

  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-cyber-danger/15 flex items-center justify-center">
              <Icons.AlertTriangle className="w-6 h-6 text-cyber-danger" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Scam Awareness</h2>
              <p className="text-sm text-slate-400">Understand common scams and how to prevent them.</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-[280px_1fr] gap-6">
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible animate-fade-up" style={{ animationDelay: '0.05s' }}>
            {scams.map((s) => {
              const Icon = iconMap[s.icon] ?? Icons.Shield;
              const isActive = active === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActive(s.id)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap lg:whitespace-normal ${
                    isActive
                      ? 'bg-gradient-to-r from-cyber-danger/20 to-cyber-warning/10 text-white border border-cyber-danger/30'
                      : 'cyber-card text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-5 shrink-0" />
                  {s.name}
                </button>
              );
            })}
          </div>

          <div key={scam.id} className="space-y-4 animate-fade-up">
            <div className="cyber-card p-5">
              <div className="flex items-center gap-3 mb-3">
                {(() => {
                  const Icon = iconMap[scam.icon] ?? Icons.Shield;
                  return <Icon className="w-6 h-6 text-cyber-danger" />;
                })()}
                <h3 className="text-lg font-bold text-white">{scam.name}</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{scam.description}</p>
            </div>

            <div className="cyber-card p-5">
              <h4 className="text-sm font-semibold text-cyber-primary mb-3">How It Works</h4>
              <ol className="space-y-2">
                {scam.howItWorks.map((step, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-3">
                    <span className="w-5 h-5 rounded-full bg-cyber-primary/15 text-cyber-primary text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="cyber-card p-5">
              <h4 className="text-sm font-semibold text-cyber-warning mb-3">Warning Signs</h4>
              <ul className="space-y-2">
                {scam.warningSigns.map((sign, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-2.5">
                    <Icons.AlertTriangle className="w-4 h-4 text-cyber-warning mt-0.5 shrink-0" />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>

            <div className="cyber-card p-5">
              <h4 className="text-sm font-semibold text-cyber-success mb-3">Prevention</h4>
              <ul className="space-y-2">
                {scam.prevention.map((p, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-2.5">
                    <Icons.ShieldCheck className="w-4 h-4 text-cyber-success mt-0.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
