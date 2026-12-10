import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { theme } from '../theme';

export interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: any;
  inputStyle?: any;
  labelStyle?: any;
  style?: any;
  value?: string;
  onChangeText?: (text: string) => void;
  editable?: boolean;
  placeholder?: string;
  placeholderTextColor?: string;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  autoCorrect?: boolean;
  keyboardType?: 'default' | 'numeric' | 'decimal-pad' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
  returnKeyType?: 'done' | 'go' | 'next' | 'search' | 'send';
  onSubmitEditing?: () => void;
  onFocus?: () => void;
  onBlur?: () => void;
  maxLength?: number;
  multiline?: boolean;
  numberOfLines?: number;
  textAlignVertical?: 'auto' | 'top' | 'bottom' | 'center';
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  labelStyle,
  style,
  value = '',
  onChangeText,
  editable = true,
  placeholder = '',
  placeholderTextColor,
  autoCapitalize = 'sentences',
  autoCorrect = false,
  keyboardType = 'default',
  secureTextEntry = false,
  returnKeyType = 'done',
  onSubmitEditing,
  onFocus,
  onBlur,
  maxLength,
  multiline = false,
  numberOfLines,
  textAlignVertical = 'top',
}) => {
  const hasError = !!error;
  const borderColor = hasError ? theme.colors.borderError : theme.colors.border;

  const inputWrapperStyle = multiline
    ? styles.inputWrapperMultiline
    : styles.inputWrapper;

  return (
    <View style={[styles.container, containerStyle]}>
      {label && (
        <Text style={[styles.label, { color: hasError ? theme.colors.error : theme.colors.textSecondary }, labelStyle]}>
          {label}
        </Text>
      )}
      <View
        style={[
          inputWrapperStyle,
          {
            borderColor,
            backgroundColor: editable ? theme.colors.backgroundSecondary : theme.colors.backgroundTertiary,
          },
          style,
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          editable={editable}
          placeholder={placeholder}
          placeholderTextColor={placeholderTextColor ?? theme.colors.textTertiary}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          keyboardType={keyboardType}
          secureTextEntry={secureTextEntry}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
          onFocus={onFocus}
          onBlur={onBlur}
          maxLength={maxLength}
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={textAlignVertical}
          style={[
            styles.input,
            multiline && styles.inputMultiline,
            { color: theme.colors.textPrimary },
            { paddingLeft: leftIcon ? 0 : undefined },
            { paddingRight: rightIcon ? 0 : undefined },
            inputStyle,
          ]}
          selectionColor={theme.colors.green}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </View>
      {(error || helperText) && (
        <Text
          style={[
            styles.helperText,
            { color: hasError ? theme.colors.error : theme.colors.textTertiary },
          ]}
        >
          {error || helperText}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    gap: 6,
  },
  label: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    height: theme.spacing.inputHeight,
    borderWidth: theme.spacing.borderWidth.thin,
    borderRadius: theme.spacing.radius.md,
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  inputWrapperMultiline: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    minHeight: theme.spacing.inputHeight,
    borderWidth: theme.spacing.borderWidth.thin,
    borderRadius: theme.spacing.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  input: {
    flex: 1,
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
  },
  inputMultiline: {
    paddingTop: 0,
    paddingBottom: 0,
  },
  iconLeft: {
    justifyContent: 'center',
  },
  iconRight: {
    justifyContent: 'center',
  },
  helperText: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
  },
});