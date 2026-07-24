import type { TipCategory } from './types';

export const tipCategories: TipCategory[] = [
  {
    id: 'phishing',
    name: 'Phishing',
    icon: 'Fish',
    description: 'Recognize and avoid phishing emails and messages.',
    tips: [
      { title: 'Check the sender address', description: 'Phishers spoof addresses that look almost right. Hover over the sender to reveal the real email.' },
      { title: 'Never click suspicious links', description: 'Hover over links to preview the URL. If it looks odd, don\'t click — type the address yourself.' },
      { title: 'Watch for urgency', description: 'Messages demanding "immediate action" are designed to make you panic. Slow down and verify.' },
      { title: 'Don\'t trust attachments', description: 'Unexpected attachments can carry malware. Only open those you expect from trusted senders.' },
    ],
  },
  {
    id: 'social-media',
    name: 'Social Media Safety',
    icon: 'Share2',
    description: 'Protect yourself on social platforms.',
    tips: [
      { title: 'Limit personal info', description: 'Avoid posting your address, phone number, or travel plans publicly.' },
      { title: 'Review privacy settings', description: 'Regularly check who can see your posts, friend list, and contact details.' },
      { title: 'Beware of fake profiles', description: 'Scammers impersonate people you know. Verify unusual requests through another channel.' },
      { title: 'Think before you share', description: 'Once something is online it is hard to remove. Avoid sharing sensitive photos or data.' },
    ],
  },
  {
    id: 'passwords',
    name: 'Password Security',
    icon: 'KeyRound',
    description: 'Build and manage strong passwords.',
    tips: [
      { title: 'Use a passphrase', description: 'Combine 3–4 unrelated words plus numbers and symbols for a memorable, strong password.' },
      { title: 'Unique password per site', description: 'Reusing passwords means one breach can compromise many accounts.' },
      { title: 'Enable 2FA / MFA', description: 'Two-factor authentication adds a second layer even if your password leaks.' },
      { title: 'Use a password manager', description: 'Managers generate and store unique passwords so you only remember one master password.' },
    ],
  },
  {
    id: 'online-banking',
    name: 'Online Banking',
    icon: 'Landmark',
    description: 'Keep your money and accounts safe.',
    tips: [
      { title: 'Use official banking apps', description: 'Download banking apps only from official stores and keep them updated.' },
      { title: 'Avoid public Wi-Fi for banking', description: 'Public networks can be monitored. Use mobile data or a VPN for financial transactions.' },
      { title: 'Enable transaction alerts', description: 'SMS or push alerts help you spot unauthorized transactions instantly.' },
      { title: 'Check your statements', description: 'Review statements monthly for charges you don\'t recognize.' },
    ],
  },
  {
    id: 'upi-fraud',
    name: 'UPI Fraud',
    icon: 'Smartphone',
    description: 'Stay safe with UPI and digital payments.',
    tips: [
      { title: 'Never share your UPI PIN', description: 'No one — not even your bank — will ever ask for your UPI PIN.' },
      { title: 'Beware "receive money" requests', description: 'Scammers send collect requests disguised as payments. Always read the action before entering your PIN.' },
      { title: 'Verify the recipient', description: 'Double-check the UPI ID or number before sending money.' },
      { title: 'Don\'t approve unknown requests', description: 'Decline or ignore UPI requests from people you don\'t know.' },
    ],
  },
  {
    id: 'otp-scams',
    name: 'OTP Scams',
    icon: 'MessageSquareWarning',
    description: 'Protect the one-time passwords that protect you.',
    tips: [
      { title: 'Never share your OTP', description: 'An OTP is your second lock. Sharing it lets scammers bypass your security entirely.' },
      { title: 'Ignore calls asking for OTP', description: 'Genuine support staff never ask for your OTP over a call or message.' },
      { title: 'Check the purpose of the OTP', description: 'If you receive an OTP you didn\'t request, your account may be under attack — change your password.' },
      { title: 'Don\'t fall for "delivery" OTPs', description: 'Scammers posing as delivery agents ask for OTPs to "confirm" parcels — it\'s a trick to authorize a transaction.' },
    ],
  },
  {
    id: 'ransomware',
    name: 'Ransomware',
    icon: 'Lock',
    description: 'Prevent and respond to ransomware attacks.',
    tips: [
      { title: 'Back up regularly', description: 'Keep offline or cloud backups so you can restore data without paying a ransom.' },
      { title: 'Keep software updated', description: 'Ransomware exploits known vulnerabilities. Updates patch them.' },
      { title: 'Don\'t open strange attachments', description: 'Malicious documents are the most common ransomware delivery method.' },
      { title: 'Use reputable antivirus', description: 'Modern security suites detect and block many ransomware families.' },
    ],
  },
  {
    id: 'identity-theft',
    name: 'Identity Theft',
    icon: 'UserX',
    description: 'Guard your identity online and offline.',
    tips: [
      { title: 'Shred sensitive documents', description: 'Dispose of bills and statements by shredding, not just throwing them away.' },
      { title: 'Freeze your credit', description: 'A credit freeze stops new accounts being opened in your name.' },
      { title: 'Monitor for breaches', description: 'Use services that alert you when your data appears in known breaches.' },
      { title: 'Be careful with personal details', description: 'Your birthdate, address, and ID numbers are gold to identity thieves — share sparingly.' },
    ],
  },
];
