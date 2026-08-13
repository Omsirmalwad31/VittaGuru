// Financial Educator Agent — delivers adaptive micro-lessons

const lessons = {
  mutual_fund: {
    title: 'Mutual Funds — Your First Step to Investing',
    content: `**What is a Mutual Fund?**

Imagine 100 people pooling money into one big pot. A professional manager invests that pot across many companies. Your ₹500 gets diversified across 50+ stocks automatically.

**Why it matters for you:**
• Start with just ₹500/month via SIP (Systematic Investment Plan)
• Professional management — you don't need to pick stocks
• Regulated by SEBI — your money is protected by law
• Can withdraw anytime (in most funds)

**Types you should know:**
| Type | Risk | Best For |
|------|------|----------|
| Liquid Fund | Very Low | Emergency fund parking |
| Index Fund | Medium | Long-term wealth (5+ years) |
| ELSS | Medium | Tax saving under 80C |
| Debt Fund | Low | 1-3 year goals |

**Common myth busted:** "Mutual funds are only for rich people" — False! SIPs start at ₹100/month.

💡 *VittGuru recommends*: Start a ₹500 SIP in an index fund. In 10 years at 12% returns, that becomes ₹1.15 lakh.`,
  },

  sip: {
    title: 'SIP — The Power of Small, Regular Investing',
    content: `**What is SIP?**

SIP (Systematic Investment Plan) automatically invests a fixed amount every month into a mutual fund. It's like a recurring deposit, but with growth potential.

**The magic of compounding:**
• ₹1,000/month for 20 years at 12% = **₹9.99 lakh** (you invested only ₹2.4 lakh!)
• ₹2,000/month for 15 years at 12% = **₹10.07 lakh**
• ₹5,000/month for 10 years at 12% = **₹11.61 lakh**

**How to start:**
1. Open a demat account (Groww, Zerodha, Kuvera — all free)
2. Complete KYC with Aadhaar + PAN
3. Choose an index fund (Nifty 50 or Nifty Next 50)
4. Set auto-debit for ₹500+ on payday

**When to stop?** Never sell in panic. SIP works best when you stay consistent through ups and downs.`,
  },

  insurance: {
    title: 'Insurance — Protecting What Matters',
    content: `**Insurance is NOT an investment. It's protection.**

**Health Insurance:**
• A single hospital stay can cost ₹2-10 lakh
• Get at least ₹5 lakh family floater cover
• Best to buy before age 30 (cheaper premiums)
• Company insurance is NOT enough — it stops when you leave

**Term Life Insurance:**
• Pure protection: pays your family if something happens to you
• ₹1 crore cover costs just ₹500-700/month for a 25-year-old
• **NEVER buy ULIP or endowment plans** — they mix insurance + investment badly

**ULIP vs Term + Mutual Fund:**
| Feature | ULIP | Term + MF |
|---------|------|-----------|
| Annual cost | ₹50,000+ | ₹8,000 + ₹12,000 |
| Insurance cover | ₹10 lakh | ₹1 crore |
| Returns | 6-8% | 10-14% |
| Flexibility | Low | High |
| Transparency | Low | High |

💡 *VittGuru says*: "Buy term insurance, invest the rest in mutual funds."`,
  },

  loan_awareness: {
    title: 'Loan Awareness — Before You Borrow',
    content: `**Before taking ANY loan, ask these 5 questions:**

1. **What is the effective interest rate?** (Not just "flat rate" — ask for reducing balance rate)
2. **What are the processing fees?** (Should be <2% of loan amount)
3. **What happens if I miss an EMI?** (Check penalty clauses)
4. **Can I prepay without penalty?** (Always ask!)
5. **Is the lender RBI-registered?** (Check on rbi.org.in)

**Red flags in loan offers:**
🚩 "No credit check required"
🚩 "Instant approval in 5 minutes"
🚩 "Just pay ₹99 processing fee"
🚩 They ask for your contacts/gallery access
🚩 Interest rate not clearly mentioned

**Loan comparison cheat sheet:**
| Source | Typical Rate | Trust Level |
|--------|-------------|-------------|
| Bank personal loan | 10-15% | ✅ High |
| NBFC (Bajaj, etc.) | 12-18% | ✅ Medium |
| Digital lending app | 15-36% | ⚠️ Verify |
| Instant loan app | 30-100%+ | 🚩 Avoid |

💡 *Remember*: If a loan app asks to access your contacts or photos — DELETE IT immediately.`,
  },

  tax_saving: {
    title: 'Tax Saving — Keep More of Your Money',
    content: `**Section 80C — Save up to ₹46,800 in tax per year**

You can claim deductions up to ₹1.5 lakh under 80C. Here's the smartest order:

1. **EPF** (if salaried) — Already deducted, counts towards 80C
2. **ELSS Mutual Fund** — Best returns (12-15%), 3-year lock-in (shortest!)
3. **PPF** — Safe, 7.1% return, 15-year lock-in
4. **Term Insurance Premium** — Protection + tax saving
5. **NPS** — Extra ₹50,000 deduction under 80CCD(1B)

**DON'T do these for tax saving:**
❌ Don't buy insurance for tax saving (ULIP, endowment)
❌ Don't lock money in 5-year FD (low returns)
❌ Don't panic-invest in March

**New Tax Regime vs Old:**
If your deductions (80C + HRA + others) exceed ₹3.75 lakh → Old regime is better
Otherwise → New regime is simpler and often better

💡 *Start in April, not March!* Spread your tax-saving investments across the year via SIP.`,
  },
};

const topicKeywords = {
  mutual_fund: ['mutual fund', 'mf', 'fund', 'invest', 'sip', 'stock', 'equity', 'nifty', 'sensex'],
  sip: ['sip', 'systematic', 'monthly invest', 'auto invest', 'recurring'],
  insurance: ['insurance', 'health', 'term', 'ulip', 'endowment', 'lic', 'premium', 'cover', 'claim'],
  loan_awareness: ['loan', 'borrow', 'emi', 'credit', 'debt', 'interest rate', 'nbfc', 'lending'],
  tax_saving: ['tax', '80c', '80d', 'deduction', 'itr', 'income tax', 'elss', 'ppf', 'nps'],
};

function findBestTopic(message) {
  const lower = message.toLowerCase();
  let bestTopic = null;
  let bestScore = 0;

  for (const [topic, keywords] of Object.entries(topicKeywords)) {
    const score = keywords.filter((kw) => lower.includes(kw)).length;
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  return bestTopic;
}

export function createEducatorResponse(message, profile) {
  const topic = findBestTopic(message);

  if (topic && lessons[topic]) {
    const lesson = lessons[topic];
    return {
      reply: `📚 *Financial Educator here*\n\n## ${lesson.title}\n\n${lesson.content}`,
      suggestions: getRelatedSuggestions(topic),
    };
  }

  // General education response
  return {
    reply: `📚 *Financial Educator here*\n\nI can teach you about many financial topics! Here are my most popular lessons:\n\n1. 💰 **Mutual Funds & SIP** — Start investing with ₹500/month\n2. 🛡️ **Insurance Basics** — Why term plan beats ULIP every time\n3. 🏦 **Loan Awareness** — Spot predatory lenders before signing\n4. 📊 **Tax Saving** — Save up to ₹46,800/year legally\n5. 💡 **Budgeting** — The 50-30-20 rule explained simply\n\nJust ask about any topic, like "What is a mutual fund?" or "How does insurance work?"`,
    suggestions: ['Explain mutual funds', 'How does SIP work?', 'ULIP vs mutual fund', 'How to save tax?'],
  };
}

function getRelatedSuggestions(currentTopic) {
  const related = {
    mutual_fund: ['How does SIP work?', 'What about tax saving?', 'ULIP vs mutual fund'],
    sip: ['What is a mutual fund?', 'How much should I invest?', 'Index fund vs active fund'],
    insurance: ['ULIP vs term + MF', 'How much health cover?', 'Best term insurance?'],
    loan_awareness: ['How to check if loan app is safe?', 'What is CIBIL score?', 'EMI calculator'],
    tax_saving: ['What is ELSS?', 'NPS benefits explained', 'Old vs new tax regime'],
  };
  return related[currentTopic] || ['Teach me about investing', 'How to budget?', 'Insurance basics'];
}
