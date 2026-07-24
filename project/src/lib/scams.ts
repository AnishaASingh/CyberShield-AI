import type { Scam } from './types';

export const scams: Scam[] = [
  {
    id: 'phishing-scam',
    name: 'Phishing Scams',
    icon: 'Fish',
    description: 'Fraudulent emails or messages that impersonate trusted organizations to steal credentials and personal data.',
    howItWorks: [
      'Attacker sends an email or SMS mimicking a bank, service, or government agency.',
      'The message contains a link to a fake login page that looks real.',
      'When you enter credentials, they are sent directly to the attacker.',
    ],
    warningSigns: [
      'Generic greetings ("Dear Customer")',
      'Urgent or threatening language',
      'Mismatched or shortened URLs',
      'Requests for sensitive information',
    ],
    prevention: [
      'Never click links in unsolicited messages — go to the site directly.',
      'Check the sender\'s full email address carefully.',
      'Enable two-factor authentication on all accounts.',
      'Report and delete suspicious messages.',
    ],
  },
  {
    id: 'upi-scam',
    name: 'UPI / Payment Scams',
    icon: 'Smartphone',
    description: 'Scams that exploit UPI and digital payment systems to steal money or sensitive payment details.',
    howItWorks: [
      'Scammer contacts you about an item sale, refund, or "verification".',
      'They send a "collect" UPI request disguised as a payment.',
      'When you enter your PIN to "receive" money, you actually authorize a debit.',
    ],
    warningSigns: [
      'Pressure to complete a transaction quickly',
      'Requests to share your UPI PIN or OTP',
      'Collect requests from unknown UPI IDs',
      'Offers that seem too good to be true',
    ],
    prevention: [
      'Never share your UPI PIN with anyone.',
      'Always read the action on the UPI screen before entering your PIN.',
      'Verify the recipient\'s UPI ID before sending money.',
      'Decline requests from unknown senders.',
    ],
  },
  {
    id: 'otp-scam',
    name: 'OTP Scams',
    icon: 'MessageSquareWarning',
    description: 'Social engineering attacks that trick you into revealing one-time passwords used to authorize transactions.',
    howItWorks: [
      'Attacker initiates a transaction on your account, triggering an OTP to your phone.',
      'They call posing as bank support or a delivery agent and ask for the OTP.',
      'With the OTP, they complete the unauthorized transaction.',
    ],
    warningSigns: [
      'Unsolicited calls asking for an OTP',
      'OTP you didn\'t request',
      'Claims of "system upgrade" or "verification"',
      'Urgency and threats of account closure',
    ],
    prevention: [
      'Never share any OTP with anyone, ever.',
      'Treat unexpected OTPs as a warning sign.',
      'Hang up and call your bank\'s official number.',
      'Change your password if you receive an OTP you didn\'t request.',
    ],
  },
  {
    id: 'ransomware-scam',
    name: 'Ransomware',
    icon: 'Lock',
    description: 'Malicious software that encrypts your files and demands payment to restore access.',
    howItWorks: [
      'Malware is delivered via email attachments, malicious downloads, or compromised sites.',
      'It encrypts your files and displays a ransom note.',
      'Attackers demand cryptocurrency payment for a decryption key that may never arrive.',
    ],
    warningSigns: [
      'Files become inaccessible or change extensions',
      'A ransom note appears on your screen',
      'System slowdowns or unusual disk activity',
      'Antivirus gets disabled unexpectedly',
    ],
    prevention: [
      'Maintain offline backups of important data.',
      'Keep your OS and software fully updated.',
      'Don\'t open attachments from unknown sources.',
      'Use reputable, up-to-date antivirus software.',
    ],
  },
  {
    id: 'identity-theft',
    name: 'Identity Theft',
    icon: 'UserX',
    description: 'Stealing personal information to impersonate you for financial gain or fraud.',
    howItWorks: [
      'Attacker gathers your personal data via breaches, phishing, or social engineering.',
      'They use it to open accounts, apply for loans, or make purchases in your name.',
      'Victims often discover the theft only when bills or credit denials appear.',
    ],
    warningSigns: [
      'Unfamiliar charges or accounts on your credit report',
      'Bills for services you didn\'t use',
      'Mail that stops arriving (address change fraud)',
      'Unexpected denial of credit',
    ],
    prevention: [
      'Shred documents containing personal information.',
      'Use strong, unique passwords and 2FA.',
      'Monitor your credit report regularly.',
      'Limit what you share on social media.',
    ],
  },
  {
    id: 'social-engineering',
    name: 'Social Engineering',
    icon: 'Users',
    description: 'Manipulating people into breaking security procedures through psychological tricks rather than technical hacks.',
    howItWorks: [
      'Attacker builds trust by impersonating a colleague, authority figure, or support agent.',
      'They exploit fear, curiosity, or helpfulness to get you to reveal data or bypass security.',
      'Once trust is established, they request credentials, payments, or access.',
    ],
    warningSigns: [
      'Requests that bypass normal procedures',
      'Unusual urgency or secrecy',
      'Unexpected contact from "superiors"',
      'Requests for credentials or gift cards',
    ],
    prevention: [
      'Verify identities through a second channel.',
      'Follow procedures even under pressure.',
      'Be skeptical of urgency and secrecy.',
      'Report suspicious requests to your security team.',
    ],
  },
];
