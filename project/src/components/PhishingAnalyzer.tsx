import { useState } from 'react';
import { FileSearch, ShieldCheck, AlertTriangle, CheckCircle2, Send, RotateCcw } from 'lucide-react';
import { analyzePhishing } from '@/lib/phishing';
import type { PhishingResult } from '@/lib/types';

export default function PhishingAnalyzer() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<PhishingResult | null>(null);

  function analyze() {
    if (!text.trim()) return;
    setResult(analyzePhishing(text));
  }

  function reset() {
    setText('');
    setResult(null);
  }

  const verdictConfig = {
    safe: { icon: CheckCircle2, color: 'text-cyber-success', bg: 'bg-cyber-success/10', border: 'border-cyber-success/30', label: 'Likely Safe' },
    suspicious: { icon: AlertTriangle, color: 'text-cyber-warning', bg: 'bg-cyber-warning/10', border: 'border-cyber-warning/30', label: 'Suspicious' },
    dangerous: { icon: ShieldCheck, color: 'text-cyber-danger', bg: 'bg-cyber-danger/10', border: 'border-cyber-danger/30', label: 'Dangerous' },
  } as const;

  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-cyber-primary/15 flex items-center justify-center">
              <FileSearch className="w-6 h-6 text-cyber-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Phishing Message Analyzer</h2>
              <p className="text-sm text-slate-400">Paste a suspicious email or SMS to detect phishing indicators.</p>
            </div>
          </div>
        </div>

        <div className="cyber-card p-5 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste the suspicious email or message here..."
            rows={7}
            className="cyber-input w-full px-4 py-3 text-sm resize-none"
          />
          <div className="flex gap-3 mt-4">
            <button onClick={analyze} disabled={!text.trim()} className="cyber-btn-primary px-5 py-2.5 flex items-center gap-2 text-sm">
              <Send className="w-4 h-4" /> Analyze
            </button>
            <button onClick={reset} className="cyber-btn-ghost px-5 py-2.5 flex items-center gap-2 text-sm">
              <RotateCcw className="w-4 h-4" /> Clear
            </button>
          </div>
        </div>

        {result && (
          <div className="mt-6 space-y-4 animate-fade-up">
            <div className={`cyber-card p-5 border ${verdictConfig[result.verdict].border} ${verdictConfig[result.verdict].bg}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = verdictConfig[result.verdict].icon;
                    return <Icon className={`w-7 h-7 ${verdictConfig[result.verdict].color}`} />;
                  })()}
                  <span className={`text-lg font-bold ${verdictConfig[result.verdict].color}`}>
                    {verdictConfig[result.verdict].label}
                  </span>
                </div>
                <span className="text-2xl font-bold text-white">{result.riskScore}%</span>
              </div>
              <div className="w-full h-2.5 bg-cyber-bg rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${result.riskScore}%`,
                    background:
                      result.verdict === 'dangerous'
                        ? 'linear-gradient(90deg,#ef4444,#f59e0b)'
                        : result.verdict === 'suspicious'
                        ? 'linear-gradient(90deg,#f59e0b,#eab308)'
                        : 'linear-gradient(90deg,#10b981,#00d4ff)',
                  }}
                />
              </div>
            </div>

            {result.indicators.length > 0 && (
              <div className="cyber-card p-5">
                <h3 className="text-sm font-semibold text-white mb-3">Detected Indicators</h3>
                <div className="space-y-2.5">
                  {result.indicators.map((ind, i) => (
                    <div key={i} className="flex gap-3 items-start">
                      <span
                        className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                          ind.severity === 'high' ? 'bg-cyber-danger' : ind.severity === 'medium' ? 'bg-cyber-warning' : 'bg-slate-500'
                        }`}
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-200">{ind.label}</p>
                        <p className="text-xs text-slate-400">{ind.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="cyber-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Recommendations</h3>
              <ul className="space-y-2">
                {result.recommendations.map((r, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyber-primary mt-0.5 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
