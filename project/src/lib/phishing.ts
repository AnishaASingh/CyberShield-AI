import type { PhishingIndicator, PhishingResult } from './types';

export function analyzePhishing(message: string): PhishingResult {
  const text = message.trim();
  const lower = text.toLowerCase();
  const indicators: PhishingIndicator[] = [];

  if (text.length === 0) {
    return { riskScore: 0, verdict: 'safe', indicators: [], recommendations: [] };
  }

  const has = (re: RegExp) => re.test(lower);

  if (has(/urgent|immediately|right now|asap|act now|expires? today|final (notice|warning)/)) {
    indicators.push({ label: 'Urgency / Pressure', detail: 'Creates a false sense of urgency to make you act before thinking.', severity: 'high' });
  }
  if (has(/verify your|confirm your|update your|validate your (account|identity|details)/)) {
    indicators.push({ label: 'Account Verification Request', detail: 'Asks you to "verify" account details — a classic credential-harvesting tactic.', severity: 'high' });
  }
  if (has(/click (the )?link|click here|tap (the )?link|follow this link/)) {
    indicators.push({ label: 'Suspicious Link Prompt', detail: 'Pushes you to click a link that may lead to a fake login page or malware.', severity: 'high' });
  }
  if (has(/bitcoin|crypto|wallet|transfer funds|wire transfer|western union|gift card/)) {
    indicators.push({ label: 'Payment / Crypto Request', detail: 'Requests for cryptocurrency, gift cards, or wire transfers are almost always scams.', severity: 'high' });
  }
  if (has(/otp|one[- ]?time password|verification code|cvv|pin code/)) {
    indicators.push({ label: 'Asks for OTP / Code', detail: 'Legitimate organizations never ask for your OTP, CVV, or PIN.', severity: 'high' });
  }
  if (has(/password|login credentials|account number|card number|social security|aadhaar|pan card/)) {
    indicators.push({ label: 'Requests Sensitive Data', detail: 'Asks for passwords, card numbers, or government IDs — never share these via message or email.', severity: 'high' });
  }
  if (has(/won|winner|prize|lottery|sweepstakes|claim your|congratulations you have/)) {
    indicators.push({ label: 'Too Good To Be True', detail: 'Unexpected prize or lottery notifications are used to collect "fees" or steal data.', severity: 'high' });
  }
  if (has(/dear (customer|user|sir|madam)|valued customer|dear account holder/)) {
    indicators.push({ label: 'Generic Greeting', detail: 'Uses a generic salutation instead of your real name — a hallmark of mass phishing.', severity: 'medium' });
  }
  if (has(/suspended|deactivated|terminated|locked account|account closure|disable your account/)) {
    indicators.push({ label: 'Threat of Account Suspension', detail: 'Threatens to close or suspend your account to induce panic.', severity: 'medium' });
  }
  if (has(/refund|tax refund|cashback|bonus|free gift|100% free/)) {
    indicators.push({ label: 'Financial Lure', detail: 'Offers refunds, cashback, or free gifts to bait you into clicking or sharing details.', severity: 'medium' });
  }
  if (has(/bank|paypal|amazon|apple|google|microsoft|netflix|fedex|dhl|ups|irs|income tax/)) {
    if (!has(/@/) && !has(/official/) && text.length < 600) {
      indicators.push({ label: 'Brand Impersonation', detail: 'Mentions a well-known brand but lacks verifiable sender details.', severity: 'medium' });
    }
  }
  if (/(https?:\/\/|www\.)/.test(lower)) {
    const urlMatches = lower.match(/https?:\/\/[^\s]+|www\.[^\s]+/g) || [];
    const suspicious = urlMatches.some((u) => /bit\.ly|tinyurl|t\.me|goo\.gl|bitly|shorturl|rb\.gy|rebrand\.ly/.test(u));
    if (suspicious) indicators.push({ label: 'Shortened / Disguised URL', detail: 'Uses a URL shortener to hide the real destination — often used to mask malicious links.', severity: 'high' });
  }
  if (text.length > 0 && text.length < 80 && !/[.!?]/.test(text)) {
    indicators.push({ label: 'SMS-Style Short Message', detail: 'Very short, link-driven message typical of SMS phishing (smishing).', severity: 'low' });
  }
  if (/\b\d{4,}\b/.test(text) && has(/account|reference|case|ticket|id/)) {
    indicators.push({ label: 'Fake Reference Number', detail: 'Includes a long reference or case number to appear official.', severity: 'low' });
  }

  const weights: Record<string, number> = { high: 25, medium: 15, low: 8 };
  let riskScore = indicators.reduce((sum, i) => sum + weights[i.severity], 0);
  riskScore = Math.min(riskScore, 100);

  let verdict: PhishingResult['verdict'] = 'safe';
  if (riskScore >= 50) verdict = 'dangerous';
  else if (riskScore >= 25) verdict = 'suspicious';

  const recommendations: string[] = [];
  if (verdict === 'dangerous') {
    recommendations.push('Do NOT click any links or reply to this message.');
    recommendations.push('Do NOT share any personal, financial, or OTP information.');
    recommendations.push('Report the message to your platform and delete it.');
    recommendations.push('If you already shared details, contact your bank and change affected passwords immediately.');
  } else if (verdict === 'suspicious') {
    recommendations.push('Treat this message with caution and verify through official channels.');
    recommendations.push('Avoid clicking links — navigate to the organization\'s site directly.');
    recommendations.push('Do not share sensitive information unless you have verified the sender.');
  } else {
    recommendations.push('No strong phishing indicators detected, but stay alert.');
    recommendations.push('Always verify the sender before sharing any personal information.');
  }

  return { riskScore, verdict, indicators, recommendations };
}
