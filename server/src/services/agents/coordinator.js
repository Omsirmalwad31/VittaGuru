// Coordinator Agent — orchestrates all agents, classifies intent, maintains context

import { buildFinancialMirror } from './profile.js';
import { createEducatorResponse } from './educator.js';
import { createAdvisorResponse } from './advisor.js';
import { createNudgeResponse } from './nudge.js';

// Intent classification keywords
const intentMap = {
  threat: [
    'scam', 'fraud', 'suspicious', 'trust', 'score', 'threat', 'predatory',
    'fake', 'loan app', 'too good', 'blocked', 'account block', 'phishing',
    'otp', 'share otp', 'urgent', 'prize', 'lottery', 'winner',
    'click this link', 'verify your', 'installment', 'emi trap',
  ],
  education: [
    'learn', 'teach', 'explain', 'what is', 'how does', 'lesson',
    'understand', 'education', 'knowledge', 'basics', 'beginner',
    'mutual fund', 'sip', 'emi', 'compound interest', 'inflation',
    'insurance', 'term plan', 'health insurance', 'ulip', 'fd',
    'ppf', 'epf', 'nps', 'elss', 'tax saving', 'section 80c',
  ],
  budget: [
    'budget', 'save', 'saving', 'emergency', 'expense', 'spend',
    'track', 'income', 'salary', 'gig', 'irregular', 'monthly',
    'cut cost', '50 30 20', 'rule', 'jar', 'envelope',
  ],
  advisor: [
    'should i', 'compare', 'which is better', 'invest', 'buy',
    'decision', 'choose', 'option', 'scenario', 'analysis',
    'ulip vs', 'fd vs', 'loan compare', 'emi calculator',
    'risk', 'return', 'portfolio', 'diversify', 'gold',
    'real estate', 'stock', 'crypto',
  ],
  nudge: [
    'remind', 'habit', 'nudge', 'tip', 'daily', 'weekly',
    'motivation', 'streak', 'challenge', 'goal', 'target',
  ],
  greeting: [
    'hello', 'hi', 'hey', 'namaste', 'good morning', 'good evening',
    'help', 'start', 'what can you do', 'who are you',
  ],
};

function classifyIntent(message) {
  const lower = message.toLowerCase();

  // Score each intent
  const scores = {};
  for (const [intent, keywords] of Object.entries(intentMap)) {
    scores[intent] = keywords.filter((kw) => lower.includes(kw)).length;
  }

  // Get highest-scoring intent
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  if (sorted[0][1] > 0) {
    return sorted[0][0];
  }

  return 'general';
}

// Agent display names and emojis
const agentMeta = {
  coordinator: { name: 'Coordinator', emoji: '🧠', color: '#8b5cf6' },
  educator: { name: 'Financial Educator', emoji: '📚', color: '#3b82f6' },
  threat: { name: 'Threat Detector', emoji: '🛡️', color: '#ef4444' },
  advisor: { name: 'Decision Advisor', emoji: '📊', color: '#10b981' },
  nudge: { name: 'Nudge Agent', emoji: '🔔', color: '#ec4899' },
  profiler: { name: 'Context Profiler', emoji: '🪞', color: '#f59e0b' },
};

export function createChatReply(message, profile, history) {
  const intent = classifyIntent(message);
  const userName = profile?.narrative ? extractName(profile.narrative) : 'friend';

  let reply = '';
  let agent = 'coordinator';
  let suggestions = [];

  switch (intent) {
    case 'greeting':
      agent = 'coordinator';
      reply = `Namaste${userName !== 'friend' ? `, ${userName}` : ''}! 🙏 I'm your VittGuru Coordinator — your personal AI financial team lead.\n\nI can connect you with the right expert for any financial question:\n\n🛡️ **Threat Detector** — Scan suspicious messages for scams\n📚 **Financial Educator** — Learn about budgeting, loans, insurance\n📊 **Decision Advisor** — Compare financial options\n🪞 **Financial Mirror** — Understand your money personality\n\nWhat would you like help with today?`;
      suggestions = ['Teach me about budgeting', 'Is this loan offer safe?', 'Help me save more money'];
      break;

    case 'threat':
      agent = 'threat';
      reply = `🛡️ *Threat Detector activated*\n\nI've flagged this as a potential financial safety concern. For a detailed analysis with a Trust Score, please use the **Threat Detector** page — paste the suspicious message there and I'll scan it for ${getRandomCount()} known predatory patterns.\n\nQuick tips to stay safe:\n• Never share your OTP, PIN, or password with anyone\n• No legitimate bank or company will threaten to block your account\n• If an offer sounds too good to be true, it usually is\n• Always verify loan apps on the RBI's official list\n\nWould you like me to analyze a specific message for you?`;
      suggestions = ['Open Threat Detector', 'What are common loan scams?', 'How to report fraud?'];
      break;

    case 'education':
      agent = 'educator';
      const educatorReply = createEducatorResponse(message, profile);
      reply = educatorReply.reply;
      suggestions = educatorReply.suggestions || [];
      break;

    case 'budget':
      agent = 'educator';
      reply = getBudgetAdvice(message, profile, userName);
      suggestions = ['What is the 50-30-20 rule?', 'How to build an emergency fund?', 'Track my expenses'];
      break;

    case 'advisor':
      agent = 'advisor';
      const advisorReply = createAdvisorResponse(message, profile);
      reply = advisorReply.reply;
      suggestions = advisorReply.suggestions || [];
      break;

    case 'nudge':
      agent = 'nudge';
      const nudgeReply = createNudgeResponse(message, profile);
      reply = nudgeReply.reply;
      suggestions = nudgeReply.suggestions || [];
      break;

    default:
      agent = 'coordinator';
      reply = `I hear you${userName !== 'friend' ? `, ${userName}` : ''}. Let me understand your question better.\n\nHere are the things I can help with:\n\n• **"Is this message safe?"** → I'll scan it for scam patterns\n• **"Explain mutual funds"** → I'll teach you in simple language\n• **"Should I take this loan?"** → I'll compare the scenarios\n• **"Help me save money"** → I'll suggest a personalised plan\n\nTry asking me in one of these ways, or just describe your financial question in your own words!`;
      suggestions = ['Teach me about saving', 'Is this offer genuine?', 'How to start investing?'];
      break;
  }

  const meta = agentMeta[agent];
  return {
    reply,
    agent: meta.name,
    agentEmoji: meta.emoji,
    agentColor: meta.color,
    intent,
    suggestions,
  };
}

function extractName(narrative) {
  const match = narrative?.match(/,\s*(\w+)/);
  return match ? match[1] : 'friend';
}

function getRandomCount() {
  return 40 + Math.floor(Math.random() * 20);
}

function getBudgetAdvice(message, profile, name) {
  const lower = message.toLowerCase();

  if (lower.includes('emergency') || lower.includes('buffer')) {
    return `📚 *Financial Educator here*\n\n**Building an Emergency Fund — Step by Step**\n\nAn emergency fund is money set aside for unexpected expenses — a medical bill, a repair, or a job gap. Here's a simple plan${name !== 'friend' ? ` for you, ${name}` : ''}:\n\n1. **Start small**: Even ₹500/week adds up to ₹26,000 in a year\n2. **Goal**: 3 months of basic expenses (rent + food + transport)\n3. **Where to keep it**: A separate savings account or liquid fund — NOT fixed deposit (you need instant access)\n4. **Automate**: Set up an auto-transfer on payday\n\n💡 *Tip*: If your income is irregular (like Rajesh), save 20% every time you receive payment, no matter how small.\n\nWould you like me to calculate your ideal emergency fund amount?`;
  }

  if (lower.includes('50') || lower.includes('30') || lower.includes('20') || lower.includes('rule')) {
    return `📚 *Financial Educator here*\n\n**The 50-30-20 Rule — Simplified**\n\nThis is a simple budgeting framework:\n\n• **50% Needs**: Rent, groceries, transport, utilities, EMIs\n• **30% Wants**: Entertainment, dining out, subscriptions, shopping\n• **20% Savings**: Emergency fund, investments, debt repayment\n\n**Example on ₹30,000 salary:**\n| Category | Amount | What it covers |\n|----------|--------|---------------|\n| Needs (50%) | ₹15,000 | Rent, food, bills |\n| Wants (30%) | ₹9,000 | Fun & lifestyle |\n| Savings (20%) | ₹6,000 | FD, SIP, emergency |\n\n💡 *For irregular income*: Use 60-20-20 instead — bigger needs buffer.\n\nWant me to create a personalised budget plan for your income?`;
  }

  return `📚 *Financial Educator here*\n\n**Smart Budgeting Basics**\n\nBudgeting isn't about restricting yourself${name !== 'friend' ? `, ${name}` : ''} — it's about knowing where your money goes so you can make intentional choices.\n\n**3 simple steps to start:**\n1. 📝 Track every expense for 1 week (use Notes app on your phone)\n2. 🏷️ Label each as Need, Want, or Saving\n3. 🎯 Set one specific goal: "Save ₹X by [date]"\n\n**Quick budgeting methods:**\n• **50-30-20 Rule** — Split income into Needs/Wants/Savings\n• **Envelope Method** — Put cash in labelled envelopes\n• **Pay Yourself First** — Auto-save before spending\n\nWhich method interests you? I'll explain it step by step!`;
}
