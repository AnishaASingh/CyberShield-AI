import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

interface KBEntry {
  keywords: string[];
  answer: string;
}

const knowledgeBase: KBEntry[] = [
  {
    keywords: ["phishing", "phish", "suspicious email", "fake email", "email scam"],
    answer:
      "Phishing is a cyberattack where attackers send fraudulent emails or messages pretending to be from a trusted source. They aim to steal credentials, financial information, or infect your device with malware.\n\nWarning signs:\n• Generic greetings like \"Dear Customer\"\n• Urgent or threatening language (\"Your account will be closed!\")\n• Mismatched or shortened URLs\n• Requests for passwords, OTPs, or payment details\n\nHow to protect yourself:\n• Never click links in suspicious emails — go to the site directly\n• Check the sender's full email address\n• Enable two-factor authentication\n• Report and delete suspicious messages",
  },
  {
    keywords: ["password", "strong password", "passphrase", "password manager"],
    answer:
      "A strong password is your first line of defense. Best practices:\n\n• Use at least 12 characters\n• Mix uppercase, lowercase, numbers, and symbols\n• Avoid common words, names, and patterns like \"123456\" or \"qwerty\"\n• Use a unique password for every account\n• Consider a passphrase: 3–4 unrelated words plus numbers and symbols\n• Use a password manager to generate and store them securely\n• Enable two-factor authentication wherever possible",
  },
  {
    keywords: ["2fa", "mfa", "two factor", "multi factor", "authentication", "authenticator"],
    answer:
      "Two-factor authentication (2FA) adds a second layer of security beyond your password. Even if someone steals your password, they still need the second factor — usually a code from an app, a text message, or a hardware key.\n\n• Prefer authenticator apps (Google Authenticator, Authy) over SMS codes\n• Hardware keys (YubiKey) offer the strongest protection\n• Enable 2FA on email, banking, and social accounts first\n• Keep backup codes safe in case you lose your device",
  },
  {
    keywords: ["ransomware", "encrypt", "malware", "virus"],
    answer:
      "Ransomware is malware that encrypts your files and demands payment for decryption. Prevention is critical because paying does not guarantee recovery.\n\nHow to protect yourself:\n• Maintain regular, offline backups of important data\n• Keep your operating system and software updated\n• Don't open attachments from unknown senders\n• Use reputable antivirus software\n• If infected: disconnect from the network, don't pay the ransom, and report it to authorities",
  },
  {
    keywords: ["otp", "one time password", "verification code", "otp scam"],
    answer:
      "An OTP (one-time password) is a temporary code used to verify your identity or authorize transactions. It is a powerful security tool — but only if you keep it private.\n\nGolden rules:\n• NEVER share your OTP with anyone — not even your bank\n• Genuine support staff never ask for your OTP\n• If you receive an OTP you didn't request, your account may be under attack\n• Scammers pose as delivery agents or bank staff to trick you into sharing OTPs",
  },
  {
    keywords: ["upi", "payment", "digital payment", "payment scam", "collect request"],
    answer:
      "UPI fraud exploits digital payment systems to steal money. Common tactics:\n\n• Scammers send \"collect\" requests disguised as payments — entering your PIN approves a debit, not a credit\n• Fake customer support numbers trick you into sharing UPI PINs or OTPs\n• Fraudulent QR codes redirect payments to attacker accounts\n\nProtection:\n• Never share your UPI PIN\n• Always read the action on screen before entering your PIN\n• Verify the recipient's UPI ID\n• Decline requests from unknown senders",
  },
  {
    keywords: ["social media", "facebook", "instagram", "privacy", "profile"],
    answer:
      "Social media safety protects your identity and reputation:\n\n• Limit personal information in your profile (address, phone, birthdate)\n• Review and tighten privacy settings regularly\n• Be cautious of friend requests from people you don't know\n• Avoid posting travel plans or real-time location\n• Think before sharing — content is hard to fully remove once posted\n• Beware of quizzes and apps that harvest your data",
  },
  {
    keywords: ["public wifi", "wifi", "hotspot", "vpn"],
    answer:
      "Public Wi-Fi networks are convenient but risky — others on the same network may be able to monitor your traffic.\n\n• Avoid banking or shopping on public Wi-Fi\n• Use a VPN to encrypt your connection\n• Make sure websites use HTTPS (look for the lock icon)\n• Turn off file sharing and auto-connect features\n• Use your mobile data for sensitive transactions when possible",
  },
  {
    keywords: ["identity theft", "identity", "steal identity", "personal information"],
    answer:
      "Identity theft is when someone uses your personal information to impersonate you for financial gain.\n\nWarning signs:\n• Unfamiliar charges or accounts on your credit report\n• Bills for services you didn't use\n• Mail that stops arriving (address change fraud)\n\nPrevention:\n• Shred documents with personal information\n• Use strong, unique passwords and 2FA\n• Monitor your credit report regularly\n• Limit what you share on social media",
  },
  {
    keywords: ["malware", "spyware", "trojan", "adware", "computer virus"],
    answer:
      "Malware is any malicious software designed to harm or exploit a device. Common types include viruses, Trojans, spyware, and ransomware.\n\nProtection:\n• Install reputable antivirus and keep it updated\n• Keep your OS and applications patched\n• Don't download software from untrusted sources\n• Don't open unexpected email attachments\n• Use a firewall and be cautious with USB drives from unknown sources",
  },
  {
    keywords: ["safe browsing", "https", "website security", "browser security"],
    answer:
      "Safe browsing habits protect you from a wide range of threats:\n\n• Look for HTTPS and the padlock icon before entering sensitive data\n• Check URLs carefully — scammers use look-alike domains (e.g., paypa1.com)\n• Avoid clicking on pop-ups or banner ads\n• Use a browser with built-in phishing protection\n• Install an ad blocker to reduce exposure to malicious ads",
  },
  {
    keywords: ["data breach", "breach", "leaked", "data leak", "credential leak"],
    answer:
      "A data breach is when sensitive data is exposed or stolen from an organization. If your data is in a breach:\n\n• Change the password for the affected service immediately\n• Change that password everywhere you reused it\n• Enable 2FA on affected accounts\n• Monitor your accounts for suspicious activity\n• Check breach notification services like Have I Been Pwned\n• Consider a credit freeze if financial data was exposed",
  },
  {
    keywords: ["social engineering", "manipulation", "pretexting", "baiting"],
    answer:
      "Social engineering manipulates people — not systems — to bypass security. Attackers exploit trust, fear, urgency, and helpfulness.\n\nCommon tactics:\n• Impersonating a colleague, boss, or support agent\n• Creating a false sense of urgency\n• Asking you to bypass normal procedures\n• Requesting credentials, gift cards, or payments\n\nDefense: verify identities through a second channel, follow procedures even under pressure, and report suspicious requests.",
  },
  {
    keywords: ["online banking", "bank", "banking", "financial", "credit card"],
    answer:
      "Online banking safety:\n\n• Use the official banking app from a trusted store\n• Avoid banking on public Wi-Fi — use mobile data or a VPN\n• Enable transaction alerts to catch unauthorized activity\n• Review your statements regularly\n• Never respond to emails asking for banking credentials\n• Use strong, unique passwords and 2FA for banking accounts",
  },
  {
    keywords: ["scam", "fraud", "online scam", "scammer"],
    answer:
      "Common online scams include phishing, UPI fraud, OTP scams, lottery scams, fake job offers, romance scams, and tech support scams. They all share common traits:\n\n• Unsolicited contact\n• Urgency or pressure\n• Requests for money, OTPs, or credentials\n• Offers that seem too good to be true\n\nProtect yourself: slow down, verify independently, never share sensitive information, and report scams to the appropriate authorities.",
  },
];

const defaultAnswer =
  "I'm here to help with cybersecurity questions. You can ask me about phishing, password security, two-factor authentication, ransomware, OTP and UPI scams, identity theft, social media safety, public Wi-Fi, malware, data breaches, and more.\n\nTry asking something like:\n• \"How do I spot a phishing email?\"\n• \"What makes a strong password?\"\n• \"How can I protect myself from UPI fraud?\"";

function findKBAnswer(query: string): string | null {
  const lower = query.toLowerCase();
  let bestEntry: KBEntry | null = null;
  let bestScore = 0;
  for (const entry of knowledgeBase) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }
  return bestScore > 0 ? bestEntry!.answer : null;
}

const SYSTEM_PROMPT =
  "You are CyberShield AI Assistant, a helpful cybersecurity awareness educator. Provide clear, accurate, and practical guidance on cybersecurity topics including phishing, passwords, two-factor authentication, ransomware, OTP and UPI scams, identity theft, social media safety, public Wi-Fi, malware, and data breaches. Keep answers concise, well-structured, and easy to understand for non-technical users. If a question is not related to cybersecurity, politely redirect the user to cybersecurity topics.";

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const { query, history } = await req.json();

    if (!query || typeof query !== "string") {
      return new Response(
        JSON.stringify({ error: "Query is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    // If an LLM API key is configured, call the provider.
    const openaiKey = Deno.env.get("OPENAI_API_KEY");
    const graniteKey = Deno.env.get("IBM_GRANITE_API_KEY");

    let answer: string | null = null;

    if (openaiKey) {
      answer = await callOpenAI(openaiKey, query, history || []);
    } else if (graniteKey) {
      answer = await callGranite(graniteKey, query, history || []);
    }

    // Fallback to built-in knowledge base
    if (!answer) {
      answer = findKBAnswer(query) ?? defaultAnswer;
    }

    return new Response(
      JSON.stringify({ answer }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        answer: findKBAnswer("") ?? defaultAnswer,
        error: String(err),
      }),
      { status: 200, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});

async function callOpenAI(
  apiKey: string,
  query: string,
  history: { role: string; content: string }[]
): Promise<string | null> {
  try {
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: query },
    ];

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages,
        max_tokens: 600,
        temperature: 0.5,
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}

async function callGranite(
  apiKey: string,
  query: string,
  history: { role: string; content: string }[]
): Promise<string | null> {
  try {
    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...history.slice(-6).map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: query },
    ];

    // IBM watsonx.ai Granite endpoint (adjust project_id / model as needed)
    const res = await fetch(
      "https://us-south.ml.cloud.ibm.com/ml/v1/text/chat?version=2024-03-14",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model_id: "ibm/granite-13b-chat-v2",
          messages,
          parameters: { max_new_tokens: 600, temperature: 0.5 },
        }),
      }
    );

    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? null;
  } catch {
    return null;
  }
}
