const profileOptions = {
  emotional: {
    save_immediately: { label: 'Cautious Guardian', emoji: '🛡️' },
    balance_spend_save: { label: 'Balanced Navigator', emoji: '⚖️' },
    bills_first: { label: 'Responsible Planner', emoji: '📋' },
    celebrate: { label: 'Optimistic Adventurer', emoji: '🎉' },
  },
  vulnerability: {
    not_enough_saved: 'Emergency Fund Gap',
    hidden_fees: 'Predatory Products',
    dont_understand: 'Financial Literacy',
    irregular_income: 'Income Volatility',
  },
  learning: {
    narrative: 'Storyteller',
    numeric: 'Data Analyst',
    step_by_step: 'Action Taker',
    audio: 'Active Listener',
  },
  trust: {
    can_i_afford: 'Analytical Assessor',
    will_they_repay: 'Trust Verifier',
    relationships_first: 'Heart-First Connector',
    help_find_solution: 'Problem Solver',
  },
};

const narratives = {
  'Cautious Guardian': (name) => `You're careful with money, ${name} — and that's a superpower. You don't fall for flashy promises, and you value security above all else. Your real opportunity isn't just saving — it's making your savings work harder for you. VittGuru will help you explore safe, growth-oriented options that match your cautious wisdom.`,
  'Balanced Navigator': (name) => `You have a rare gift, ${name} — you know when to enjoy money and when to protect it. You understand that life needs both security and joy. Your balance is your strength. VittGuru will help you optimise that balance — ensuring your fun spending never compromises your financial safety net.`,
  'Responsible Planner': (name) => `You're the backbone of your family's finances, ${name}. Bills get paid, obligations are met, and you carry that responsibility with quiet strength. But sometimes, you forget to plan for yourself. VittGuru will help you build breathing room — so you're not just surviving month to month, but thriving.`,
  'Optimistic Adventurer': (name) => `Your optimism is infectious, ${name}! You believe good things are coming, and that energy attracts opportunity. But sometimes, optimism can leave you unprepared for surprises. VittGuru will help you channel that positive energy into building a safety net that protects your adventurous spirit.`,
};

export function buildFinancialMirror(answers, name, persona = 'beginner') {
  const emotional = profileOptions.emotional[answers[0]] || profileOptions.emotional.balance_spend_save;
  const vulnerability = profileOptions.vulnerability[answers[2]] || profileOptions.vulnerability.dont_understand;
  const learningStyle = profileOptions.learning[answers[3]] || profileOptions.learning.narrative;
  const trustProfile = profileOptions.trust[answers[1]] || profileOptions.trust.can_i_afford;

  return {
    narrative: narratives[emotional.label](name),
    emotionalPattern: `${emotional.emoji} ${emotional.label}`,
    vulnerability: `⚠️ ${vulnerability}`,
    learningStyle: `📖 ${learningStyle}`,
    trustProfile: `🔒 ${trustProfile}`,
    persona,
  };
}
