import { format } from 'date-fns';
import { Pencil, Trash2 } from 'lucide-react';

const categoryEmoji = {
  Food: '🍕', Travel: '✈️', Bills: '📄', Shopping: '🛍️',
  Entertainment: '🎬', Health: '💊', Education: '📚',
  Salary: '💼', Freelance: '💻', Investment: '📈', Other: '📦',
};

const TransactionRow = ({ transaction, onEdit, onDelete }) => {
  const { amount, type, category, date, description } = transaction;
  const isIncome = type === 'income';

  return (
    <div
      className="fade-in"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        padding: '0.875rem 1rem',
        borderRadius: '0.75rem',
        border: '1px solid var(--border)',
        background: 'var(--bg-card)',
        marginBottom: '0.5rem',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = isIncome ? 'rgba(16,185,129,0.3)' : 'rgba(99,102,241,0.3)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; }}
    >
      {/* Icon */}
      <div style={{
        width: '40px', height: '40px', borderRadius: '0.75rem',
        background: isIncome ? 'rgba(16,185,129,0.1)' : 'rgba(99,102,241,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.1rem', flexShrink: 0,
      }}>
        {categoryEmoji[category] || '📦'}
      </div>

      {/* Info */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{category}</span>
          <span className={isIncome ? 'badge-income' : 'badge-expense'}>{type}</span>
        </div>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.2rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {description || 'No description'} · {format(new Date(date), 'MMM d, yyyy')}
        </p>
      </div>

      {/* Amount */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <span style={{ fontWeight: 700, fontSize: '1rem', color: isIncome ? '#10b981' : '#ef4444' }}>
          {isIncome ? '+' : '-'}₹{amount.toLocaleString()}
        </span>
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '0.4rem', flexShrink: 0 }}>
        <button
          onClick={() => onEdit(transaction)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: '0.3rem', borderRadius: '0.4rem', transition: 'color 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#6366f1'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          title="Edit"
        >
          <Pencil size={16} />
        </button>
        <button
          onClick={() => onDelete(transaction._id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', padding: '0.3rem', borderRadius: '0.4rem', transition: 'color 0.2s' }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default TransactionRow;
