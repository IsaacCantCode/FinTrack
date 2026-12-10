import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { theme } from './src/theme';
import { FinanceProvider } from './src/context/FinanceContext';
import { DashboardScreen } from './src/features/dashboard/DashboardScreen';
import { ExpensesScreen } from './src/features/expenses/ExpensesScreen';
import { AddEditExpenseScreen } from './src/features/expenses/AddEditExpenseScreen';
import { ExpenseDetailScreen } from './src/features/expenses/ExpenseDetailScreen';
import { StatisticsScreen } from './src/features/statistics/StatisticsScreen';
import { RootStackParamList } from './src/navigation/types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const defaultScreenOptions = {
  headerShown: false,
  contentStyle: {
    backgroundColor: theme.colors.background,
  },
};

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <FinanceProvider>
        <Stack.Navigator
          screenOptions={defaultScreenOptions}
          initialRouteName="Dashboard"
        >
          <Stack.Screen name="Dashboard" component={DashboardScreen} />
          <Stack.Screen name="Expenses" component={ExpensesScreen} />
          <Stack.Screen
            name="AddEditExpense"
            component={AddEditExpenseScreen}
            options={{ presentation: 'modal' }}
          />
          <Stack.Screen name="ExpenseDetail" component={ExpenseDetailScreen} />
          <Stack.Screen name="Statistics" component={StatisticsScreen} />
        </Stack.Navigator>
      </FinanceProvider>
    </NavigationContainer>
  );
}