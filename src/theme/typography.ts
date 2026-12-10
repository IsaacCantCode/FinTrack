import { Platform } from 'react-native';

export const typography = {
  fontFamily: {
    regular: Platform.select({ ios: 'SF Pro Text', android: 'Roboto', default: 'System' }),
    medium: Platform.select({ ios: 'SF Pro Text', android: 'Roboto-Medium', default: 'System' }),
    semibold: Platform.select({ ios: 'SF Pro Text', android: 'Roboto-Medium', default: 'System' }),
    bold: Platform.select({ ios: 'SF Pro Text', android: 'Roboto-Bold', default: 'System' }),
    mono: Platform.select({ ios: 'SF Mono', android: 'Roboto-Mono', default: 'monospace' }),
  },

  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 32,
    display: 40,
  },

  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
    mono: 1.3,
  },

  letterSpacing: {
    tight: -0.5,
    normal: 0,
    wide: 0.5,
    wider: 1,
  },

  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },

  // Semantic text styles
  styles: {
    display: {
      fontSize: 40,
      lineHeight: 48,
      fontWeight: '700' as const,
      letterSpacing: -0.5,
    },
    headline1: {
      fontSize: 32,
      lineHeight: 40,
      fontWeight: '700' as const,
      letterSpacing: -0.3,
    },
    headline2: {
      fontSize: 24,
      lineHeight: 32,
      fontWeight: '600' as const,
      letterSpacing: -0.2,
    },
    headline3: {
      fontSize: 20,
      lineHeight: 28,
      fontWeight: '600' as const,
      letterSpacing: -0.1,
    },
    titleLarge: {
      fontSize: 17,
      lineHeight: 24,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    titleMedium: {
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '600' as const,
      letterSpacing: 0,
    },
    titleSmall: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '600' as const,
      letterSpacing: 0.2,
    },
    bodyLarge: {
      fontSize: 17,
      lineHeight: 24,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    bodyMedium: {
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    bodySmall: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '400' as const,
      letterSpacing: 0,
    },
    labelLarge: {
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '500' as const,
      letterSpacing: 0.1,
    },
    labelMedium: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '500' as const,
      letterSpacing: 0.2,
    },
    labelSmall: {
      fontSize: 11,
      lineHeight: 16,
      fontWeight: '500' as const,
      letterSpacing: 0.5,
      textTransform: 'uppercase' as const,
    },
    monoLarge: {
      fontSize: 17,
      lineHeight: 24,
      fontWeight: '400' as const,
      fontFamily: Platform.select({ ios: 'SF Mono', android: 'Roboto-Mono', default: 'monospace' }),
    },
    monoMedium: {
      fontSize: 15,
      lineHeight: 22,
      fontWeight: '400' as const,
      fontFamily: Platform.select({ ios: 'SF Mono', android: 'Roboto-Mono', default: 'monospace' }),
    },
    monoSmall: {
      fontSize: 13,
      lineHeight: 20,
      fontWeight: '400' as const,
      fontFamily: Platform.select({ ios: 'SF Mono', android: 'Roboto-Mono', default: 'monospace' }),
    },
  },
} as const;

export type Typography = typeof typography;