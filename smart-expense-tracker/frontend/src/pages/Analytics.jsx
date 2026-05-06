import useTransactions from '../hooks/useTransactions';
import Layout from '../components/layout/Layout';
import ExpensePieChart from '../components/charts/PieChart';
import MonthlyBarChart from '../components/charts/BarChart';
import PredictionCard from '../components/ui/PredictionCard';
import { TrendingUp, TrendingDown, PieChart, BarChart2 } from 'lucide-react';

const Analytics = () => {
  const { summary, loading } = useTransactions();

  const categoryData = Object.entries(summary?.categoryBreakdown || {}).sort((a, b) => b[1] - a[1]);
  const totalExpense = summary?.totalExpense || 0;

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];

  return (
    <Layout>
      <div className="fade-in">
        {/* Header */}
        <div style={{ marginBottom: '1.75rem' }}>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>Analytics</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Visualize your spending patterns
          </p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '3rem' }}>Loading data…</p>
        ) : (
          <>
            {/* Summary mini cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { label: 'Total Income', value: summary?.totalIncome || 0, color: '#10b981', icon: TrendingUp },
                { label: 'Total Expenses', value: summary?.totalExpense || 0, color: '#ef4444', icon: TrendingDown },
                { label: 'Net Savings', value: summary?.balance || 0, color: '#6366f1', icon: TrendingUp },
              ].map(({ label, value, color, icon: Icon }) => (
                <div key={label} className="card" style={{ borderColor: `${color}22` }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <Icon size={16} color={color} />
                    <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                  </div>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700, color: color }}>₹{value.toLocaleString()}</p>
                </div>
              ))}
            </div>

            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  <PieChart size={18} color="var(--accent)" />
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>Expense Distribution</h3>
                </div>
                <ExpensePieChart categoryBreakdown={summary?.categoryBreakdown} />
              </div>
              <div className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  <BarChart2 size={18} color="var(--accent)" />
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>Monthly Trend (Last 6 Months)</h3>
                </div>
                <MonthlyBarChart monthlyData={summary?.monthlyData} />
              </div>
            </div>

            {/* AI Spending Prediction */}
            <div style={{ marginBottom: '1.5rem' }}>
              <PredictionCard monthlyData={summary?.monthlyData} />
            </div>

            {/* Category Breakdown Table */}
            <div className="card">
              <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
                📋 Category Breakdown
              </h3>
              {categoryData.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>No expense data</p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {categoryData.map(([cat, amount], i) => {
                    const pct = totalExpense > 0 ? (amount / totalExpense) * 100 : 0;
                    return (
                      <div key={cat}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>{cat}</span>
                          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                            ₹{amount.toLocaleString()} <span style={{ fontSize: '0.75rem' }}>({pct.toFixed(1)}%)</span>
                          </span>
                        </div>
                        <div style={{ height: '6px', background: 'var(--border)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{
                            height: '100%',
                            width: `${pct}%`,
                            background: COLORS[i % COLORS.length],
                            borderRadius: '3px',
                            transition: 'width 0.8s ease',
                          }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
};

export default Analytics;
