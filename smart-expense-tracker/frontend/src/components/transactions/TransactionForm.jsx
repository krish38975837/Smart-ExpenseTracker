import { useState, useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { Sparkles } from 'lucide-react';
import detectCategory from '../../utils/categoryDetector';

const CATEGORIES = {
  expense: ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Education', 'Other'],
  income: ['Salary', 'Freelance', 'Investment', 'Other'],
};

const defaultForm = {
  amount: '',
  type: 'expense',
  category: 'Food',
  date: format(new Date(), 'yyyy-MM-dd'),
  description: '',
};

const TransactionForm = ({ onSubmit, onCancel, initial }) => {
  const [form, setForm] = useState(initial || defaultForm);
  const [loading, setLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null); // { category, matchedKeyword }
  const debounceRef = useRef(null);

  useEffect(() => {
    if (initial) {
      setForm({
        ...initial,
        date: format(new Date(initial.date), 'yyyy-MM-dd'),
      });
    }
  }, [initial]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const updated = { ...prev, [name]: value };
      if (name === 'type') {
        updated.category = CATEGORIES[value][0];
        setAiSuggestion(null);
      }
      return updated;
    });

    // AI auto-detect on description input
    if (name === 'description') {
      clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        const result = detectCategory(value);
        if (result.category && CATEGORIES[form.type]?.includes(result.category)) {
          setAiSuggestion(result);
        } else {
          setAiSuggestion(null);
        }
      }, 350); // debounce 350ms
    }
  };

  const applyAiSuggestion = () => {
    if (aiSuggestion?.category) {
      setForm((prev) => ({ ...prev, category: aiSuggestion.category }));
      setAiSuggestion(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const success = await onSubmit({ ...form, amount: parseFloat(form.amount) });
    if (success) {
      setForm(defaultForm);
      setAiSuggestion(null);
    }
    setLoading(false);
  };

  const fieldStyle = { marginBottom: '1rem' };

  return (
    <form onSubmit={handleSubmit}>
      {/* Type */}
      <div style={fieldStyle}>
        <label className="label">Type</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['expense', 'income'].map((t) => (
            <button
              type="button"
              key={t}
              onClick={() => { setForm((p) => ({ ...p, type: t, category: CATEGORIES[t][0] })); setAiSuggestion(null); }}
              style={{
                flex: 1, padding: '0.6rem', borderRadius: '0.6rem', border: '1px solid',
                cursor: 'pointer', fontWeight: 600, fontSize: '0.85rem', transition: 'all 0.2s',
                borderColor: form.type === t ? (t === 'income' ? '#10b981' : '#ef4444') : 'var(--border)',
                background: form.type === t ? (t === 'income' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)') : 'transparent',
                color: form.type === t ? (t === 'income' ? '#10b981' : '#ef4444') : 'var(--text-secondary)',
              }}
            >
              {t === 'income' ? '↑ Income' : '↓ Expense'}
            </button>
          ))}
        </div>
      </div>

      {/* Amount */}
      <div style={fieldStyle}>
        <label className="label" htmlFor="amount">Amount (₹)</label>
        <input
          id="amount"
          className="input"
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          placeholder="0.00"
          min="0.01"
          step="0.01"
          required
        />
      </div>

      {/* Description — placed BEFORE category so AI can detect first */}
      <div style={fieldStyle}>
        <label className="label" htmlFor="description">
          Description (optional)
          <span style={{
            marginLeft: '0.4rem', fontSize: '0.65rem', fontWeight: 700,
            background: 'linear-gradient(135deg,#6366f1,#8b5cf6)', color: 'white',
            padding: '1px 6px', borderRadius: '9999px', verticalAlign: 'middle',
          }}>AI</span>
        </label>
        <input
          id="description"
          className="input"
          type="text"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="e.g. Pizza dinner, Uber ride, Netflix…"
        />
        {/* AI Suggestion Banner */}
        {aiSuggestion && (
          <div
            className="fade-in"
            style={{
              marginTop: '0.5rem', display: 'flex', alignItems: 'center',
              gap: '0.5rem', padding: '0.5rem 0.75rem',
              background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.25)',
              borderRadius: '0.6rem',
            }}
          >
            <Sparkles size={14} color="#6366f1" />
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', flex: 1 }}>
              AI detected: <strong style={{ color: '#6366f1' }}>{aiSuggestion.category}</strong>
              {' '}<span style={{ fontSize: '0.72rem' }}>(matched "{aiSuggestion.matchedKeyword}")</span>
            </span>
            <button
              type="button"
              onClick={applyAiSuggestion}
              style={{
                background: '#6366f1', color: 'white', border: 'none',
                borderRadius: '0.4rem', padding: '0.25rem 0.6rem',
                fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer',
              }}
            >
              Apply
            </button>
            <button
              type="button"
              onClick={() => setAiSuggestion(null)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1 }}
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* Category */}
      <div style={fieldStyle}>
        <label className="label" htmlFor="category">Category</label>
        <select
          id="category"
          className="input"
          name="category"
          value={form.category}
          onChange={handleChange}
          required
        >
          {CATEGORIES[form.type].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div style={fieldStyle}>
        <label className="label" htmlFor="date">Date</label>
        <input
          id="date"
          className="input"
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
        <button type="button" className="btn-secondary" onClick={onCancel} style={{ flex: 1 }}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={loading} style={{ flex: 1 }}>
          {loading ? 'Saving…' : (initial ? 'Update' : 'Add Transaction')}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
