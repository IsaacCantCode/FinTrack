import React, { useState, useMemo, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
} from 'react-native';
import { theme } from '../../theme';
import {
  SectionHeader,
  TransactionItem,
  CategoryBadge,
  SearchBar,
  EmptyState,
} from '../../components';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type ExpensesNavigationProp = NavigationProp<RootStackParamList, 'Expenses'>;

const renderBackButton = (navigation: ExpensesNavigationProp) => (
  <TouchableOpacity
    onPress={() => navigation.canGoBack() && navigation.goBack()}
    style={styles.backButton}
    activeOpacity={0.8}
  >
    <Text style={styles.backText}>‹</Text>
  </TouchableOpacity>
);

const expenseCategories: { key: string; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'food', label: 'Alimentação' },
  { key: 'transport', label: 'Transporte' },
  { key: 'shopping', label: 'Compras' },
  { key: 'entertainment', label: 'Entretenimento' },
  { key: 'health', label: 'Saúde' },
  { key: 'education', label: 'Educação' },
  { key: 'other', label: 'Outros' },
];

export const ExpensesScreen: React.FC = () => {
  const navigation = useNavigation<ExpensesNavigationProp>();
  const { transactions, deleteTransaction, getTotalExpenses } = useFinance();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const totalExpenses = useMemo(() => getTotalExpenses(), [getTotalExpenses]);

  const filteredExpenses = useMemo(() => {
    let expenses = transactions.filter(t => t.type === 'expense');

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      expenses = expenses.filter(
        t =>
          t.name.toLowerCase().includes(query) ||
          t.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      expenses = expenses.filter(t => t.category === selectedCategory);
    }

    return expenses.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, searchQuery, selectedCategory]);

  const expenseCount = filteredExpenses.length;

  useEffect(() => {
    navigation.setOptions({
      title: `As minhas despesas (${expenseCount})`,
    });
  }, [expenseCount, navigation]);

  const handleDelete = useCallback(
    (id: string) => {
      deleteTransaction(id);
    },
    [deleteTransaction]
  );

  const handleItemPress = useCallback(
    (expenseId: string) => {
      navigation.navigate('ExpenseDetail', { expenseId });
    },
    [navigation]
  );

  const handleAddExpense = useCallback(() => {
    navigation.navigate('AddEditExpense');
  }, [navigation]);

  const handleCategoryPress = useCallback((categoryKey: string) => {
    setSelectedCategory(categoryKey);
    Keyboard.dismiss();
  }, []);

  const handleSearchChange = useCallback((text: string) => {
    setSearchQuery(text);
  }, []);

  const handleSearchClear = useCallback(() => {
    setSearchQuery('');
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: any }) => (
      <TransactionItem
        transaction={item}
        showCategory={true}
        onPress={() => handleItemPress(item.id)}
        onLongPress={() => handleDelete(item.id)}
      />
    ),
    [handleItemPress, handleDelete]
  );

  const renderCategoryFilter = useCallback(
    ({ item }: { item: { key: string; label: string } }) => (
      <CategoryBadge
        category={item.key as any}
        type="expense"
        size="sm"
        variant={selectedCategory === item.key ? 'filled' : 'subtle'}
        selected={selectedCategory === item.key}
        onPress={() => handleCategoryPress(item.key)}
        showLabel
      />
    ),
    [selectedCategory, handleCategoryPress]
  );

  if (transactions.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          {renderBackButton(navigation)}
          <SectionHeader title="As minhas despesas" />
          <View style={styles.totalContainer}>
            <Text style={styles.totalLabel}>Total de despesas</Text>
            <Text style={styles.totalValue}>{formatCurrency(totalExpenses)}</Text>
          </View>
        </View>
        <EmptyState
          icon="📭"
          title="Nenhuma despesa registada"
          message="Comece por adicionar a sua primeira despesa para ver a lista aqui."
          action={{ label: 'Adicionar despesa', onPress: handleAddExpense }}
          centered
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {renderBackButton(navigation)}
        <SectionHeader title="As minhas despesas" />
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total de despesas</Text>
          <Text style={styles.totalValue}>{formatCurrency(totalExpenses)}</Text>
        </View>
      </View>

      <View style={styles.searchSection}>
        <SearchBar
          placeholder="Procurar despesas..."
          value={searchQuery}
          onChangeText={handleSearchChange}
          onClear={handleSearchClear}
        />
      </View>

      <View style={styles.filterSection}>
        <FlatList
          data={expenseCategories}
          renderItem={renderCategoryFilter}
          keyExtractor={item => item.key}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterContent}
        />
      </View>

      <View style={styles.listSection}>
        <FlatList
          data={filteredExpenses}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <EmptyState
              icon="🔍"
              title="Nenhuma despesa encontrada"
              message={
                searchQuery || selectedCategory !== 'all'
                  ? 'Tente ajustar a pesquisa ou os filtros.'
                  : 'Ainda não tem despesas registadas.'
              }
              action={{
                label: searchQuery || selectedCategory !== 'all' ? 'Limpar filtros' : 'Adicionar despesa',
                onPress: () => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                },
              }}
              centered
            />
          }
        />
      </View>

      <View style={styles.fabContainer}>
        <TouchableOpacity
          onPress={handleAddExpense}
          style={styles.fab}
          activeOpacity={0.85}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    paddingHorizontal: theme.spacing.xs,
  },
  totalLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
  totalValue: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.coral,
  },
  searchSection: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingBottom: theme.spacing.md,
  },
  filterSection: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingBottom: theme.spacing.md,
  },
  filterContent: {
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },
  listSection: {
    flex: 1,
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
  },
  listContent: {
    gap: theme.spacing.itemGapSmall,
    paddingBottom: theme.spacing.xxxl,
  },
  fabContainer: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.screenPaddingHorizontal,
  },
  fab: {
    width: 56,
    height: 56,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.green,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.shadowGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  fabText: {
    fontSize: 28,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textOnGreen,
    lineHeight: 28,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    lineHeight: theme.typography.fontSize.xl,
  },
});