import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { Transaction } from '../types';
import { demoTransactions } from '../data/demoData';

interface FinanceContextType {
  transactions: Transaction[];
  isLoading: boolean;
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => Transaction;
  updateTransaction: (id: string, updates: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  getTransaction: (id: string) => Transaction | undefined;
  getExpenses: () => Transaction[];
  getIncome: () => Transaction[];
  getTotalExpenses: () => number;
  getTotalIncome: () => number;
  getBalance: () => number;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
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

  const getExpenses = useCallback(() => {
    return transactions.filter(t => t.type === 'expense');
  }, [transactions]);

  const getIncome = useCallback(() => {
    return transactions.filter(t => t.type === 'income');
  }, [transactions]);

  const getTotalExpenses = useCallback(() => {
    return transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const getTotalIncome = useCallback(() => {
    return transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  }, [transactions]);

  const getBalance = useCallback(() => {
    return getTotalIncome() - getTotalExpenses();
  }, [getTotalIncome, getTotalExpenses]);

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        isLoading,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        getTransaction,
        getExpenses,
        getIncome,
        getTotalExpenses,
        getTotalIncome,
        getBalance,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = (): FinanceContextType => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};