import { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';
import toast from 'react-hot-toast';

const useTransactions = (filters = {}) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (filters.type) params.append('type', filters.type);
      if (filters.category) params.append('category', filters.category);
      if (filters.startDate) params.append('startDate', filters.startDate);
      if (filters.endDate) params.append('endDate', filters.endDate);
      if (filters.search) params.append('search', filters.search);

      const { data } = await API.get(`/transactions?${params}`);
      setTransactions(data.transactions);
      setTotal(data.total);
    } catch (err) {
      toast.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  const fetchSummary = useCallback(async () => {
    try {
      const { data } = await API.get('/transactions/summary');
      setSummary(data);
    } catch (err) {
      console.error('Failed to fetch summary');
    }
  }, []);

  const addTransaction = async (transactionData) => {
    try {
      await API.post('/transactions', transactionData);
      toast.success('Transaction added! ✅');
      fetchTransactions();
      fetchSummary();
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to add transaction');
      return false;
    }
  };

  const updateTransaction = async (id, transactionData) => {
    try {
      await API.put(`/transactions/${id}`, transactionData);
      toast.success('Transaction updated! ✅');
      fetchTransactions();
      fetchSummary();
      return true;
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update');
      return false;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      toast.success('Transaction deleted');
      fetchTransactions();
      fetchSummary();
    } catch (err) {
      toast.error('Failed to delete transaction');
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  return {
    transactions,
    summary,
    loading,
    total,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refetch: fetchTransactions,
  };
};

export default useTransactions;
