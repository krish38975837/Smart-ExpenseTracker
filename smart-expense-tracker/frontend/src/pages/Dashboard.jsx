import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import useTransactions from '../hooks/useTransactions';
import Layout from '../components/layout/Layout';
import StatCard from '../components/ui/StatCard';
import BudgetAlert from '../components/ui/BudgetAlert';
import Modal from '../components/ui/Modal';
import PredictionCard from '../components/ui/PredictionCard';
import TransactionForm from '../components/transactions/TransactionForm';
import TransactionRow from '../components/transactions/TransactionRow';
import ExpensePieChart from '../components/charts/PieChart';
import MonthlyBarChart from '../components/charts/BarChart';
import {
  TrendingUp, TrendingDown, Wallet, Plus, Settings,
} from 'lucide-react';

const Dashboard = () => {
  const { user, updateBudget } = useAuth();
  const { transactions, summary, loading, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [budgetInput, setBudgetInput] = useState(user?.budgetLimit || '');

  const recentTx = transactions.slice(0, 5);

  const handleAdd = async (data) => {
    const ok = await addTransaction(data);
    if (ok) setShowAddModal(false);
    return ok;
  };

  const handleUpdate = async (data) => {
    const ok = await updateTransaction(editTx._id, data);
    if (ok) setEditTx(null);
    return ok;
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      await deleteTransaction(id);
    }
  };

  const handleBudgetSave = async () => {
    await updateBudget(parseFloat(budgetInput));
    setShowBudgetModal(false);
  };

  return (
    <Layout>
      <div className="fade-in">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 18 ? 'afternoon' : 'evening'}, {user?.name?.split(' ')[0]}! 👋
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              Here's your financial overview
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button className="btn-secondary" onClick={() => setShowBudgetModal(true)}>
              <Settings size={16} /> Budget
            </button>
            <button className="btn-primary" onClick={() => setShowAddModal(true)}>
              <Plus size={16} /> Add Transaction
            </button>
          </div>
        </div>

        {/* Budget Alert */}
        <BudgetAlert totalExpense={summary?.totalExpense || 0} budgetLimit={user?.budgetLimit} />

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
          <StatCard
            title="Total Balance"
            value={`₹${(summary?.balance || 0).toLocaleString()}`}
            icon={Wallet}
            color="balance"
            subtitle="Income - Expenses"
          />
          <StatCard
            title="Total Income"
            value={`₹${(summary?.totalIncome || 0).toLocaleString()}`}
            icon={TrendingUp}
            color="income"
            subtitle="All time"
          />
          <StatCard
            title="Total Expenses"
            value={`₹${(summary?.totalExpense || 0).toLocaleString()}`}
            icon={TrendingDown}
            color="expense"
            subtitle="All time"
          />
        </div>

        {/* AI Prediction Card */}
        <div style={{ marginBottom: '1.5rem' }}>
          <PredictionCard monthlyData={summary?.monthlyData} />
        </div>

        {/* Charts */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
          <div className="card">
            <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              📊 Expenses by Category
            </h3>
            <ExpensePieChart categoryBreakdown={summary?.categoryBreakdown} />
          </div>
          <div className="card">
            <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', marginBottom: '1.25rem' }}>
              📅 Monthly Overview
            </h3>
            <MonthlyBarChart monthlyData={summary?.monthlyData} />
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>🕐 Recent Transactions</h3>
            <a href="/transactions" style={{ color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600, textDecoration: 'none' }}>View all →</a>
          </div>
          {loading ? (
            <p style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '2rem' }}>Loading…</p>
          ) : recentTx.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
              <p style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>💳</p>
              <p>No transactions yet. Add your first one!</p>
            </div>
          ) : (
            recentTx.map((tx) => (
              <TransactionRow
                key={tx._id}
                transaction={tx}
                onEdit={setEditTx}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <Modal title="Add Transaction" onClose={() => setShowAddModal(false)}>
          <TransactionForm onSubmit={handleAdd} onCancel={() => setShowAddModal(false)} />
        </Modal>
      )}

      {/* Edit Modal */}
      {editTx && (
        <Modal title="Edit Transaction" onClose={() => setEditTx(null)}>
          <TransactionForm onSubmit={handleUpdate} onCancel={() => setEditTx(null)} initial={editTx} />
        </Modal>
      )}

      {/* Budget Modal */}
      {showBudgetModal && (
        <Modal title="Set Monthly Budget" onClose={() => setShowBudgetModal(false)}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1rem' }}>
            Set a monthly expense limit. You'll get a warning when you reach 80% of it.
          </p>
          <label className="label">Monthly Budget Limit (₹)</label>
          <input
            id="budget-limit"
            className="input"
            type="number"
            value={budgetInput}
            onChange={(e) => setBudgetInput(e.target.value)}
            placeholder="e.g. 15000"
            min="0"
          />
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button className="btn-secondary" onClick={() => setShowBudgetModal(false)} style={{ flex: 1 }}>Cancel</button>
            <button className="btn-primary" onClick={handleBudgetSave} style={{ flex: 1 }}>Save Budget</button>
          </div>
        </Modal>
      )}
    </Layout>
  );
};

export default Dashboard;
