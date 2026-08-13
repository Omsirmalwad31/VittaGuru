// Threat Detector Agent — scans financial text for predatory patterns and scam signals

const threatPatterns = [
  // Dangerous - High risk
  { pattern: /no\s+credit\s+check/i, label: 'No credit check claim', risk: 'dangerous', weight: 20, explanation: 'Legitimate lenders always check your credit history. No credit check means predatory terms are hidden.' },
  { pattern: /instant\s+(loan|cash|money|credit)/i, label: 'Instant money promise', risk: 'dangerous', weight: 20, explanation: 'Instant loan apps often charge 100-300% annual interest and access your contacts for harassment.' },
  { pattern: /guaranteed\s+(return|profit|income)/i, label: 'Guaranteed returns promise', risk: 'dangerous', weight: 25, explanation: 'No investment can guarantee returns. This is the #1 sign of a Ponzi scheme or fraud.' },
  { pattern: /your\s+account\s+(will\s+be|is\s+being)\s+(blocked|suspended|frozen)/i, label: 'Account blocking threat', risk: 'dangerous', weight: 25, explanation: 'Banks never threaten to block accounts via SMS/WhatsApp. This is a phishing attempt.' },
  { pattern: /(share|send|give)\s+(your\s+)?(otp|pin|password|cvv)/i, label: 'OTP/password request', risk: 'dangerous', weight: 30, explanation: 'No bank, company, or government agency will ever ask for your OTP, PIN, or password.' },
  { pattern: /click\s+(this|the|here)\s*(link|url)?/i, label: 'Suspicious link request', risk: 'dangerous', weight: 15, explanation: 'Phishing links can steal your banking credentials. Never click links in unsolicited messages.' },
  { pattern: /(lottery|prize|winner|jackpot|congratulation)/i, label: 'Prize/lottery scam', risk: 'dangerous', weight: 25, explanation: 'You cannot win a lottery you never entered. This is a classic advance-fee scam.' },
  { pattern: /₹\s*\d+\s*(lakh|crore|lac)\s*(per|every)?\s*(month|day|week)/i, label: 'Unrealistic income promise', risk: 'dangerous', weight: 20, explanation: 'Promises of massive passive income are classic investment fraud signals.' },
  { pattern: /(double|triple)\s+(your\s+)?(money|investment|amount)/i, label: 'Money doubling scheme', risk: 'dangerous', weight: 25, explanation: 'Money doubling schemes are illegal and always result in total loss.' },
  { pattern: /limited\s+(time|seats|spots|offer)/i, label: 'Artificial scarcity pressure', risk: 'suspicious', weight: 10, explanation: 'Creating false urgency is a manipulation tactic to prevent you from thinking clearly.' },

  // Suspicious - Medium risk
  { pattern: /no\s+hidden\s+fees/i, label: 'Hidden fee denial', risk: 'suspicious', weight: 10, explanation: 'When a product specifically claims "no hidden fees," it often means there ARE fees buried in the fine print.' },
  { pattern: /only\s+(for\s+)?today/i, label: 'Today-only pressure', risk: 'suspicious', weight: 12, explanation: 'Legitimate financial products don\'t expire in a day. This is a pressure tactic.' },
  { pattern: /(hurry|rush|act\s+now|don'?t\s+miss|last\s+chance)/i, label: 'Urgency/FOMO language', risk: 'suspicious', weight: 12, explanation: 'Creating urgency prevents careful decision-making. Good financial products don\'t need panic.' },
  { pattern: /join\s+(now|today|immediately)/i, label: 'Aggressive join pressure', risk: 'suspicious', weight: 8, explanation: 'Aggressive recruitment language is common in MLM and pyramid schemes.' },
  { pattern: /(refer|invite)\s+\d+\s+(friends|people|members)/i, label: 'Referral requirement', risk: 'suspicious', weight: 15, explanation: 'Mandatory referrals are a hallmark of pyramid schemes.' },
  { pattern: /whatsapp\s*(group|link|join)/i, label: 'WhatsApp group recruitment', risk: 'suspicious', weight: 10, explanation: 'Financial scammers often operate through WhatsApp groups to create social pressure.' },
  { pattern: /(zero|0)\s*(%|percent)\s*interest/i, label: 'Zero interest claim', risk: 'suspicious', weight: 12, explanation: 'Zero interest usually means the cost is hidden in processing fees, insurance charges, or inflated product prices.' },
  { pattern: /pre-?approved/i, label: 'Pre-approved claim', risk: 'suspicious', weight: 8, explanation: 'Pre-approved offers from unknown lenders often have unfavorable terms in the fine print.' },
  { pattern: /(contact|call|gallery|sms|photo)\s*(access|permission)/i, label: 'Excessive app permissions', risk: 'dangerous', weight: 20, explanation: 'Loan apps that access your contacts and photos use them for harassment and blackmail if you can\'t pay.' },
  { pattern: /(work\s+from\s+home|earn\s+from\s+home|easy\s+money)/i, label: 'Easy money scheme', risk: 'suspicious', weight: 15, explanation: 'Work-from-home earning schemes are often fronts for data harvesting or advance-fee fraud.' },
];

export function analyzeThreatText(text) {
  const flags = threatPatterns
    .filter((item) => item.pattern.test(text))
    .map((item) => ({
      label: item.label,
      risk: item.risk,
      weight: item.weight,
      explanation: item.explanation,
    }));

  // Calculate trust score
  const totalWeight = flags.reduce((sum, f) => sum + f.weight, 0);
  const score = Math.max(5, 100 - Math.min(95, totalWeight));

  // Determine verdict
  let verdict;
  if (score >= 70) verdict = 'safe';
  else if (score >= 40) verdict = 'suspicious';
  else verdict = 'dangerous';

  // Build explanation
  let explanation;
  if (flags.length === 0) {
    explanation = 'This message does not contain the most common predatory or scam signals from our database of 20+ patterns. However, always exercise caution — verify the sender\'s identity, check if the company is RBI-registered, and never share personal financial information with unknown parties.';
  } else {
    const dangerous = flags.filter((f) => f.risk === 'dangerous');
    const suspicious = flags.filter((f) => f.risk === 'suspicious');

    const parts = [];
    if (dangerous.length > 0) {
      parts.push(`🚨 **${dangerous.length} DANGEROUS signal${dangerous.length > 1 ? 's' : ''}** found:`);
      dangerous.forEach((f) => parts.push(`  • **${f.label}**: ${f.explanation}`));
    }
    if (suspicious.length > 0) {
      parts.push(`⚠️ **${suspicious.length} SUSPICIOUS signal${suspicious.length > 1 ? 's' : ''}** found:`);
      suspicious.forEach((f) => parts.push(`  • **${f.label}**: ${f.explanation}`));
    }

    parts.push('\n**🛡️ VittGuru Advice:**');
    if (verdict === 'dangerous') {
      parts.push('❌ **DO NOT engage with this offer.** Block the sender immediately. If you\'ve already shared any personal information, change your passwords and contact your bank.');
    } else if (verdict === 'suspicious') {
      parts.push('⚠️ Proceed with extreme caution. Verify the company on the RBI website (rbi.org.in) before sharing any information. Ask a trusted family member or advisor before acting.');
    }

    explanation = parts.join('\n');
  }

  return {
    trustScore: score,
    verdict,
    redFlags: flags,
    explanation,
    patternsScanned: threatPatterns.length,
    timestamp: new Date().toISOString(),
  };
}
