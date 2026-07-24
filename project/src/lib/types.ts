export type View =
  | 'chat'
  | 'phishing'
  | 'password'
  | 'tips'
  | 'scams'
  | 'about';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

export interface PhishingIndicator {
  label: string;
  detail: string;
  severity: 'high' | 'medium' | 'low';
}

export interface PhishingResult {
  riskScore: number;
  verdict: 'safe' | 'suspicious' | 'dangerous';
  indicators: PhishingIndicator[];
  recommendations: string[];
}

export interface PasswordResult {
  score: number;
  strength: 'very weak' | 'weak' | 'fair' | 'strong' | 'very strong';
  color: string;
  suggestions: string[];
  checks: { label: string; passed: boolean }[];
}

export interface Tip {
  title: string;
  description: string;
}

export interface TipCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  tips: Tip[];
}

export interface Scam {
  id: string;
  name: string;
  icon: string;
  description: string;
  howItWorks: string[];
  warningSigns: string[];
  prevention: string[];
}
