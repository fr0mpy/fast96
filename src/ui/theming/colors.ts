/**
 * Color palette definitions
 * These are the raw color values used in themes
 */

// iOS system colors
export const SystemColors = {
  // Blues
  blue: '#007AFF',
  blueDark: '#0A84FF',
  // Greens
  green: '#34C759',
  greenDark: '#30D158',
  // Oranges
  orange: '#FF9500',
  orangeDark: '#FF9F0A',
  // Reds
  red: '#FF3B30',
  redDark: '#FF453A',
  // Teals
  teal: '#5AC8FA',
  tealDark: '#64D2FF',
  // Purples
  purple: '#5856D6',
  purpleDark: '#5E5CE6',
  // Pinks
  pink: '#FF2D55',
  pinkDark: '#FF375F',
  // Yellows
  yellow: '#FFCC00',
  yellowDark: '#FFD60A',
} as const

// Grayscale palette
export const GrayScale = {
  // Light mode grays (iOS system grays)
  light: {
    gray1: '#8E8E93',
    gray2: '#AEAEB2',
    gray3: '#C7C7CC',
    gray4: '#D1D1D6',
    gray5: '#E5E5EA',
    gray6: '#F2F2F7',
  },
  // Dark mode grays
  dark: {
    gray1: '#8E8E93',
    gray2: '#636366',
    gray3: '#48484A',
    gray4: '#3A3A3C',
    gray5: '#2C2C2E',
    gray6: '#1C1C1E',
  },
} as const

// Light theme colors
export const LightTheme = {
  primary: SystemColors.blue,
  secondary: SystemColors.purple,
  foreground: '#000000',
  background: '#FFFFFF',
  muted: GrayScale.light.gray1,
  mutedForeground: GrayScale.light.gray1,
  border: GrayScale.light.gray5,
  ring: SystemColors.blue,
  success: SystemColors.green,
  warning: SystemColors.orange,
  error: SystemColors.red,
  info: SystemColors.teal,
  neuBase: GrayScale.light.gray6,
  neuRaised: '#FFFFFF',
  neuPressed: GrayScale.light.gray5,
} as const

// Dark theme colors
export const DarkTheme = {
  primary: SystemColors.blueDark,
  secondary: SystemColors.purpleDark,
  foreground: '#FFFFFF',
  background: '#000000',
  muted: GrayScale.dark.gray1,
  mutedForeground: GrayScale.dark.gray2,
  border: GrayScale.dark.gray4,
  ring: SystemColors.blueDark,
  success: SystemColors.greenDark,
  warning: SystemColors.orangeDark,
  error: SystemColors.redDark,
  info: SystemColors.tealDark,
  neuBase: GrayScale.dark.gray6,
  neuRaised: GrayScale.dark.gray5,
  neuPressed: '#0A0A0A',
} as const

export type ThemeColors = typeof LightTheme
