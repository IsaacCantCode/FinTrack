export type TransactionType = 'income' | 'expense';

export type ExpenseCategory =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'health'
  | 'education'
  | 'other';

export type IncomeCategory =
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'gifts'
  | 'refunds';

export type Category = ExpenseCategory | IncomeCategory;

export interface Transaction {
  id: string;
  name: string;
  amount: number;
  type: TransactionType;
  category: Category;
  date: Date | string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FormErrors {
  name?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export interface AddEditExpenseParams {
  expenseId?: string;
}

export interface ExpenseDetailParams {
  expenseId: string;
}

export type RootStackParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  AddEditExpense: AddEditExpenseParams;
  ExpenseDetail: ExpenseDetailParams;
  Statistics: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Statistics: undefined;
};

export interface StatPeriod {
  label: string;
  value: number;
  change?: number;
}