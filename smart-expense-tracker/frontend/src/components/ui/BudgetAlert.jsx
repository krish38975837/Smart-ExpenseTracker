import { AlertTriangle } from 'lucide-react';

const BudgetAlert = ({ totalExpense, budgetLimit }) => {
  if (!budgetLimit || budgetLimit === 0) return null;

  const percentage = (totalExpense / budgetLimit) * 100;
  const isWarning = percentage >= 80 && percentage < 100;
  const isDanger = percentage >= 100;

  if (!isWarning && !isDanger) return null;

  return (
    <div
      className="fade-in"
      style={{
        background: isDanger ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
        border: `1px solid ${isDanger ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`,
        borderRadius: '0.75rem',
        padding: '1rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        marginBottom: '1.5rem',
      }}
    >
      <AlertTriangle size={20} color={isDanger ? '#ef4444' : '#f59e0b'} />
      <div>
        <p style={{ fontWeight: 600, color: isDanger ? '#ef4444' : '#f59e0b', fontSize: '0.9rem' }}>
          {isDanger ? '🚨 Budget Exceeded!' : '⚠️ Budget Warning'}
        </p>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.2rem' }}>
          You've spent ₹{totalExpense.toLocaleString()} of your ₹{budgetLimit.toLocaleString()} monthly budget ({percentage.toFixed(0)}%)
        </p>
      </div>
      {/* Progress bar */}
      <div style={{ marginLeft: 'auto', width: '120px' }}>
        <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{
            height: '100%',
            width: `${Math.min(percentage, 100)}%`,
            background: isDanger ? '#ef4444' : '#f59e0b',
            borderRadius: '3px',
            transition: 'width 0.5s ease',
          }} />
        </div>
        <p style={{ textAlign: 'right', fontSize: '0.7rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{percentage.toFixed(0)}%</p>
      </div>
    </div>
  );
};

export default BudgetAlert;
