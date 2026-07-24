import type { PasswordResult } from './types';

export function analyzePassword(password: string): PasswordResult {
  const checks = [
    { label: 'At least 12 characters', passed: password.length >= 12 },
    { label: 'Lowercase letter', passed: /[a-z]/.test(password) },
    { label: 'Uppercase letter', passed: /[A-Z]/.test(password) },
    { label: 'Number', passed: /[0-9]/.test(password) },
    { label: 'Special character', passed: /[^A-Za-z0-9]/.test(password) },
    { label: 'No common patterns', passed: !isCommonPattern(password) },
  ];

  const passedCount = checks.filter((c) => c.passed).length;
  let score = Math.round((passedCount / checks.length) * 100);

  if (password.length === 0) score = 0;
  else if (password.length < 8) score = Math.min(score, 25);

  const strengthMap = [
    { min: 0, label: 'very weak', color: '#ef4444' },
    { min: 21, label: 'weak', color: '#f59e0b' },
    { min: 41, label: 'fair', color: '#eab308' },
    { min: 61, label: 'strong', color: '#10b981' },
    { min: 81, label: 'very strong', color: '#00d4ff' },
  ] as const;
  const strengthEntry = [...strengthMap].reverse().find((s) => score >= s.min)!;

  const suggestions: string[] = [];
  if (password.length < 12) suggestions.push('Use at least 12 characters for better security.');
  if (!/[a-z]/.test(password)) suggestions.push('Add lowercase letters (a-z).');
  if (!/[A-Z]/.test(password)) suggestions.push('Add uppercase letters (A-Z).');
  if (!/[0-9]/.test(password)) suggestions.push('Include numbers (0-9).');
  if (!/[^A-Za-z0-9]/.test(password)) suggestions.push('Add special characters (!@#$%^&*).');
  if (isCommonPattern(password)) suggestions.push('Avoid common patterns like "123", "password", or "qwerty".');
  if (suggestions.length === 0) suggestions.push('Excellent! Your password meets all best-practice criteria.');

  return {
    score,
    strength: strengthEntry.label,
    color: strengthEntry.color,
    suggestions,
    checks,
  };
}

function isCommonPattern(password: string): boolean {
  const lower = password.toLowerCase();
  const common = ['password', 'qwerty', '123456', 'admin', 'letmein', 'welcome', 'abc123', '111111', 'iloveyou'];
  if (common.some((c) => lower.includes(c))) return true;
  if (/(.)\1{2,}/.test(password)) return true;
  if (/(?:0123|1234|2345|3456|4567|5678|6789|abcd|qwer)/.test(lower)) return true;
  return false;
}
