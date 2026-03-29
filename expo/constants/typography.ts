// Marjane City Design System - Typography
// Based on design.md specifications

export const typography = {
  fonts: {
    primary: 'DMSans',
    display: 'Sora',
    arabic: 'Cairo',
  },
  
  sizes: {
    'display-xl': { size: 28, lineHeight: 34, weight: '700' as const },
    'display-lg': { size: 24, lineHeight: 30, weight: '700' as const },
    'display-md': { size: 20, lineHeight: 26, weight: '600' as const },
    'display-sm': { size: 18, lineHeight: 24, weight: '600' as const },
    'body-lg': { size: 16, lineHeight: 22, weight: '400' as const },
    'body-md': { size: 14, lineHeight: 20, weight: '400' as const },
    'body-sm': { size: 12, lineHeight: 17, weight: '400' as const },
    'price-lg': { size: 28, lineHeight: 34, weight: '700' as const },
    'price-md': { size: 18, lineHeight: 24, weight: '700' as const },
    'price-sm': { size: 14, lineHeight: 18, weight: '500' as const },
    badge: { size: 11, lineHeight: 14, weight: '600' as const },
    'arabic-body': { size: 16, lineHeight: 22, weight: '400' as const },
    'arabic-sm': { size: 13, lineHeight: 18, weight: '400' as const },
  },
} as const;

export type Typography = typeof typography;
