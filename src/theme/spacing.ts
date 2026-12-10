export const spacing = {
  // Base unit: 4px
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  huge: 64,

  // Semantic spacing
  screenPadding: 20,
  screenPaddingHorizontal: 20,
  screenPaddingVertical: 16,

  cardPadding: 16,
  cardPaddingLarge: 20,

  sectionGap: 24,
  itemGap: 12,
  itemGapSmall: 8,

  buttonHeight: 52,
  buttonHeightSmall: 40,

  inputHeight: 52,
  inputHeightSmall: 44,

  radius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    xxl: 24,
    full: 9999,
  },

  borderWidth: {
    hairline: 0.5,
    thin: 1,
    medium: 2,
  },

  iconSize: {
    xs: 16,
    sm: 20,
    md: 24,
    lg: 28,
    xl: 32,
    xxl: 40,
  },
} as const;

export type Spacing = typeof spacing;