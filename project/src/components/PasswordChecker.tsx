import { useState } from 'react';
import { KeyRound, Eye, EyeOff, Check, X, Lightbulb } from 'lucide-react';
import { analyzePassword } from '@/lib/password';
import type { PasswordResult } from '@/lib/types';

export default function PasswordChecker() {
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [result, setResult] = useState<PasswordResult | null>(null);

  function run() {
    if (!password) {
      setResult(null);
      return;
    }
    setResult(analyzePassword(password));
  }

  return (
    <div className="h-full overflow-y-auto px-4 md:px-8 py-6">
      <div className="max-w-3xl mx-auto">
        <div className="mb-6 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-11 h-11 rounded-xl bg-cyber-primary/15 flex items-center justify-center">
              <KeyRound className="w-6 h-6 text-cyber-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Password Strength Checker</h2>
              <p className="text-sm text-slate-400">Test your password and get suggestions to make it stronger.</p>
            </div>
          </div>
        </div>

        <div className="cyber-card p-5 animate-fade-up" style={{ animationDelay: '0.05s' }}>
          <div className="relative">
            <input
              type={show ? 'text' : 'password'}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (result) setResult(analyzePassword(e.target.value));
              }}
              onKeyDown={(e) => e.key === 'Enter' && run()}
              placeholder="Enter a password to test..."
              className="cyber-input w-full px-4 py-3.5 pr-12 text-sm font-mono"
            />
            <button
              onClick={() => setShow((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-cyber-primary"
              type="button"
            >
              {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Your password is analyzed locally in your browser and never sent anywhere.
          </p>
        </div>

        {result && password && (
          <div className="mt-6 space-y-4 animate-fade-up">
            <div className="cyber-card p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-300">Strength</span>
                <span className="text-sm font-bold capitalize" style={{ color: result.color }}>
                  {result.strength}
                </span>
              </div>
              <div className="w-full h-3 bg-cyber-bg rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${result.score}%`, background: result.color }}
                />
              </div>
              <div className="text-right mt-1.5">
                <span className="text-xs text-slate-500">{result.score}%</span>
              </div>
            </div>

            <div className="cyber-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3">Security Checks</h3>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {result.checks.map((c, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-sm">
                    {c.passed ? (
                      <Check className="w-4 h-4 text-cyber-success shrink-0" />
                    ) : (
                      <X className="w-4 h-4 text-cyber-danger shrink-0" />
                    )}
                    <span className={c.passed ? 'text-slate-300' : 'text-slate-500'}>{c.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="cyber-card p-5">
              <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-cyber-warning" /> Suggestions
              </h3>
              <ul className="space-y-2">
                {result.suggestions.map((s, i) => (
                  <li key={i} className="text-sm text-slate-300 flex gap-2.5">
                    <span className="text-cyber-primary mt-0.5">›</span>
                    {s}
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
