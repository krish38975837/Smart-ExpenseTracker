const StatCard = ({ title, value, icon: Icon, color, subtitle }) => {
  const colorMap = {
    income: { bg: 'rgba(16, 185, 129, 0.1)', color: '#10b981', border: 'rgba(16, 185, 129, 0.2)' },
    expense: { bg: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: 'rgba(239, 68, 68, 0.2)' },
    balance: { bg: 'rgba(99, 102, 241, 0.1)', color: '#6366f1', border: 'rgba(99, 102, 241, 0.2)' },
    warning: { bg: 'rgba(245, 158, 11, 0.1)', color: '#f59e0b', border: 'rgba(245, 158, 11, 0.2)' },
  };

  const c = colorMap[color] || colorMap.balance;

  return (
    <div className="card fade-in" style={{ borderColor: c.border }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
            {title}
          </p>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: c.color, lineHeight: 1 }}>
            {value}
          </h2>
          {subtitle && (
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.4rem' }}>{subtitle}</p>
          )}
        </div>
        <div style={{
          background: c.bg,
          border: `1px solid ${c.border}`,
          borderRadius: '0.75rem',
          padding: '0.75rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Icon size={22} color={c.color} />
        </div>
      </div>
    </div>
  );
};

export default StatCard;
