import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { theme } from '../theme';

export interface SummaryCardProps {
  title: string;
  value: number | string;
  trend?: { value: number; label: string } | null;
  icon?: React.ReactNode;
  iconBgColor?: string;
  iconColor?: string;
  valueColor?: string;
  style?: any;
  onPress?: () => void;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  value,
  trend = null,
  icon,
  iconBgColor = theme.colors.greenLight,
  iconColor = theme.colors.green,
  valueColor = theme.colors.textPrimary,
  style,
  onPress,
}) => {
  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-PT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 2,
    }).format(val);
  };

  const displayValue = typeof value === 'number' ? formatCurrency(value) : value;

  const content = (
    <View style={styles.content}>
      <View style={styles.left}>
        {icon ? (
          <View style={[styles.iconWrapper, { backgroundColor: iconBgColor }]}>
            <Text style={{ color: iconColor }}>{icon}</Text>
          </View>
        ) : null}
        <View style={styles.textGroup}>
          <Text style={styles.title}>{title}</Text>
          <Text style={[styles.value, { color: valueColor }]}>{displayValue}</Text>
        </View>
      </View>
      {trend && (
        <View style={[styles.trend, { backgroundColor: trend.value >= 0 ? theme.colors.greenLight : theme.colors.coralLight }]}>
          <Text
            style={[
              styles.trendText,
              { color: trend.value >= 0 ? theme.colors.green : theme.colors.coral },
            ]}
          >
            {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label}
          </Text>
        </View>
      )}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.9}
        style={[styles.container, style]}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={[styles.container, style]}>{content}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.spacing.radius.lg,
    padding: theme.spacing.cardPadding,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: theme.spacing.radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textGroup: {
    gap: 2,
  },
  title: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
  value: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  trend: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.spacing.radius.full,
    minWidth: 70,
    alignItems: 'center',
  },
  trendText: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
  },
});