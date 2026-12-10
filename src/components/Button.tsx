import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Easing } from 'react-native';
import { theme } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'success';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  disabled?: boolean;
  onPress?: () => void;
  style?: any;
  titleStyle?: any;
}

const variantStyles: Record<ButtonVariant, { bg: string; text: string; border: string; activeBg: string }> = {
  primary: {
    bg: theme.colors.green,
    text: theme.colors.textOnGreen,
    border: theme.colors.green,
    activeBg: theme.colors.greenSecondary,
  },
  secondary: {
    bg: 'transparent',
    text: theme.colors.green,
    border: theme.colors.green,
    activeBg: theme.colors.greenLight,
  },
  ghost: {
    bg: 'transparent',
    text: theme.colors.textPrimary,
    border: 'transparent',
    activeBg: 'rgba(255,255,255,0.06)',
  },
  danger: {
    bg: theme.colors.coral,
    text: theme.colors.textOnCoral,
    border: theme.colors.coral,
    activeBg: theme.colors.coralSecondary,
  },
  success: {
    bg: theme.colors.green,
    text: theme.colors.textOnGreen,
    border: theme.colors.green,
    activeBg: theme.colors.greenSecondary,
  },
};

const sizeStyles: Record<ButtonSize, { h: number; px: number; py: number; fontSize: number; gap: number }> = {
  sm: { h: theme.spacing.buttonHeightSmall, px: 16, py: 8, fontSize: 13, gap: 6 },
  md: { h: theme.spacing.buttonHeight, px: 24, py: 12, fontSize: 15, gap: 8 },
  lg: { h: 56, px: 28, py: 14, fontSize: 17, gap: 10 },
};

export const Button = ({
  title,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  disabled,
  onPress,
  style,
  titleStyle,
}: ButtonProps) => {
  const v = variantStyles[variant];
  const s = sizeStyles[size];
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={isDisabled ? 1 : 0.85}
      style={[
        styles.container,
        { height: s.h },
        { paddingHorizontal: s.px },
        { backgroundColor: isDisabled ? theme.colors.borderLight : v.bg },
        { borderColor: isDisabled ? theme.colors.borderLight : v.border },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {loading ? (
        <Animated.View style={styles.spinnerContainer}>
          <Spinner size={s.fontSize + 2} color={v.text} />
        </Animated.View>
      ) : (
        <>
          {leftIcon && <View style={{ marginRight: s.gap }}>{leftIcon}</View>}
          <Text
            style={[
              styles.title,
              { color: isDisabled ? theme.colors.textTertiary : v.text },
              { fontSize: s.fontSize },
              titleStyle,
            ]}
          >
            {title}
          </Text>
          {rightIcon && <View style={{ marginLeft: s.gap }}>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.spacing.radius.md,
    borderWidth: theme.spacing.borderWidth.thin,
  },
  fullWidth: {
    width: '100%',
  },
  title: {
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  spinnerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

interface SpinnerProps {
  size?: number;
  color?: string;
}

const Spinner: React.FC<SpinnerProps> = ({ size = 20, color = theme.colors.textPrimary }) => {
  const spin = React.useMemo(() => new Animated.Value(0), []);

  React.useEffect(() => {
    spin.setValue(0);
    Animated.timing(spin, {
      toValue: 1,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  }, [spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={{
        transform: [{ rotate }],
        width: size,
        height: size,
        borderWidth: 2,
        borderRadius: size / 2,
        borderColor: color,
        borderTopColor: 'transparent',
        borderRightColor: 'transparent',
      }}
    />
  );
};