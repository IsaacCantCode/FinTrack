import React from 'react';
import { View, TouchableOpacity, StyleSheet, ViewStyle } from 'react-native';
import { theme } from '../theme';

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  elevated?: boolean;
  glass?: boolean;
  bordered?: boolean;
  onPress?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = 'md',
  elevated = false,
  glass = false,
  bordered = true,
  onPress,
}) => {
  const paddingMap = {
    none: 0,
    sm: theme.spacing.sm,
    md: theme.spacing.cardPadding,
    lg: theme.spacing.cardPaddingLarge,
  };

  const bgColor = glass
    ? theme.colors.cardGlass
    : elevated
    ? theme.colors.cardElevated
    : theme.colors.card;

  const shadow = elevated
    ? {
        shadowColor: theme.colors.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
      }
    : {};

  const border = bordered
    ? { borderWidth: theme.spacing.borderWidth.hairline, borderColor: theme.colors.border }
    : {};

  const baseStyle = [
    styles.container,
    { backgroundColor: bgColor },
    { borderRadius: theme.spacing.radius.lg },
    { padding: paddingMap[padding] },
    shadow,
    border,
    style,
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.9} style={baseStyle}>
        {children}
      </TouchableOpacity>
    );
  }

  return <View style={baseStyle}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {},
});