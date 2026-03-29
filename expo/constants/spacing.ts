// Marjane City Design System - Spacing Tokens
// Based on design.md specifications

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 48,
} as const;

export const layout = {
  screenHorizontalPadding: 16,
  sectionVerticalGap: 24,
  cardGridGap: 12,
  productCardBorderRadius: 16,
  inputHeight: 56,
  buttonHeight: 56,
  tabBarHeight: 64,
} as const;

export type Spacing = typeof spacing;
export type SpacingKey = keyof Spacing;
