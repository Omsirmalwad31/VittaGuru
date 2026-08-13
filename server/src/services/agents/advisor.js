// Decision Advisor Agent — 3-scenario simulation for financial decisions

export function createAdvisorResponse(message, profile) {
  const lower = message.toLowerCase();

  if (lower.includes('ulip') || (lower.includes('insurance') && lower.includes('invest'))) {
    return {
      reply: `📊 *Decision Advisor here*\n\n## ULIP vs Term Insurance + Mutual Fund\n\nLet me simulate three scenarios for investing ₹50,000/year over 20 years:\n\n### Option A: ULIP\n| Scenario | Return Rate | Final Value | Insurance Cover |\n|----------|-------------|-------------|------------------|\n| 🟢 Best | 10% | ₹28.6 lakh | ₹10 lakh |\n| 🟡 Realistic | 7% | ₹20.5 lakh | ₹10 lakh |\n| 🔴 Worst | 4% | ₹14.9 lakh | ₹10 lakh |\n\n### Option B: Term Insurance (₹8,000/yr) + Index Fund SIP (₹42,000/yr)\n| Scenario | Return Rate | Final Value | Insurance Cover |\n|----------|-------------|-------------|------------------|\n| 🟢 Best | 14% | ₹59.2 lakh | ₹1 Crore |\n| 🟡 Realistic | 12% | ₹44.7 lakh | ₹1 Crore |\n| 🔴 Worst | 8% | ₹24.3 lakh | ₹1 Crore |\n\n### ✅ VittGuru Recommendation\n**Option B wins in every scenario.** You get 10x more insurance cover AND higher returns. ULIP charges 2-4% in fund management fees that eat your returns silently.\n\n> "Never mix insurance with investment. Buy term, invest the rest."`,
      suggestions: ['How to buy term insurance?', 'Best index fund for SIP?', 'What is ELSS?'],
    };
  }

  if (lower.includes('fd') || lower.includes('fixed deposit')) {
    return {
      reply: `📊 *Decision Advisor here*\n\n## Fixed Deposit vs SIP — ₹10,000/month over 10 years\n\n### Option A: Bank FD at 7%\n| Scenario | Rate | After 10 Years | After Tax (30%) |\n|----------|------|----------------|------------------|\n| 🟡 Fixed | 7% | ₹17.3 lakh | ₹14.9 lakh |\n\n### Option B: Index Fund SIP\n| Scenario | Return Rate | After 10 Years | After Tax (LTCG) |\n|----------|-------------|----------------|--------------------|\n| 🟢 Best | 15% | ₹27.5 lakh | ₹26.3 lakh |\n| 🟡 Realistic | 12% | ₹23.2 lakh | ₹22.1 lakh |\n| 🔴 Worst | 8% | ₹18.3 lakh | ₹17.6 lakh |\n\n### ✅ VittGuru Recommendation\n• **Short-term (< 3 years)**: FD is safer — choose this\n• **Long-term (5+ years)**: SIP beats FD even in worst case\n• **Emergency fund**: Use liquid fund (better than FD, instant access)\n\n💡 The real enemy is **inflation** (6-7%). Your FD at 7% barely beats inflation after tax. SIP grows your money above inflation.`,
      suggestions: ['What is a liquid fund?', 'How to start SIP?', 'Tax on FD returns'],
    };
  }

  if (lower.includes('loan') || lower.includes('borrow') || lower.includes('emi')) {
    return {
      reply: `📊 *Decision Advisor here*\n\n## Should You Take This Loan?\n\nBefore deciding, let me run a 3-scenario analysis. Tell me:\n\n1. **Loan amount**: How much do you need?\n2. **Interest rate offered**: What % did they quote?\n3. **Tenure**: How many months/years?\n4. **Purpose**: What's it for?\n\nIn the meantime, here's a general framework:\n\n### ✅ Good reasons to borrow:\n• Education that increases earning potential\n• Medical emergency (after exhausting emergency fund)\n• Home purchase (with <40% of income as EMI)\n\n### ❌ Bad reasons to borrow:\n• Lifestyle purchases (phone, vacation)\n• To invest (leverage = high risk)\n• To repay another loan (debt spiral!)\n\n### EMI Rule of Thumb:\nTotal EMIs should be **less than 30%** of your monthly income.\n\n| Monthly Income | Max Safe EMI | Danger Zone |\n|---------------|-------------|-------------|\n| ₹20,000 | ₹6,000 | >₹8,000 |\n| ₹40,000 | ₹12,000 | >₹16,000 |\n| ₹60,000 | ₹18,000 | >₹24,000 |`,
      suggestions: ['Check if a loan offer is safe', 'What is CIBIL score?', 'How to compare loan options'],
    };
  }

  if (lower.includes('invest') || lower.includes('where') || lower.includes('start')) {
    return {
      reply: `📊 *Decision Advisor here*\n\n## Where Should You Start Investing?\n\nHere's my recommendation based on your time horizon:\n\n### 📋 Investment Priority Ladder\n\n| Priority | What | Amount | Why |\n|----------|------|--------|-----|\n| 1️⃣ | Emergency Fund | 3 months expenses | Safety net |\n| 2️⃣ | Term Insurance | ₹500-800/month | Family protection |\n| 3️⃣ | Health Insurance | ₹800-1200/month | Medical safety |\n| 4️⃣ | Index Fund SIP | ₹1,000+/month | Long-term wealth |\n| 5️⃣ | PPF/ELSS | As per tax need | Tax saving |\n| 6️⃣ | Gold (Digital) | 5-10% of portfolio | Diversification |\n\n### 3-Scenario Simulation: ₹5,000/month SIP\n| Scenario | 10 Years | 20 Years | 30 Years |\n|----------|----------|----------|----------|\n| 🟢 15% | ₹13.7L | ₹75.8L | ₹3.5 Cr |\n| 🟡 12% | ₹11.6L | ₹49.9L | ₹1.76 Cr |\n| 🔴 8% | ₹9.2L | ₹29.5L | ₹74.5L |\n\n💡 *Start with Priority 1. Don't skip to 4!*`,
      suggestions: ['How to open demat account?', 'ELSS vs PPF', 'What is index fund?'],
    };
  }

  // Generic advisor response
  return {
    reply: `📊 *Decision Advisor here*\n\nI can help you make smarter financial decisions using 3-scenario analysis (best case, realistic, worst case).\n\n**Popular comparisons I can run:**\n• 💡 ULIP vs Term + Mutual Fund\n• 🏦 FD vs SIP (Fixed Deposit vs Mutual Fund)\n• 🏠 Rent vs Buy (Home)\n• 💳 Should I take this loan?\n• 📈 Where should I start investing?\n\nJust ask a question like "Should I invest in ULIP?" or "FD vs SIP - which is better?"`,
    suggestions: ['ULIP vs mutual fund', 'FD vs SIP comparison', 'Should I take this loan?', 'Where to start investing?'],
  };
}
