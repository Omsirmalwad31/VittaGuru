import { useMemo, useState } from 'react';
import { Trash2, ShieldCheck } from 'lucide-react';
import { useExpenseStore } from '../store/store';
import './ExpenseTracker.css';

const currency = (value) => new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
}).format(Number.isFinite(value) ? value : 0);

const categories = ['Salary / Income', 'Food', 'Rent / Home', 'Transport', 'Bills', 'Education', 'Health', 'Shopping', 'Family', 'Savings', 'Other'];

export default function ExpenseTracker() {
  const now = new Date();
  const [month, setMonth] = useState(`${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`);
  const [type, setType] = useState('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(`${month}-${String(now.getDate()).padStart(2, '0')}`);
  const { transactions, addTransaction, deleteTransaction, clearTransactions } = useExpenseStore();

  const monthTransactions = useMemo(
    () => transactions.filter((transaction) => transaction.date.startsWith(month)),
    [transactions, month],
  );

  const income = monthTransactions.filter((item) => item.type === 'income').reduce((sum, item) => sum + item.amount, 0);
  const expenses = monthTransactions.filter((item) => item.type === 'expense').reduce((sum, item) => sum + item.amount, 0);
  const balance = income - expenses;

  const categoryTotals = useMemo(() => {
    const totals = {};
    monthTransactions.filter((item) => item.type === 'expense').forEach((item) => {
      totals[item.category] = (totals[item.category] || 0) + item.amount;
    });
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [monthTransactions]);

  const score = useMemo(() => {
    if (!income) return 0;
    const savingsRate = balance / income;
    let value = 40;
    if (savingsRate >= 0.20) value += 35;
    else if (savingsRate >= 0.10) value += 25;
    else if (savingsRate >= 0) value += 15;
    else value -= 10;
    if (expenses <= income) value += 15;
    if (monthTransactions.length >= 5) value += 10;
    return Math.max(0, Math.min(100, value));
  }, [income, balance, expenses, monthTransactions.length]);

  const actions = useMemo(() => {
    const items = [];
    if (!income) items.push('Add at least one income entry to calculate your monthly picture.');
    if (income && balance < 0) items.push('Expenses exceed income. Protect essentials and pause optional spending.');
    else if (income && balance / income < 0.10) items.push('Aim to save at least 10% after essential expenses.');
    else if (income) items.push('Good habit: automate 20% of income into savings after payday.');
    if (categoryTotals[0]?.[1] > expenses * 0.45) items.push(`Review ${categoryTotals[0][0]} — it is a large share of spending.`);
    if (monthTransactions.length < 5) items.push('Log 5 or more entries for a clearer monthly trend.');
    if (!items.length) items.push('Your monthly finances are on a stable track. Keep your savings automatic.');
    return items;
  }, [income, balance, categoryTotals, monthTransactions.length, expenses]);

  const submit = (event) => {
    event.preventDefault();
    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) return;
    addTransaction({ type, amount: numericAmount, category: type === 'income' ? 'Salary / Income' : category, note: note.trim(), date });
    setAmount('');
    setNote('');
  };

  const changeMonth = (value) => {
    setMonth(value);
    setDate(`${value}-01`);
  };

  return (
    <div className="expense-page">
      <div className="container">
        <section className="expense-header">
          <div><span className="eyebrow">Private monthly check</span><h1>Expense Tracker</h1><p>Track money and see a simple financial health score.</p></div>
          <div className="month-control"><label htmlFor="expense-month">Month</label><input id="expense-month" type="month" value={month} onChange={(e) => changeMonth(e.target.value)} /></div>
        </section>

        <section className="score-grid">
          <article className="score-card glass-card">
            <div className="score-ring" style={{ '--score': `${score * 3.6}deg` }}>
              <strong>{score}</strong><span>/ 100</span>
            </div>
            <p>{score >= 80 ? 'Strong' : score >= 60 ? 'Building' : score >= 40 ? 'Needs attention' : 'Early stage'}</p>
          </article>
          <div className="score-summary">
            <article className="summary-card glass-card"><span>Income</span><strong>{currency(income)}</strong></article>
            <article className="summary-card glass-card"><span>Expenses</span><strong>{currency(expenses)}</strong></article>
            <article className="summary-card glass-card"><span>Left to save</span><strong>{currency(balance)}</strong></article>
            <article className="actions-card glass-card">
              <strong>Weekly actions</strong>
              <ul>{actions.map((action) => <li key={action}>{action}</li>)}</ul>
            </article>
          </div>
        </section>

        <section className="expense-layout">
          <aside className="transaction-form glass-card">
            <h2>Add transaction</h2>
            <form onSubmit={submit}>
              <div className="segmented" aria-label="Transaction type">
                <button type="button" className={type === 'income' ? 'active' : ''} onClick={() => setType('income')}>Income</button>
                <button type="button" className={type === 'expense' ? 'active' : ''} onClick={() => setType('expense')}>Expense</button>
              </div>
              <input required type="number" min="1" placeholder="Amount (₹)" value={amount} onChange={(e) => setAmount(e.target.value)} />
              {type === 'expense' && (
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categories.filter((item) => item !== 'Salary / Income').map((item) => <option key={item}>{item}</option>)}
                </select>
              )}
              <input required type="date" value={date} min={`${month}-01`} max={`${month}-31`} onChange={(e) => setDate(e.target.value)} />
              <input type="text" placeholder="Note (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
              <button className="btn btn-primary" type="submit">Add entry</button>
            </form>
            <p className="privacy-note"><ShieldCheck size={14} /> Stored only in this browser. It is not uploaded to VittGuru servers.</p>
            {transactions.length > 0 && (
              <button type="button" className="delete-button" onClick={() => clearTransactions()} style={{ marginTop: 12 }}>Clear all transactions</button>
            )}
          </aside>

          <div className="transaction-list glass-card">
            <h2>Monthly breakdown</h2>
            {categoryTotals.length ? (
              <div className="category-breakdown">
                {categoryTotals.map(([name, value]) => (
                  <div className="category-row" key={name}>
                    <span>{name}</span>
                    <div className="category-bar"><div style={{ width: `${expenses ? (value / expenses) * 100 : 0}%` }} /></div>
                    <strong>{currency(value)}</strong>
                  </div>
                ))}
              </div>
            ) : <p className="empty-expenses">No expense categories for this month.</p>}

            <h2>Transactions</h2>
            {monthTransactions.length ? monthTransactions.slice().reverse().map((item) => (
              <div className="transaction-row" key={item.id}>
                <div><strong>{item.note || item.category}</strong><small>{item.category} · {item.date}</small></div>
                <strong className={item.type}>{item.type === 'income' ? '+' : '-'}{currency(item.amount)}</strong>
                <button className="delete-button" onClick={() => deleteTransaction(item.id)} aria-label="Delete transaction"><Trash2 size={16} /></button>
              </div>
            )) : <p className="empty-expenses">No entries for this month.</p>}
          </div>
        </section>
      </div>
    </div>
  );
}
