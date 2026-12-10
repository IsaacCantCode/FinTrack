import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle, TextStyle } from 'react-native';
import { theme } from '../theme';

export type CategoryKey =
  | 'food'
  | 'transport'
  | 'shopping'
  | 'entertainment'
  | 'health'
  | 'education'
  | 'other'
  | 'salary'
  | 'freelance'
  | 'investments'
  | 'gifts'
  | 'refunds';

export interface CategoryBadgeProps {
  category: CategoryKey;
  type?: 'expense' | 'income';
  size?: 'sm' | 'md' | 'lg';
  variant?: 'filled' | 'outline' | 'subtle';
  selected?: boolean;
  onPress?: () => void;
  showLabel?: boolean;
  style?: ViewStyle;
}

const categoryConfig: Record<CategoryKey, { icon: string; label: string; color: string; bgLight: string }> = {
  food: { icon: '🍽️', label: 'Alimentação', color: '#FF9F43', bgLight: 'rgba(255, 159, 67, 0.15)' },
  transport: { icon: '🚌', label: 'Transporte', color: '#54A0FF', bgLight: 'rgba(84, 160, 255, 0.15)' },
  shopping: { icon: '🛍️', label: 'Compras', color: '#A55EEA', bgLight: 'rgba(165, 94, 234, 0.15)' },
  entertainment: { icon: '🎮', label: 'Entretenimento', color: '#FF6B9D', bgLight: 'rgba(255, 107, 157, 0.15)' },
  health: { icon: '🏥', label: 'Saúde', color: '#00D4AA', bgLight: 'rgba(0, 212, 170, 0.15)' },
  education: { icon: '📚', label: 'Educação', color: '#FFD93D', bgLight: 'rgba(255, 217, 61, 0.15)' },
  other: { icon: '📦', label: 'Outros', color: '#8C9AAF', bgLight: 'rgba(140, 154, 175, 0.15)' },
  salary: { icon: '💼', label: 'Salário', color: '#28D997', bgLight: 'rgba(40, 217, 151, 0.15)' },
  freelance: { icon: '💻', label: 'Freelance', color: '#16B981', bgLight: 'rgba(22, 185, 129, 0.15)' },
  investments: { icon: '📈', label: 'Investimentos', color: '#10B981', bgLight: 'rgba(16, 185, 129, 0.15)' },
  gifts: { icon: '🎁', label: 'Presentes', color: '#F59E0B', bgLight: 'rgba(245, 158, 11, 0.15)' },
  refunds: { icon: '↩️', label: 'Reembolsos', color: '#3B82F6', bgLight: 'rgba(59, 130, 246, 0.15)' },
};

const sizeConfig = {
  sm: { iconSize: 14, fontSize: 11, px: 8, py: 4, gap: 4, borderRadius: 10 },
  md: { iconSize: 18, fontSize: 13, px: 12, py: 6, gap: 6, borderRadius: 12 },
  lg: { iconSize: 22, fontSize: 15, px: 16, py: 8, gap: 8, borderRadius: 16 },
};

export const CategoryBadge: React.FC<CategoryBadgeProps> = ({
  category,
  type = 'expense',
  size = 'md',
  variant = 'filled',
  selected = false,
  onPress,
  showLabel = true,
  style,
}) => {
  const config = categoryConfig[category] || categoryConfig.other;
  const s = sizeConfig[size];
  const isIncome = type === 'income';
  const color = isIncome ? theme.colors.green : config.color;
  const bgLight = isIncome ? theme.colors.greenLight : config.bgLight;

  const getContainerStyle = (): ViewStyle => {
    switch (variant) {
      case 'outline':
        return {
          borderWidth: theme.spacing.borderWidth.thin,
          borderColor: selected ? color : theme.colors.border,
          backgroundColor: selected ? bgLight : 'transparent',
        };
      case 'subtle':
        return {
          backgroundColor: selected ? bgLight : theme.colors.backgroundSecondary,
          borderWidth: 0,
        };
      default: // filled
        return {
          backgroundColor: selected ? color : bgLight,
          borderWidth: 0,
        };
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'outline':
      case 'subtle':
        return { color: selected ? color : theme.colors.textSecondary };
      default: // filled
        return { color: selected ? (isIncome ? theme.colors.textOnGreen : '#000') : color };
    }
  };

  const containerStyle = getContainerStyle();
  const textStyle = getTextStyle();

  const Component = onPress ? TouchableOpacity : View;

  return (
    <Component
      onPress={onPress}
      activeOpacity={0.85}
      style={[
        {
          borderRadius: s.borderRadius,
          paddingHorizontal: s.px,
          paddingVertical: s.py,
          flexDirection: 'row',
          alignItems: 'center',
          gap: s.gap,
        },
        containerStyle,
        style,
      ]}
    >
      <Text style={{ fontSize: s.iconSize }}>{config.icon}</Text>
      {showLabel && <Text style={[styles.text, textStyle, { fontSize: s.fontSize }]}>{config.label}</Text>}
    </Component>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
  },
});