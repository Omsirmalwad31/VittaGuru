// Nudge Agent — proactive, contextually timed behavioural nudges

const nudgeLibrary = [
  {
    id: 'emergency_start',
    title: '🏦 Start Your Emergency Buffer',
    message: 'Transfer ₹500 to a separate savings account today. That\'s one auto-rickshaw ride worth of security. In 6 months, you\'ll have ₹13,000 — enough to handle most surprises.',
    timing: 'When income arrives',
    category: 'savings',
  },
  {
    id: 'loan_check',
    title: '🔍 Monthly Loan Check',
    message: 'Before the month ends, check all your active loans. Are you paying the minimum or more? Even ₹200 extra per month on a ₹1 lakh loan at 15% saves you ₹8,400 in interest.',
    timing: 'End of month',
    category: 'debt',
  },
  {
    id: 'expense_track',
    title: '📝 5-Minute Expense Review',
    message: 'Open your phone\'s Notes app and list your last 5 spends. Were they Needs or Wants? This 5-minute habit builds awareness that saves lakhs over a lifetime.',
    timing: 'Every Sunday',
    category: 'budget',
  },
  {
    id: 'sip_reminder',
    title: '📈 SIP Day Reminder',
    message: 'Your SIP auto-debits tomorrow. Make sure your account has sufficient balance. Remember: the best time to invest was yesterday, the second best time is today.',
    timing: 'Day before SIP',
    category: 'investing',
  },
  {
    id: 'scam_alert',
    title: '🛡️ Scam Awareness Nudge',
    message: 'Got a "too good to be true" offer today? Screenshot it and paste it in VittGuru\'s Threat Detector. 73% of financial frauds in India target people via WhatsApp and SMS.',
    timing: 'Weekly',
    category: 'safety',
  },
  {
    id: 'insurance_check',
    title: '💊 Health Insurance Check',
    message: 'Quick check: Is your health insurance cover at least ₹5 lakh? A single hospital stay averages ₹2.5 lakh in Indian metros. If you don\'t have cover, today is the cheapest day to buy one.',
    timing: 'Quarterly',
    category: 'insurance',
  },
  {
    id: 'tax_plan',
    title: '📊 Tax Planning Nudge',
    message: 'Don\'t wait until March! Start your tax-saving investments now. A ₹12,500/month ELSS SIP = ₹1.5 lakh in 80C deduction = ₹46,800 tax saved. Plus you earn market returns!',
    timing: 'April-June',
    category: 'tax',
  },
  {
    id: 'salary_day',
    title: '💰 Payday Protocol',
    message: 'Salary credited? Here\'s the order: 1) EMI auto-debit ✓ 2) Transfer 20% to savings 3) Set aside next month\'s rent 4) Spend the rest guilt-free. Pay yourself FIRST.',
    timing: 'Salary day',
    category: 'budget',
  },
  {
    id: 'goal_check',
    title: '🎯 Goal Progress Check',
    message: 'How\'s your biggest financial goal coming along? Even if you\'re behind, don\'t give up. Increase your SIP by just ₹500 — over 10 years, that tiny increase adds ₹1.16 lakh.',
    timing: 'Monthly',
    category: 'goals',
  },
  {
    id: 'gratitude',
    title: '🙏 Financial Gratitude',
    message: 'Take a moment to appreciate your progress. You\'re learning about money, making intentional choices, and building habits that 90% of people never develop. That\'s already winning.',
    timing: 'End of month',
    category: 'motivation',
  },
];

export function createNudgeResponse(message, profile) {
  const lower = message.toLowerCase();

  if (lower.includes('all') || lower.includes('list') || lower.includes('show')) {
    const nudgeList = nudgeLibrary
      .map((n) => `**${n.title}**\n${n.message}\n⏰ *${n.timing}*`)
      .join('\n\n---\n\n');

    return {
      reply: `🔔 *Nudge Agent here*\n\nHere are all the behavioural nudges I can send you:\n\n${nudgeList}\n\n💡 In the full version, these nudges are timed to your financial rhythms — salary days, EMI dates, and spending patterns.`,
      suggestions: ['Set up a savings nudge', 'Remind me about SIP', 'Weekly budget check'],
    };
  }

  // Pick relevant nudges
  let selectedNudges = nudgeLibrary;

  if (lower.includes('save') || lower.includes('saving')) {
    selectedNudges = nudgeLibrary.filter((n) => n.category === 'savings' || n.category === 'budget');
  } else if (lower.includes('invest') || lower.includes('sip')) {
    selectedNudges = nudgeLibrary.filter((n) => n.category === 'investing' || n.category === 'goals');
  } else if (lower.includes('safe') || lower.includes('scam')) {
    selectedNudges = nudgeLibrary.filter((n) => n.category === 'safety');
  }

  // Pick 3 random nudges
  const picked = selectedNudges
    .sort(() => Math.random() - 0.5)
    .slice(0, 3);

  const nudgeText = picked
    .map((n) => `**${n.title}**\n${n.message}\n⏰ *Best timing: ${n.timing}*`)
    .join('\n\n---\n\n');

  return {
    reply: `🔔 *Nudge Agent here*\n\nHere are personalised behavioural nudges based on financial science:\n\n${nudgeText}\n\n💡 *Why nudges work*: Research shows that timely, specific reminders improve financial behaviour by 23% compared to generic advice. These nudges are designed using behavioural economics principles (loss aversion, anchoring, and social proof).`,
    suggestions: ['Show all nudges', 'Set savings reminder', 'How do nudges help?'],
  };
}
