export type RootStackParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  AddEditExpense: { expenseId?: string } | undefined;
  ExpenseDetail: { expenseId: string };
  Statistics: undefined;
};

export type TabParamList = {
  Dashboard: undefined;
  Expenses: undefined;
  Statistics: undefined;
};