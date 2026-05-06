import { TrendingUp, TrendingDown, Minus, Brain } from 'lucide-react';
import predictNextMonth from '../../utils/spendingPredictor';

const trendConfig = {
  increasing: {
    icon: TrendingUp,
    color: '#ef4444',
    bg: 'rgba(239,68,68,0.1)',
    border: 'rgba(239,68,68,0.2)',
    label: 'Spending likely to increase',
  },
  decreasing: {
    icon: TrendingDown,
    color: '#10b981',
    bg: 'rgba(16,185,129,0.1)',
    border: 'rgba(16,185,129,0.2)',
    label: 'Spending likely to decrease',
  },
  stable: {
    icon: Minus,
    color: '#f59e0b',
    bg: 'rgba(245,158,11,0.1)',
    border: 'rgba(245,158,11,0.2)',
    label: 'Spending likely to stay stable',
  },
};

const confidenceDot = (confidence) => {
  const colors = { high: '#10b981', medium: '#f59e0b', low: '#94a3b8' };
  return (
    <span style={{
      display: 'inline-block', width: '8px', height: '8px',
      borderRadius: '50%', background: colors[confidence],
      marginRight: '4px', verticalAlign: 'middle',
    }} />
  );
};

const PredictionCard = ({ monthlyData }) => {
  const prediction = predictNextMonth(monthlyData);

  if (!prediction) {
    return (
      <div className="card" style={{ borderColor: 'rgba(99,102,241,0.2)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
          <Brain size={18} color="#6366f1" />
          <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            AI Spending Prediction
          </h3>
          <span style={{
            fontSize: '0.65rem', fontWeight: 700, background: 'rgba(99,102,241,0.15)',
            color: '#6366f1', padding: '2px 7px', borderRadius: '9999px', letterSpacing: '0.05em',
          }}>AI</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
          Add at least 2 months of transactions to get predictions.
        </p>
      </div>
    );
  }

  const { predictedExpense, trend, confidence, r2, percentChange, nextMonthLabel } = prediction;
  const tc = trendConfig[trend];
  const TrendIcon = tc.icon;

  return (
    <div className="card fade-in" style={{ borderColor: 'rgba(99,102,241,0.25)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            background: 'rgba(99,102,241,0.12)', borderRadius: '0.6rem',
            padding: '0.4rem', display: 'flex',
          }}>
            <Brain size={18} color="#6366f1" />
          </div>
          <h3 style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
            AI Spending Prediction
          </h3>
          <span style={{
            fontSize: '0.65rem', fontWeight: 700, background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white', padding: '2px 8px', borderRadius: '9999px', letterSpacing: '0.05em',
          }}>AI</span>
        </div>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{nextMonthLabel}</span>
      </div>

      {/* Predicted amount */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
            Predicted Expense
          </p>
          <p style={{ fontSize: '2rem', fontWeight: 800, color: '#6366f1', lineHeight: 1 }}>
            ₹{predictedExpense.toLocaleString()}
          </p>
        </div>

        {/* Trend badge */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: '0.4rem',
          background: tc.bg, border: `1px solid ${tc.border}`,
          borderRadius: '9999px', padding: '0.35rem 0.75rem',
          marginBottom: '0.25rem',
        }}>
          <TrendIcon size={14} color={tc.color} />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: tc.color }}>
            {percentChange > 0 ? '+' : ''}{percentChange}%
          </span>
        </div>
      </div>

      {/* Trend description */}
      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
        {tc.label} compared to last month.
      </p>

      {/* Confidence & accuracy */}
      <div style={{
        display: 'flex', gap: '1rem', flexWrap: 'wrap',
        padding: '0.75rem', background: 'var(--bg-primary)',
        borderRadius: '0.6rem', border: '1px solid var(--border)',
      }}>
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Confidence</p>
          <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            {confidenceDot(confidence)}
            {confidence.charAt(0).toUpperCase() + confidence.slice(1)}
          </p>
        </div>
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Model Accuracy (R²)</p>
          <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>{r2}%</p>
        </div>
        <div style={{ width: '1px', background: 'var(--border)' }} />
        <div>
          <p style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', marginBottom: '0.2rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Method</p>
          <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>Linear Regression</p>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;
