// Google Font configuration - Inter
// Inter is a highly legible sans-serif designed for screens

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
} as const;

export type FontFamily = typeof fonts;
