import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { theme } from '../theme';

export interface SearchBarProps extends Omit<TextInputProps, 'style' | 'onChangeText' | 'value'> {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
  style?: any;
  inputStyle?: any;
  showCancel?: boolean;
  cancelText?: string;
  onCancel?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Procurar...',
  value,
  onChangeText,
  onClear,
  style,
  inputStyle,
  showCancel = false,
  cancelText = 'Cancelar',
  onCancel,
  ...props
}) => {
  const hasText = value.length > 0;

  return (
    <View style={[styles.container, style]}>
      <View style={styles.wrapper}>
        <View style={styles.iconWrapper}>
          <Text style={styles.icon}>🔍</Text>
        </View>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textTertiary}
          style={[
            styles.input,
            { color: theme.colors.textPrimary },
            inputStyle,
          ]}
          selectionColor={theme.colors.green}
          autoCapitalize="none"
          autoCorrect={false}
          spellCheck={false}
          {...props}
        />
        {hasText && onClear && (
          <TouchableOpacity onPress={onClear} activeOpacity={0.7} style={styles.clearButton}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      {showCancel && (
        <TouchableOpacity onPress={onCancel} activeOpacity={0.85} style={styles.cancelButton}>
          <Text style={styles.cancelText}>{cancelText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  wrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: theme.spacing.inputHeight,
    backgroundColor: theme.colors.backgroundSecondary,
    borderRadius: theme.spacing.radius.md,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  iconWrapper: {
    justifyContent: 'center',
  },
  icon: {
    fontSize: theme.spacing.iconSize.md,
  },
  input: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
  },
  clearButton: {
    padding: theme.spacing.xs,
    justifyContent: 'center',
  },
  clearIcon: {
    fontSize: theme.typography.fontSize.xs,
    color: theme.colors.textTertiary,
    fontWeight: '600',
  },
  cancelButton: {
    paddingHorizontal: theme.spacing.md,
  },
  cancelText: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.green,
  },
});