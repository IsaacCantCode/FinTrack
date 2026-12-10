import React, { useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { theme } from '../../theme';
import {
  SectionHeader,
  Card,
  BalanceCard,
} from '../../components';
import { useFinance } from '../../context/FinanceContext';
import { formatCurrency } from '../../utils/formatters';
import { Category } from '../../types';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';

type StatisticsNavigationProp = NavigationProp<RootStackParamList, 'Statistics'>;

const renderBackButton = (navigation: StatisticsNavigationProp) => (
  <TouchableOpacity
    onPress={() => navigation.canGoBack() && navigation.goBack()}
    style={styles.backButton}
    activeOpacity={0.8}
  >
    <Text style={styles.backText}>‹</Text>
  </TouchableOpacity>
);

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const categoryLabels: Record<Category, string> = {
  food: 'Alimentação',
  transport: 'Transporte',
  shopping: 'Compras',
  entertainment: 'Entretenimento',
  health: 'Saúde',
  education: 'Educação',
  other: 'Outros',
  salary: 'Salário',
  freelance: 'Freelance',
  investments: 'Investimentos',
  gifts: 'Presentes',
  refunds: 'Reembolsos',
};

const categoryIcons: Record<Category, string> = {
  food: '🍽️',
  transport: '🚌',
  shopping: '🛍️',
  entertainment: '🎮',
  health: '🏥',
  education: '📚',
  other: '📦',
  salary: '💼',
  freelance: '💻',
  investments: '📈',
  gifts: '🎁',
  refunds: '↩️',
};

const categoryColors: Record<Category, string> = {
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

export const StatisticsScreen: React.FC = () => {
  const { getTotalExpenses, getTotalIncome, getExpenses, getIncome } = useFinance();

  const totalExpenses = useMemo(() => getTotalExpenses(), [getTotalExpenses]);
  const totalIncome = useMemo(() => getTotalIncome(), [getTotalIncome]);
  const balance = totalIncome - totalExpenses;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

  const expenses = useMemo(() => getExpenses(), [getExpenses]);
  const income = useMemo(() => getIncome(), [getIncome]);

  const expensesByCategory = useMemo(() => {
    const byCategory: Record<string, number> = {};
    expenses.forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    return byCategory;
  }, [expenses]);

  const incomeByCategory = useMemo(() => {
    const byCategory: Record<string, number> = {};
    income.forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    return byCategory;
  }, [income]);

  const sortedExpenseCategories = useMemo(() => {
    return Object.entries(expensesByCategory)
      .map(([category, amount]) => ({ category: category as Category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [expensesByCategory]);

  const sortedIncomeCategories = useMemo(() => {
    return Object.entries(incomeByCategory)
      .map(([category, amount]) => ({ category: category as Category, amount }))
      .sort((a, b) => b.amount - a.amount);
  }, [incomeByCategory]);

  const maxExpenseAmount = sortedExpenseCategories[0]?.amount || 1;
  const maxIncomeAmount = sortedIncomeCategories[0]?.amount || 1;

  const chartMaxWidth = SCREEN_WIDTH - theme.spacing.screenPaddingHorizontal * 2 - theme.spacing.cardPadding * 2 - 100;

  const navigation = useNavigation<StatisticsNavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          {renderBackButton(navigation)}
          <Text style={styles.headerTitle}>Análise</Text>
          <Text style={styles.headerSubtitle}>Visão geral das suas finanças</Text>
        </View>

        <View style={styles.balanceSection}>
          <BalanceCard
            balance={balance}
            income={totalIncome}
            expenses={totalExpenses}
            style={styles.mainBalanceCard}
          />
        </View>

        <View style={styles.section}>
          <SectionHeader title="Receitas vs Despesas" />
          <Card style={styles.comparisonCard}>
            <View style={styles.comparisonRow}>
              <View style={styles.comparisonItem}>
                <Text style={styles.comparisonLabel}>Total Receitas</Text>
                <Text style={[styles.comparisonValue, { color: theme.colors.green }]}>
                  +{formatCurrency(totalIncome)}
                </Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressBar,
                      {
                        width: totalIncome > 0
                          ? (totalIncome / Math.max(totalIncome, totalExpenses)) * chartMaxWidth
                          : 0,
                        backgroundColor: theme.colors.green,
                      },
                    ]}
                  />
                </View>
              </View>
              <View style={styles.comparisonDivider} />
              <View style={styles.comparisonItem}>
                <Text style={styles.comparisonLabel}>Total Despesas</Text>
                <Text style={[styles.comparisonValue, { color: theme.colors.coral }]}>
                  -{formatCurrency(totalExpenses)}
                </Text>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressBar,
                      {
                        width: totalExpenses > 0
                          ? (totalExpenses / Math.max(totalIncome, totalExpenses)) * chartMaxWidth
                          : 0,
                        backgroundColor: theme.colors.coral,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>

            <View style={styles.savingsRow}>
              <View style={styles.savingsItem}>
                <Text style={styles.savingsLabel}>Taxa de Poupança</Text>
                <Text
                  style={[
                    styles.savingsValue,
                    {
                      color:
                        savingsRate >= 0 ? theme.colors.green : theme.colors.coral,
                    },
                  ]}
                >
                  {savingsRate >= 0 ? '+' : ''}{savingsRate.toFixed(1)}%
                </Text>
              </View>
              <View style={styles.savingsDivider} />
              <View style={styles.savingsItem}>
                <Text style={styles.savingsLabel}>Saldo</Text>
                <Text
                  style={[
                    styles.savingsValue,
                    {
                      color: balance >= 0 ? theme.colors.green : theme.colors.coral,
                    },
                  ]}
                >
                  {balance >= 0 ? '+' : ''}{formatCurrency(balance)}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        {sortedExpenseCategories.length > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Despesas por Categoria" />
            <Card style={styles.categoryChartCard}>
              {sortedExpenseCategories.map((item, index) => {
                const percentage =
                  totalExpenses > 0 ? (item.amount / totalExpenses) * 100 : 0;
                const barWidth = (item.amount / maxExpenseAmount) * chartMaxWidth;
                const isTop = index === 0;

                return (
                  <View key={item.category} style={styles.categoryRow}>
                    <View style={styles.categoryInfo}>
                      <View
                        style={[
                          styles.categoryIconContainer,
                          { backgroundColor: `${categoryColors[item.category]}20` },
                        ]}
                      >
                        <Text style={styles.categoryIcon}>
                          {categoryIcons[item.category]}
                        </Text>
                      </View>
                      <View style={styles.categoryTexts}>
                        <View style={styles.categoryNameRow}>
                          <Text
                            style={[
                              styles.categoryName,
                              isTop && styles.topCategoryName,
                            ]}
                          >
                            {categoryLabels[item.category]}
                          </Text>
                          {isTop && (
                            <Text style={styles.topBadge}>Maior</Text>
                          )}
                        </View>
                        <View style={styles.categoryMeta}>
                          <Text style={styles.categoryAmount}>
                            {formatCurrency(item.amount)}
                          </Text>
                          <Text style={styles.categoryPercentage}>
                            {percentage.toFixed(1)}%
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.barContainer}>
                      <View
                        style={[
                          styles.barTrack,
                          { width: chartMaxWidth },
                        ]}
                      >
                        <View
                          style={[
                            styles.barFill,
                            {
                              width: barWidth,
                              backgroundColor:
                                categoryColors[item.category],
                            },
                          ]}
                        />
                      </View>
                    </View>
                  </View>
                );
              })}
            </Card>
          </View>
        )}

        {sortedIncomeCategories.length > 0 && (
          <View style={styles.section}>
            <SectionHeader title="Receitas por Categoria" />
            <Card style={styles.categoryChartCard}>
              {sortedIncomeCategories.map((item) => {
                const percentage =
                  totalIncome > 0 ? (item.amount / totalIncome) * 100 : 0;
                const barWidth = (item.amount / maxIncomeAmount) * chartMaxWidth;

                return (
                  <View key={item.category} style={styles.categoryRow}>
                    <View style={styles.categoryInfo}>
                      <View
                        style={[
                          styles.categoryIconContainer,
                          { backgroundColor: `${categoryColors[item.category]}20` },
                        ]}
                      >
                        <Text style={styles.categoryIcon}>
                          {categoryIcons[item.category]}
                        </Text>
                      </View>
                      <View style={styles.categoryTexts}>
                        <Text style={styles.categoryName}>
                          {categoryLabels[item.category]}
                        </Text>
                        <View style={styles.categoryMeta}>
                          <Text style={styles.categoryAmount}>
                            {formatCurrency(item.amount)}
                          </Text>
                          <Text style={styles.categoryPercentage}>
                            {percentage.toFixed(1)}%
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={styles.barContainer}>
                      <View
                        style={[
                          styles.barTrack,
                          { width: chartMaxWidth },
                        ]}
                      >
                        <View
                          style={[
                            styles.barFill,
                            {
                              width: barWidth,
                              backgroundColor:
                                categoryColors[item.category],
                            },
                          ]}
                        />
                      </View>
                    </View>
                  </View>
                );
              })}
            </Card>
          </View>
        )}

        {sortedExpenseCategories.length === 0 && sortedIncomeCategories.length === 0 && (
          <View style={styles.emptySection}>
            <Card style={styles.emptyCard}>
              <Text style={styles.emptyIcon}>📊</Text>
              <Text style={styles.emptyTitle}>Sem dados para analisar</Text>
              <Text style={styles.emptyMessage}>
                Adicione transações para ver as suas estatísticas.
              </Text>
            </Card>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.sectionGap,
  },
  header: {
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
  },
  headerTitle: {
    fontSize: theme.typography.fontSize.xxxl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    letterSpacing: -1,
  },
  headerSubtitle: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
  },
  balanceSection: {
    marginTop: theme.spacing.sm,
  },
  mainBalanceCard: {
    marginHorizontal: 0,
  },
  section: {
    gap: theme.spacing.sm,
  },
  comparisonCard: {
    padding: theme.spacing.cardPaddingLarge,
  },
  comparisonRow: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
  },
  comparisonItem: {
    flex: 1,
    gap: theme.spacing.sm,
  },
  comparisonLabel: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  comparisonValue: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    letterSpacing: -0.5,
  },
  progressTrack: {
    height: 6,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    borderRadius: theme.spacing.radius.full,
  },
  comparisonDivider: {
    width: theme.spacing.borderWidth.hairline,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.md,
  },
  savingsRow: {
    flexDirection: 'row',
    paddingTop: theme.spacing.md,
    borderTopWidth: theme.spacing.borderWidth.hairline,
    borderTopColor: theme.colors.borderLight,
  },
  savingsItem: {
    flex: 1,
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  savingsDivider: {
    width: theme.spacing.borderWidth.hairline,
    height: 40,
    backgroundColor: theme.colors.borderLight,
  },
  savingsLabel: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  savingsValue: {
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    letterSpacing: -0.3,
  },
  categoryChartCard: {
    padding: theme.spacing.cardPadding,
    gap: theme.spacing.md,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    minWidth: 160,
  },
  categoryIconContainer: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 20,
  },
  categoryTexts: {
    gap: theme.spacing.xs,
  },
  categoryNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  categoryName: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textPrimary,
  },
  topCategoryName: {
    fontWeight: '700',
  },
  topBadge: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.green,
    backgroundColor: theme.colors.greenLight,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: 1,
    borderRadius: theme.spacing.radius.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  categoryMeta: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: theme.spacing.sm,
  },
  categoryAmount: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  categoryPercentage: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textTertiary,
  },
  barContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  barTrack: {
    height: 8,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: theme.spacing.radius.full,
  },
  emptySection: {
    marginTop: theme.spacing.xl,
  },
  emptyCard: {
    padding: theme.spacing.xxxl,
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  emptyIcon: {
    fontSize: 48,
  },
  emptyTitle: {
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  emptyMessage: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
    textAlign: 'center',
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