import { useState, useEffect, useCallback } from 'react';
import { Transaction } from '../types';
import { demoTransactions } from '../data/demoData';

export const useExpenses = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDemoData = () => {
      setTransactions(demoTransactions);
      setIsLoading(false);
    };

    const timer = setTimeout(loadDemoData, 300);
    return () => clearTimeout(timer);
  }, []);

  const addTransaction = useCallback((transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
    return newTransaction;
  }, []);

  const updateTransaction = useCallback((id: string, updates: Partial<Transaction>) => {
    setTransactions(prev =>
      prev.map(t =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
      )
    );
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const getTransaction = useCallback((id: string) => {
    return transactions.find(t => t.id === id);
  }, [transactions]);

  return {
    transactions,
    isLoading,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    getTransaction,
  };
};