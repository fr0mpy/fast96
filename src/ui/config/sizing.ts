/**
 * Sizing configuration constants
 * Touch targets, component heights, and spacing values
 */

// WCAG 2.5.8 compliant touch target sizes (minimum 44px)
export const TOUCH_TARGET = {
  minimum: 44, // Minimum touch target size (44x44)
  comfortable: 48, // Comfortable touch target
  large: 56, // Large touch target for important actions
} as const

// Component height tokens
export const COMPONENT_HEIGHT = {
  // Buttons
  buttonSm: 32,
  buttonMd: 44, // WCAG compliant
  buttonLg: 52,

  // Inputs
  inputSm: 36,
  inputMd: 44, // WCAG compliant
  inputLg: 52,

  // List items
  listItemSm: 44, // WCAG compliant
  listItemMd: 56,
  listItemLg: 72,

  // Navigation
  header: 56,
  tabBar: 83, // Includes safe area padding on iOS
  bottomSheet: 'auto',
} as const

// Text line heights
export const TEXT_HEIGHT = {
  xs: 16, // text-xs
  sm: 20, // text-sm
  base: 24, // text-base
  lg: 28, // text-lg
  xl: 28, // text-xl
  '2xl': 32, // text-2xl
  '3xl': 36, // text-3xl
  '4xl': 40, // text-4xl
} as const

// Icon sizes
export const ICON_SIZE = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  '2xl': 48,
} as const

// Avatar sizes
export const AVATAR_SIZE = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 56,
  xl: 80,
  '2xl': 120,
} as const

// Border radius values (in pixels)
export const RADIUS = {
  none: 0,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
} as const

// Spacing scale (in pixels, based on 4px grid)
export const SPACING = {
  0: 0,
  0.5: 2,
  1: 4,
  1.5: 6,
  2: 8,
  2.5: 10,
  3: 12,
  3.5: 14,
  4: 16,
  5: 20,
  6: 24,
  7: 28,
  8: 32,
  9: 36,
  10: 40,
  11: 44,
  12: 48,
  14: 56,
  16: 64,
  20: 80,
  24: 96,
  28: 112,
  32: 128,
} as const
