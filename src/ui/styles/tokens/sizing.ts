/**
 * Sizing tokens as Tailwind class strings
 * WCAG 2.5.8 compliant touch target sizes
 */

// Component height tokens
export const ComponentHeight = {
  // Buttons - minimum 44px for touch target
  buttonSm: 'h-8',
  buttonMd: 'h-11', // 44px - WCAG compliant
  buttonLg: 'h-14',

  // Inputs - minimum 44px for touch target
  inputSm: 'h-9',
  inputMd: 'h-11', // 44px - WCAG compliant
  inputLg: 'h-14',

  // List items - minimum 44px for touch target
  listItemSm: 'h-11', // 44px - WCAG compliant
  listItemMd: 'h-14',
  listItemLg: 'h-18',

  // Headers
  header: 'h-14',
  headerLg: 'h-16',
} as const

// Text line height tokens
export const TextHeight = {
  xs: 'leading-4', // 16px
  sm: 'leading-5', // 20px
  base: 'leading-6', // 24px
  lg: 'leading-7', // 28px
  xl: 'leading-7', // 28px
  '2xl': 'leading-8', // 32px
  '3xl': 'leading-9', // 36px
  '4xl': 'leading-10', // 40px
} as const

// Width tokens
export const Width = {
  full: 'w-full',
  auto: 'w-auto',
  screen: 'w-screen',
  min: 'min-w-0',
  max: 'max-w-full',
  // Common max-widths
  xs: 'max-w-xs',
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
} as const

// Touch target minimum class
export const TouchTarget = 'min-h-[44px] min-w-[44px]'
