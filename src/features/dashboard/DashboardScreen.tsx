import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, SafeAreaView, RefreshControl } from 'react-native';
import { theme } from '../../theme';
import {
  BalanceCard,
  SummaryCard,
  TransactionItem,
  SectionHeader,
  CategoryBadge,
} from '../../components';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';

const categoryColors: Record<string, string> = {
  food: '#FF9F43',
  transport: '#54A0FF',
  shopping: '#A55EEA',
  entertainment: '#FF6B9D',
  health: '#00D4AA',
  education: '#FFD93D',
  other: '#8C9AAF',
  salary: '#28D997',
  freelance: '#16B981',
  investments: '#10B981',
  gifts: '#F59E0B',
  refunds: '#3B82F6',
};

export const DashboardScreen: React.FC = ({ navigation }: any) => {
  const { transactions, isLoading, getTotalExpenses, getTotalIncome } = useFinance();
  const [showBalance, setShowBalance] = useState(true);

  const totals = useMemo(() => {
    const income = getTotalIncome();
    const expenses = getTotalExpenses();
    const balance = income - expenses;
    return { income, expenses, balance };
  }, [getTotalIncome, getTotalExpenses]);

  const recentTransactions = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 4);
  }, [transactions]);

  const expenseByCategory = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const byCat: Record<string, number> = {};
    expenses.forEach(t => {
      byCat[t.category] = (byCat[t.category] || 0) + t.amount;
    });
    return byCat;
  }, [transactions]);

  const topCategories = useMemo(() => {
    return Object.entries(expenseByCategory)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [expenseByCategory]);

  const maxCategoryAmount = useMemo(() => {
    return Math.max(...Object.values(expenseByCategory), 1);
  }, [expenseByCategory]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.loadingText}>A carregar...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={false}
            colors={[theme.colors.green]}
            progressViewOffset={60}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.logo}>FinTrack</Text>
            <Text style={styles.greeting}>{getGreeting()}, João</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={() => {}} style={styles.avatar} activeOpacity={0.8}>
              <Text style={styles.avatarText}>JS</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {}} style={styles.iconButton} activeOpacity={0.8}>
              <Text style={styles.iconText}>🔔</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Balance Card */}
        <View style={styles.section}>
          <BalanceCard
            balance={showBalance ? totals.balance : 0}
            income={showBalance ? totals.income : 0}
            expenses={showBalance ? totals.expenses : 0}
            style={styles.balanceCard}
          />
          <TouchableOpacity
            onPress={() => setShowBalance(prev => !prev)}
            style={styles.toggleBalance}
            activeOpacity={0.85}
          >
            <Text style={styles.toggleText}>
              {showBalance ? 'Ocultar saldo' : 'Mostrar saldo'}
            </Text>
            <Text style={styles.toggleIcon}>{showBalance ? '🙈' : '🙉'}</Text>
          </TouchableOpacity>
        </View>

        {/* Summary Cards */}
        <View style={styles.section}>
          <SectionHeader title="Resumo" />
          <View style={styles.summaryRow}>
            <SummaryCard
              title="Receitas"
              value={totals.income}
              icon={<Text style={{ fontSize: 20 }}>💰</Text>}
              iconBgColor={theme.colors.greenLight}
              iconColor={theme.colors.green}
              valueColor={theme.colors.green}
              style={styles.summaryCard}
            />
            <SummaryCard
              title="Despesas"
              value={totals.expenses}
              icon={<Text style={{ fontSize: 20 }}>💸</Text>}
              iconBgColor={theme.colors.coralLight}
              iconColor={theme.colors.coral}
              valueColor={theme.colors.coral}
              style={styles.summaryCard}
            />
          </View>
        </View>

        {/* Spending Overview */}
        {Object.keys(expenseByCategory).length > 0 && (
          <View style={styles.section}>
            <SectionHeader
              title="Distribuição de Despesas"
              action={{ label: 'Ver tudo', onPress: () => navigation.navigate('Expenses'), variant: 'ghost' }}
            />
            <View style={styles.chartContainer}>
              {topCategories.map(([category, amount], index) => {
                const percentage = (amount / maxCategoryAmount) * 100;
                const color = categoryColors[category] || theme.colors.textTertiary;
                return (
                  <View key={category} style={styles.categoryBarRow}>
                    <View style={styles.categoryBarLabel}>
                      <CategoryBadge
                        category={category as any}
                        type="expense"
                        size="sm"
                        variant="subtle"
                        showLabel
                      />
                    </View>
                    <View style={styles.categoryBarWrapper}>
                      <View
                        style={[
                          styles.categoryBar,
                          { backgroundColor: color, width: `${Math.max(percentage, 8)}%` },
                        ]}
                      />
                    </View>
                    <View style={styles.categoryBarValue}>
                      <Text style={styles.categoryBarAmount}>{formatCurrency(amount)}</Text>
                      <Text style={styles.categoryBarPercent}>{percentage.toFixed(0)}%</Text>
                    </View>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Recent Transactions */}
        <View style={styles.section}>
          <SectionHeader
            title="Transações Recentes"
            action={{ label: 'Ver tudo', onPress: () => navigation.navigate('Expenses'), variant: 'ghost' }}
          />
          {recentTransactions.length > 0 ? (
            <View style={styles.transactionsList}>
              {recentTransactions.map((transaction, index) => (
                <TransactionItem
                  key={transaction.id}
                  transaction={transaction}
                  showCategory={true}
                  style={[
                    styles.transactionItem,
                    index === recentTransactions.length - 1 && styles.lastItem,
                  ]}
                  onPress={() => navigation.navigate('ExpenseDetail', { expenseId: transaction.id })}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyTransactions}>
              <Text style={styles.emptyText}>Nenhuma transação recente</Text>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <SectionHeader title="Ações Rápidas" />
          <View style={styles.quickActions}>
            <TouchableOpacity
              onPress={() => navigation.navigate('AddEditExpense')}
              style={styles.quickAction}
              activeOpacity={0.85}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: theme.colors.coralLight }]}>
                <Text style={styles.quickActionIconText}>➕</Text>
              </View>
              <View style={styles.quickActionTextContainer}>
                <Text style={styles.quickActionTitle}>Adicionar Despesa</Text>
                <Text style={styles.quickActionSubtitle}>Registar novo gasto</Text>
              </View>
              <Text style={styles.quickActionArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Expenses')}
              style={styles.quickAction}
              activeOpacity={0.85}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: theme.colors.greenLight }]}>
                <Text style={styles.quickActionIconText}>📋</Text>
              </View>
              <View style={styles.quickActionTextContainer}>
                <Text style={styles.quickActionTitle}>Ver Todas as Despesas</Text>
                <Text style={styles.quickActionSubtitle}>Lista completa com filtros</Text>
              </View>
              <Text style={styles.quickActionArrow}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigation.navigate('Statistics')}
              style={styles.quickAction}
              activeOpacity={0.85}
            >
              <View style={[styles.quickActionIcon, { backgroundColor: 'rgba(84, 160, 255, 0.15)' }]}>
                <Text style={styles.quickActionIconText}>📊</Text>
              </View>
              <View style={styles.quickActionTextContainer}>
                <Text style={styles.quickActionTitle}>Estatísticas</Text>
                <Text style={styles.quickActionSubtitle}>Gráficos e análises</Text>
              </View>
              <Text style={styles.quickActionArrow}>›</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  loadingText: {
    color: theme.colors.textSecondary,
    fontSize: theme.typography.fontSize.md,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.sectionGap,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.sm,
  },
  headerLeft: {
    flex: 1,
    gap: 2,
  },
  logo: {
    fontSize: theme.typography.fontSize.xxl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    letterSpacing: -0.5,
  },
  greeting: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.green,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textOnGreen,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconText: {
    fontSize: theme.spacing.iconSize.md,
  },
  section: {
    gap: theme.spacing.sm,
  },
  balanceCard: {
    marginBottom: theme.spacing.xs,
  },
  toggleBalance: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
  },
  toggleText: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.green,
  },
  toggleIcon: {
    fontSize: theme.typography.fontSize.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  summaryCard: {
    flex: 1,
  },
  chartContainer: {
    gap: theme.spacing.sm,
    paddingTop: theme.spacing.xs,
  },
  categoryBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  categoryBarLabel: {
    width: 100,
  },
  categoryBarWrapper: {
    flex: 1,
    height: 8,
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.spacing.radius.full,
    overflow: 'hidden',
  },
  categoryBar: {
    height: '100%',
    borderRadius: theme.spacing.radius.full,
  },
  categoryBarValue: {
    width: 90,
    alignItems: 'flex-end',
    gap: 2,
  },
  categoryBarAmount: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  categoryBarPercent: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
  transactionsList: {
    gap: theme.spacing.itemGapSmall,
  },
  transactionItem: {},
  lastItem: {
    marginBottom: 0,
  },
  emptyTransactions: {
    paddingVertical: theme.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: theme.colors.textTertiary,
    fontSize: theme.typography.fontSize.md,
  },
  quickActions: {
    gap: theme.spacing.itemGapSmall,
  },
  quickAction: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.card,
    borderRadius: theme.spacing.radius.lg,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    gap: theme.spacing.md,
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.spacing.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActionIconText: {
    fontSize: theme.spacing.iconSize.lg,
  },
  quickActionTextContainer: {
    flex: 1,
    gap: 2,
  },
  quickActionTitle: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  quickActionSubtitle: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
  quickActionArrow: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
  bottomSpacer: {
    height: theme.spacing.xxxl,
  },
});