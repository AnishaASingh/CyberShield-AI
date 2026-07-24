import { useState } from 'react';
import * as Icons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { tipCategories } from '@/lib/tips';

const iconMap = Icons as unknown as Record<string, LucideIcon>;

export default function SafetyTips() {
  const [active, setActive] = useState(tipCategories[0].id);
  const category = tipCategories.find((c) => c.id === active)!;

  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-cyber-primary/15 flex items-center justify-center">
              <Icons.Lightbulb className="w-6 h-6 text-cyber-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Cyber Safety Tips</h2>
              <p className="text-sm text-slate-400">Practical guidance to stay safe online, by topic.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          {tipCategories.map((cat) => {
            const Icon = iconMap[cat.icon] ?? Icons.Shield;
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyber-primary/20 to-cyber-accent/10 text-cyber-primary border border-cyber-primary/30'
                    : 'cyber-card text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.name}
              </button>
            );
          })}
        </div>

        <div key={category.id} className="animate-fade-up">
          <p className="text-sm text-slate-400 mb-4">{category.description}</p>
          <div className="grid sm:grid-cols-2 gap-4">
            {category.tips.map((tip, i) => {
              const Icon = iconMap[category.icon] ?? Icons.Shield;
              return (
                <div key={i} className="cyber-card p-5" style={{ animationDelay: `${i * 0.05}s` }}>
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-cyber-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4.5 h-4.5 text-cyber-primary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1">{tip.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{tip.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
