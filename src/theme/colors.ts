export const colors = {
  // Backgrounds
  background: '#080D18',
  backgroundSecondary: '#101827',
  backgroundTertiary: '#151F30',

  // Cards & Surfaces
  card: '#151F30',
  cardElevated: '#1A2538',
  cardGlass: 'rgba(21, 31, 48, 0.85)',

  // Brand Colors
  green: '#28D997',
  greenSecondary: '#16B981',
  greenLight: 'rgba(40, 217, 151, 0.15)',
  greenGlow: 'rgba(40, 217, 151, 0.3)',

  coral: '#FF6B75',
  coralSecondary: '#E85560',
  coralLight: 'rgba(255, 107, 117, 0.15)',
  coralGlow: 'rgba(255, 107, 117, 0.3)',

  // Text
  textPrimary: '#F5F7FA',
  textSecondary: '#8C9AAF',
  textTertiary: '#5A6B85',
  textInverse: '#080D18',
  textOnGreen: '#042318',
  textOnCoral: '#3D0A0C',

  // Borders & Dividers
  border: '#253247',
  borderLight: '#1E2A3E',
  borderFocus: '#28D997',
  borderError: '#FF6B75',

  // Gradients
  gradientGreen: ['#28D997', '#16B981'] as const,
  gradientCoral: ['#FF6B75', '#E85560'] as const,
  gradientCard: ['rgba(255,255,255,0.03)', 'rgba(255,255,255,0.01)'] as const,
  gradientBackground: ['#080D18', '#101827'] as const,

  // Shadows
  shadow: 'rgba(0, 0, 0, 0.4)',
  shadowGreen: 'rgba(40, 217, 151, 0.2)',
  shadowCoral: 'rgba(255, 107, 117, 0.2)',

  // Status
  success: '#28D997',
  warning: '#FBBF24',
  error: '#FF6B75',
  info: '#3B82F6',

  // Overlay
  overlay: 'rgba(8, 13, 24, 0.8)',
  overlayModal: 'rgba(8, 13, 24, 0.95)',
} as const;

export type Colors = typeof colors;