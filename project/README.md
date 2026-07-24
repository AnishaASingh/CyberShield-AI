# CyberShield AI Assistant

An AI-powered cybersecurity awareness platform built as part of the **IBM SkillsBuild** program. CyberShield helps everyday users understand and defend against common cyber threats through an interactive AI chatbot, a phishing message analyzer, a password strength checker, curated safety tips, and a scam awareness guide.

## Features

- **AI Cybersecurity Chatbot** — Ask cybersecurity questions and get clear, accurate explanations powered by an LLM (OpenAI GPT or IBM Granite) with a built-in knowledge-base fallback.
- **Phishing Message Analyzer** — Paste suspicious emails or SMS messages; the tool detects phishing indicators, scores risk, and explains why the message is suspicious.
- **Password Strength Checker** — Enter a password to see a strength score, security checks, and suggestions for improvement. Analysis runs entirely in your browser.
- **Cyber Safety Tips** — Categorized tips covering phishing, social media safety, password security, online banking, UPI fraud, OTP scams, ransomware, and identity theft.
- **Scam Awareness** — Detailed explanations of common scams (phishing, UPI, OTP, ransomware, identity theft, social engineering) with how-they-work, warning signs, and prevention methods.
- **About** — Explains the purpose of the platform and the technologies used.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Tailwind CSS |
| Icons | lucide-react |
| Backend | Supabase Edge Functions (Deno runtime) |
| AI / LLM | OpenAI GPT API or IBM Granite API (optional — falls back to built-in knowledge base) |
| Database / Auth | Supabase (Postgres) |
| Build Tool | Vite |
| Containerization | Docker |
| Deployment | AWS App Runner ready |

## Project Structure

```
CyberShield-AI/
├── src/
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── Chatbot.tsx
│   │   ├── PhishingAnalyzer.tsx
│   │   ├── PasswordChecker.tsx
│   │   ├── SafetyTips.tsx
│   │   ├── ScamAwareness.tsx
│   │   └── About.tsx
│   ├── lib/
│   │   ├── types.ts
│   │   ├── supabase.ts
│   │   ├── ai.ts
│   │   ├── knowledgeBase.ts
│   │   ├── password.ts
│   │   ├── phishing.ts
│   │   ├── tips.ts
│   │   └── scams.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── supabase/
│   └── functions/
│       └── cyber-assistant/
│           └── index.ts
├── Dockerfile
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── tsconfig.app.json
└── README.md
```

## Environment Variables

The frontend uses Vite env vars (prefixed `VITE_`):

```
VITE_SUPABASE_URL=<your-supabase-project-url>
VITE_SUPABASE_ANON_KEY=<your-supabase-anon-key>
```

The edge function reads (server-side, never exposed to the client):

```
OPENAI_API_KEY=<optional — enables GPT-powered answers>
IBM_GRANITE_API_KEY=<optional — enables Granite-powered answers>
```

If neither LLM key is set, the assistant falls back to a built-in cybersecurity knowledge base so the app works out of the box.

## Local Development

```bash
npm install
npm run dev
```

The dev server starts automatically in this environment — do not start it yourself.

## Build

```bash
npm run build
```

## Docker

Build and run the containerized app:

```bash
docker build -t cybershield-ai .
docker run -p 8080:80 cybershield-ai
```

## AWS App Runner Deployment

1. Push the project to a GitHub repository.
2. In AWS App Runner, create a new service → "Source code repository".
3. Point to your GitHub repo and select the `Dockerfile`.
4. Add environment variables (Supabase URL, anon key, and optionally LLM API keys) in the App Runner configuration.
5. Deploy.

## Disclaimer

CyberShield AI Assistant is for **educational purposes only**. It is not a substitute for professional cybersecurity advice. Always verify critical security decisions through trusted sources.

---

Built for **IBM SkillsBuild** · 2026
