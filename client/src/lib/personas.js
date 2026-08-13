export const PERSONAS = {
  student: {
    id: 'student',
    emoji: '🎓',
    gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    literacyDefault: 'simple',
    voiceFirst: false,
    quickActions: ['budget_basics', 'avoid_scams', 'first_savings'],
  },
  employee: {
    id: 'employee',
    emoji: '💼',
    gradient: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
    literacyDefault: 'standard',
    voiceFirst: false,
    quickActions: ['tax_saving', 'insurance', 'investment_basics'],
  },
  gig_worker: {
    id: 'gig_worker',
    emoji: '🏍️',
    gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
    literacyDefault: 'simple',
    voiceFirst: false,
    quickActions: ['emergency_fund', 'loan_scam_check', 'income_smoothing'],
  },
  farmer: {
    id: 'farmer',
    emoji: '🌾',
    gradient: 'linear-gradient(135deg, #10b981, #059669)',
    literacyDefault: 'simple',
    voiceFirst: true,
    quickActions: ['crop_insurance', 'govt_schemes', 'loan_awareness'],
  },
  visually_impaired: {
    id: 'visually_impaired',
    emoji: '👁️',
    gradient: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    literacyDefault: 'simple',
    voiceFirst: true,
    quickActions: ['voice_chat', 'scam_check', 'listen_lesson'],
  },
  disabled: {
    id: 'disabled',
    emoji: '♿',
    gradient: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    literacyDefault: 'simple',
    voiceFirst: true,
    quickActions: ['easy_chat', 'large_text_help', 'guardian_support'],
  },
  beginner: {
    id: 'beginner',
    emoji: '📖',
    gradient: 'linear-gradient(135deg, #14b8a6, #10b981)',
    literacyDefault: 'simple',
    voiceFirst: true,
    quickActions: ['what_is_saving', 'is_this_safe', 'talk_to_guru'],
  },
  supervised: {
    id: 'supervised',
    emoji: '🛡️',
    gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    literacyDefault: 'simple',
    voiceFirst: false,
    guardianMode: true,
    quickActions: ['safe_learning', 'scam_check', 'ask_guardian'],
  },
};

export const PERSONA_LIST = Object.values(PERSONAS);

export const QUICK_ACTION_PROMPTS = {
  budget_basics: 'Teach me simple budgeting as a student',
  avoid_scams: 'How do I avoid online money scams?',
  first_savings: 'How can I start saving my first ₹500?',
  tax_saving: 'Explain tax saving options simply',
  insurance: 'What insurance do salaried employees need?',
  investment_basics: 'Explain mutual funds and SIP simply',
  emergency_fund: 'Help me build an emergency fund with irregular income',
  loan_scam_check: 'How do I know if a loan app is fake?',
  income_smoothing: 'How do I manage money when income changes every week?',
  crop_insurance: 'Explain crop insurance for farmers in simple words',
  govt_schemes: 'What government schemes help farmers with money?',
  loan_awareness: 'How do I avoid bad loans as a farmer?',
  voice_chat: 'Explain my finances in simple spoken language',
  scam_check: 'Is this message a scam? Help me check safely',
  listen_lesson: 'Teach me one money lesson I can listen to',
  easy_chat: 'Talk to me in very simple words about saving money',
  large_text_help: 'Help me understand money without difficult words',
  guardian_support: 'Explain money topics suitable for learning with family help',
  what_is_saving: 'What is saving? Explain like I am new to this',
  is_this_safe: 'Help me check if a money offer is safe',
  talk_to_guru: 'Namaste, please help me with my money questions simply',
  safe_learning: 'Teach me about money in safe, simple steps',
  ask_guardian: 'What money topics should I discuss with my guardian?',
};

export function getPersonaConfig(id) {
  return PERSONAS[id] || PERSONAS.beginner;
}
