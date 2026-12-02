import { useMemo, useState } from 'react';
import { Calculator, PiggyBank, WalletCards, Landmark, Target, Trash2 } from 'lucide-react';
import PageGuide from '../components/PageGuide';
import { useMoneyToolsStore } from '../store/store';
import './MoneyTools.css';

const currency = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format(Number.isFinite(value) ? value : 0);

export default function MoneyTools() {
  const [tab, setTab] = useState('budget');
  const [income, setIncome] = useState(30000);
  const [loanAmount, setLoanAmount] = useState(100000);
  const [annualRate, setAnnualRate] = useState(12);
  const [tenure, setTenure] = useState(12);
  const [goalName, setGoalName] = useState('Emergency fund');
  const [goalAmount, setGoalAmount] = useState(50000);
  const [savedAmount, setSavedAmount] = useState(5000);
  const [months, setMonths] = useState(12);
  const { savingsGoal, setSavingsGoal, clearSavingsGoal } = useMoneyToolsStore();

  const emi = useMemo(() => {
    const principal = Number(loanAmount) || 0;
    const monthlyRate = (Number(annualRate) || 0) / 100 / 12;
    const count = (Number(tenure) || 0);
    if (!principal || !count) return 0;
    if (monthlyRate === 0) return principal / count;
    return principal * monthlyRate * ((1 + monthlyRate) ** count) / (((1 + monthlyRate) ** count) - 1);
  }, [loanAmount, annualRate, tenure]);

  const totalLoanCost = emi * (Number(tenure) || 0);
  const monthlyGoal = Math.max(0, (Number(goalAmount) || 0) - (Number(savedAmount) || 0)) / (Number(months) || 1);

  const saveGoal = () => {
    setSavingsGoal({
      name: goalName,
      target: Number(goalAmount),
      saved: Number(savedAmount),
      months: Number(months),
      monthly: monthlyGoal,
    });
  };

  return (
    <div className="money-tools-page">
      <div className="container">
        <PageGuide guideKey="tools" icon={Calculator} />
        <section className="tools-header page-section glass-card">
          <div>
            <span className="eyebrow">Practical calculators</span>
            <h1>Money Tools</h1>
            <p>Plan spending, compare loans, and turn savings goals into a monthly target.</p>
          </div>
          <Calculator size={42} />
        </section>

        <div className="tools-tabs" role="tablist" aria-label="Money tools">
          <button className={tab === 'budget' ? 'active' : ''} onClick={() => setTab('budget')}>
            <WalletCards size={18} /> 50/30/20 Budget
          </button>
          <button className={tab === 'loan' ? 'active' : ''} onClick={() => setTab('loan')}>
            <Landmark size={18} /> EMI Calculator
          </button>
          <button className={tab === 'goal' ? 'active' : ''} onClick={() => setTab('goal')}>
            <Target size={18} /> Savings Goal
          </button>
        </div>

        {tab === 'budget' && (
          <section className="tool-panel glass-card">
            <div className="tool-inputs">
              <label>Monthly take-home income
                <input type="number" min="0" value={income} onChange={(e) => setIncome(e.target.value)} />
              </label>
            </div>
            <div className="allocation-grid">
              <article><span>Needs · 50%</span><strong>{currency(income * 0.5)}</strong><p>Rent, food, bills, transport</p></article>
              <article><span>Wants · 30%</span><strong>{currency(income * 0.3)}</strong><p>Entertainment and lifestyle</p></article>
              <article><span>Savings · 20%</span><strong>{currency(income * 0.2)}</strong><p>Emergency fund and investments</p></article>
            </div>
          </section>
        )}

        {tab === 'loan' && (
          <section className="tool-panel glass-card">
            <div className="tool-inputs three-columns">
              <label>Loan amount
                <input type="number" min="0" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
              </label>
              <label>Annual interest (%)
                <input type="number" min="0" step="0.1" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} />
              </label>
              <label>Tenure (months)
                <input type="number" min="1" value={tenure} onChange={(e) => setTenure(e.target.value)} />
              </label>
            </div>
            <div className="emi-result">
              <PiggyBank size={28} />
              <div><span>Estimated monthly EMI</span><strong>{currency(emi)}</strong></div>
              <div><span>Total cost of loan</span><strong>{currency(totalLoanCost)}</strong></div>
              <p>EMI is an estimate. Banks may add fees, insurance, or taxes.</p>
            </div>
          </section>
        )}

        {tab === 'goal' && (
          <section className="tool-panel glass-card">
            <div className="tool-inputs two-columns">
              <label>Goal name
                <input type="text" value={goalName} onChange={(e) => setGoalName(e.target.value)} />
              </label>
              <label>Target amount
                <input type="number" min="0" value={goalAmount} onChange={(e) => setGoalAmount(e.target.value)} />
              </label>
              <label>Already saved
                <input type="number" min="0" value={savedAmount} onChange={(e) => setSavedAmount(e.target.value)} />
              </label>
              <label>Time available (months)
                <input type="number" min="1" value={months} onChange={(e) => setMonths(e.target.value)} />
              </label>
            </div>
            <div className="goal-result">
              <div>
                <span>Required every month</span>
                <strong>{currency(monthlyGoal)}</strong>
              </div>
              <button className="btn btn-primary" onClick={saveGoal}>Save this goal</button>
            </div>
            {savingsGoal && (
              <div className="saved-goal">
                <div>
                  <strong>{savingsGoal.name}</strong>
                  <span>{currency(savingsGoal.saved)} of {currency(savingsGoal.target)} · {savingsGoal.months} months</span>
                </div>
                <button className="icon-button" onClick={clearSavingsGoal} aria-label="Delete saved goal"><Trash2 size={18} /></button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
