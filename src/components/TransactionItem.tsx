import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { theme } from '../theme';
import { Transaction } from '../types';

export interface TransactionItemProps extends Omit<TouchableOpacityProps, 'style' | 'children'> {
  transaction: Transaction;
  onPress?: () => void;
  onLongPress?: () => void;
  showCategory?: boolean;
  style?: any;
}

export const TransactionItem: React.FC<TransactionItemProps> = ({
  transaction,
  onPress,
  onLongPress,
  showCategory = true,
  style,
  ...props
}) => {
  const isIncome = transaction.type === 'income';
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatDate = (date: Date | string) => {
    const d = new Date(date);
    return d.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit' });
  };

  const categoryColors: Record<string, string> = {
    food: '#FF9F43',
    transport: '#54A0FF',
    shopping: '#A55EEA',
    entertainment: '#FF6B9D',
    health: '#00D4AA',
    education: '#FFD93D',
    other: '#8C9AAF',
  };

  const categoryIcons: Record<string, string> = {
    food: '🍽️',
    transport: '🚌',
    shopping: '🛍️',
    entertainment: '🎮',
    health: '🏥',
    education: '📚',
    other: '📦',
  };

  const categoryLabels: Record<string, string> = {
    food: 'Alimentação',
    transport: 'Transporte',
    shopping: 'Compras',
    entertainment: 'Entretenimento',
    health: 'Saúde',
    education: 'Educação',
    other: 'Outros',
  };

  const categoryColor = categoryColors[transaction.category] || theme.colors.textTertiary;
  const categoryIcon = categoryIcons[transaction.category] || '📦';
  const categoryLabel = categoryLabels[transaction.category] || transaction.category;

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.85}
      style={[
        styles.container,
        { backgroundColor: theme.colors.card },
        style,
      ]}
      {...props}
    >
      <View style={styles.content}>
        <View style={[styles.categoryBadge, { backgroundColor: `${categoryColor}20` }]}>
          <Text style={styles.categoryIcon}>{categoryIcon}</Text>
        </View>

        <View style={[styles.details, { flex: 1 }]}>
          <View style={styles.topRow}>
            <Text style={styles.name} numberOfLines={1}>{transaction.name}</Text>
            <Text
              style={[
                styles.amount,
                { color: isIncome ? theme.colors.green : theme.colors.coral },
              ]}
            >
              {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
            </Text>
          </View>

          <View style={styles.bottomRow}>
            {showCategory && (
              <View style={styles.categoryPill}>
                <Text style={[styles.categoryText, { color: categoryColor }]}>{categoryLabel}</Text>
              </View>
            )}
            <Text style={styles.date}>{formatDate(transaction.date)}</Text>
          </View>
        </View>

        <View style={styles.chevron}>
          <Text style={styles.chevronText}>›</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: theme.spacing.radius.md,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
  },
  categoryBadge: {
    width: 44,
    height: 44,
    borderRadius: theme.spacing.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIcon: {
    fontSize: 20,
  },
  details: {
    flex: 1,
    gap: theme.spacing.xs,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: theme.spacing.sm,
  },
  name: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textPrimary,
    flex: 1,
  },
  amount: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    flexShrink: 0,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    flexWrap: 'wrap',
  },
  categoryPill: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
  },
  categoryText: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    textTransform: 'uppercase',
    letterSpacing: 0.3,
  },
  date: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
  chevron: {
    paddingLeft: theme.spacing.sm,
  },
  chevronText: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
});