/**
 * Typography tokens as Tailwind class strings
 */

export const TypographyTokens = {
  // Font sizes with appropriate line heights
  size: {
    xs: 'text-xs leading-4', // 12px / 16px
    sm: 'text-sm leading-5', // 14px / 20px
    base: 'text-base leading-6', // 16px / 24px
    lg: 'text-lg leading-7', // 18px / 28px
    xl: 'text-xl leading-7', // 20px / 28px
    '2xl': 'text-2xl leading-8', // 24px / 32px
    '3xl': 'text-3xl leading-9', // 30px / 36px
    '4xl': 'text-4xl leading-10', // 36px / 40px
  },

  // Font weights
  weight: {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  // Font families
  family: {
    sans: 'font-sans',
    heading: 'font-heading',
  },

  // Text colors
  color: {
    default: 'text-foreground',
    muted: 'text-muted',
    primary: 'text-primary',
    secondary: 'text-secondary',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
    info: 'text-info',
  },

  // Text alignment
  align: {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  },
} as const

// Pre-composed heading styles
export const HeadingStyles = {
  h1: 'text-4xl font-bold leading-tight text-foreground',
  h2: 'text-3xl font-bold leading-tight text-foreground',
  h3: 'text-2xl font-semibold leading-snug text-foreground',
  h4: 'text-xl font-semibold leading-snug text-foreground',
  h5: 'text-lg font-semibold leading-normal text-foreground',
  h6: 'text-base font-semibold leading-normal text-foreground',
} as const

// Pre-composed body styles
export const BodyStyles = {
  lg: 'text-lg leading-relaxed text-foreground',
  base: 'text-base leading-relaxed text-foreground',
  sm: 'text-sm leading-relaxed text-foreground',
  xs: 'text-xs leading-normal text-foreground',
} as const
