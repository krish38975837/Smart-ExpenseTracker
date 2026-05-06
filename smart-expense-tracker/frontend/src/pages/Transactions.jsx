import { useState } from 'react';
import useTransactions from '../hooks/useTransactions';
import Layout from '../components/layout/Layout';
import Modal from '../components/ui/Modal';
import TransactionForm from '../components/transactions/TransactionForm';
import TransactionRow from '../components/transactions/TransactionRow';
import { Plus, Search, Download, Filter, X } from 'lucide-react';
import Papa from 'papaparse';
import { format } from 'date-fns';

const CATEGORIES = ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Health', 'Education', 'Salary', 'Freelance', 'Investment', 'Other'];

const Transactions = () => {
  const [filters, setFilters] = useState({ type: '', category: '', startDate: '', endDate: '', search: '' });
  const [showAdd, setShowAdd] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const { transactions, loading, total, addTransaction, updateTransaction, deleteTransaction } = useTransactions(filters);

  const handleAdd = async (data) => {
    const ok = await addTransaction(data);
    if (ok) setShowAdd(false);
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

  const clearFilters = () => setFilters({ type: '', category: '', startDate: '', endDate: '', search: '' });

  const hasFilters = Object.values(filters).some(Boolean);

  const exportCSV = () => {
    const data = transactions.map((t) => ({
      Date: format(new Date(t.date), 'yyyy-MM-dd'),
      Type: t.type,
      Category: t.category,
      Amount: t.amount,
      Description: t.description,
    }));
    const csv = Papa.unparse(data);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `transactions-${format(new Date(), 'yyyy-MM-dd')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <div className="fade-in">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>Transactions</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginTop: '0.25rem' }}>
              {total} transaction{total !== 1 ? 's' : ''} found
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button className="btn-secondary" onClick={exportCSV}>
              <Download size={16} /> Export CSV
            </button>
            <button className="btn-secondary" onClick={() => setShowFilters(!showFilters)}>
              <Filter size={16} /> Filters {hasFilters && <span style={{ background: 'var(--accent)', color: 'white', borderRadius: '9999px', padding: '0 6px', fontSize: '0.7rem' }}>!</span>}
            </button>
            <button className="btn-primary" onClick={() => setShowAdd(true)}>
              <Plus size={16} /> Add Transaction
            </button>
          </div>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '1rem' }}>
          <Search size={16} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input
            id="tx-search"
            className="input"
            type="text"
            placeholder="Search by description…"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            style={{ paddingLeft: '2.75rem' }}
          />
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="card slide-in" style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
              <div>
                <label className="label">Type</label>
                <select className="input" value={filters.type} onChange={(e) => setFilters({ ...filters, type: e.target.value })}>
                  <option value="">All</option>
                  <option value="income">Income</option>
                  <option value="expense">Expense</option>
                </select>
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input" value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })}>
                  <option value="">All</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">From Date</label>
                <input type="date" className="input" value={filters.startDate} onChange={(e) => setFilters({ ...filters, startDate: e.target.value })} />
              </div>
              <div>
                <label className="label">To Date</label>
                <input type="date" className="input" value={filters.endDate} onChange={(e) => setFilters({ ...filters, endDate: e.target.value })} />
              </div>
            </div>
            {hasFilters && (
              <button className="btn-secondary" onClick={clearFilters} style={{ marginTop: '1rem' }}>
                <X size={14} /> Clear Filters
              </button>
            )}
          </div>
        )}

        {/* Transaction List */}
        <div className="card" style={{ padding: '1.25rem' }}>
          {loading ? (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: '2rem' }}>Loading…</p>
          ) : transactions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
              <p style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🔍</p>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>No transactions found</p>
              <p style={{ fontSize: '0.875rem' }}>Try adjusting your filters or add a new transaction</p>
            </div>
          ) : (
            transactions.map((tx) => (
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

      {showAdd && (
        <Modal title="Add Transaction" onClose={() => setShowAdd(false)}>
          <TransactionForm onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
        </Modal>
      )}

      {editTx && (
        <Modal title="Edit Transaction" onClose={() => setEditTx(null)}>
          <TransactionForm onSubmit={handleUpdate} onCancel={() => setEditTx(null)} initial={editTx} />
        </Modal>
      )}
    </Layout>
  );
};

export default Transactions;
