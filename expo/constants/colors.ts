// Marjane City Design System - Color Tokens
// Based on design.md specifications

export const colors = {
  // Brand Colors
  primary: '#0D4F5C',
  accent: '#1DB954',
  promo: '#E53935',
  gold: '#F9A825',
  
  // Background Colors
  surface: '#F5F5F5',
  card: '#FFFFFF',
  
  // Text Colors
  text: '#1A2E35',
  muted: '#7A9BA8',
  
  // UI Colors
  border: '#E8EFF1',
  success: '#2E7D32',
  error: '#C62828',
  overlay: '#00000066',
  
  // Dark Surface (promo cards, loyalty section)
  darkBg: '#0D4F5C',
  darkCard: '#1A6374',
  
  // Light tints
  lightGreen: '#E8F5E9',
  lightGold: '#FFF8E1',
  lightTeal: '#F0F7F5',
} as const;

export const gradients = {
  loyalty: ['#F9A825', '#E65100'] as const,
  wallet: ['#0D4F5C', '#1A6374'] as const,
  heroScrim: ['#00000000', '#000000CC'] as const,
} as const;

export type Colors = typeof colors;
export type ColorKey = keyof Colors;
