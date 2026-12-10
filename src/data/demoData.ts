import { Transaction, Category } from '../types';

const now = new Date();
const dayMs = 24 * 60 * 60 * 1000;

const randomDate = (daysAgo: number) => new Date(now.getTime() - daysAgo * dayMs);

const createTransaction = (
  id: string,
  name: string,
  amount: number,
  type: Transaction['type'],
  category: Category,
  daysAgo: number
): Transaction => ({
  id,
  name,
  amount,
  type,
  category,
  date: randomDate(daysAgo),
  createdAt: randomDate(daysAgo),
  updatedAt: randomDate(daysAgo),
});

export const demoTransactions: Transaction[] = [
  // Income
  createTransaction('1', 'Salário', 2500.00, 'income', 'salary', 5),
  createTransaction('2', 'Freelance Design', 850.00, 'income', 'freelance', 12),
  createTransaction('3', 'Dividendos', 120.50, 'income', 'investments', 20),
  createTransaction('4', 'Reembolso IRS', 340.00, 'income', 'refunds', 30),

  // Expenses
  createTransaction('5', 'Supermercado Continente', 127.45, 'expense', 'food', 1),
  createTransaction('6', 'Uber para aeroporto', 35.00, 'expense', 'transport', 1),
  createTransaction('7', 'Netflix', 15.99, 'expense', 'entertainment', 2),
  createTransaction('8', 'Farmácia', 42.30, 'expense', 'health', 2),
  createTransaction('9', 'Zara - Camisolas', 89.90, 'expense', 'shopping', 3),
  createTransaction('10', 'Passe mensal metro', 40.00, 'expense', 'transport', 4),
  createTransaction('11', 'Restaurante japonês', 65.50, 'expense', 'food', 5),
  createTransaction('12', 'Curso React Native', 199.00, 'expense', 'education', 6),
  createTransaction('13', 'Amazon - Livros', 54.80, 'expense', 'shopping', 7),
  createTransaction('14', 'Spotify Premium', 6.99, 'expense', 'entertainment', 8),
  createTransaction('15', 'Médico dentista', 120.00, 'expense', 'health', 9),
  createTransaction('16', 'Continente - Semanal', 98.20, 'expense', 'food', 10),
  createTransaction('17', 'Bilhete comboio', 28.50, 'expense', 'transport', 11),
  createTransaction('18', 'Farmácia - Vitaminas', 33.75, 'expense', 'health', 12),
  createTransaction('19', 'Steam - Jogo', 29.99, 'expense', 'entertainment', 13),
  createTransaction('20', 'Presente aniversário', 75.00, 'expense', 'shopping', 14),
];

export const getTotalIncome = (transactions: Transaction[]) =>
  transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);

export const getTotalExpenses = (transactions: Transaction[]) =>
  transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

export const getBalance = (transactions: Transaction[]) =>
  getTotalIncome(transactions) - getTotalExpenses(transactions);

export const getExpensesByCategory = (transactions: Transaction[]) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const byCategory: Record<string, number> = {};
  expenses.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });
  return byCategory;
};

export const getIncomeByCategory = (transactions: Transaction[]) => {
  const income = transactions.filter(t => t.type === 'income');
  const byCategory: Record<string, number> = {};
  income.forEach(t => {
    byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
  });
  return byCategory;
};

export const getMonthlyData = (transactions: Transaction[], months: number = 6) => {
  const result: { month: string; income: number; expenses: number }[] = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const nextMonth = new Date(now.getFullYear(), now.getMonth() - i + 1, 1);
    const monthStr = date.toLocaleDateString('pt-PT', { month: 'short' });

    const monthTransactions = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate >= date && tDate < nextMonth;
    });

    result.push({
      month: monthStr,
      income: getTotalIncome(monthTransactions),
      expenses: getTotalExpenses(monthTransactions),
    });
  }

  return result;
};

export const getRecentTransactions = (transactions: Transaction[], limit: number = 5) =>
  [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, limit);