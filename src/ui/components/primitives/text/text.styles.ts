/**
 * Text component styles
 * Zero-inline-classnames pattern - all Tailwind classes defined here
 */

export const TextStyles = {
  base: 'text-foreground',

  variants: {
    h1: 'text-4xl font-bold leading-tight',
    h2: 'text-3xl font-bold leading-tight',
    h3: 'text-2xl font-semibold leading-snug',
    h4: 'text-xl font-semibold leading-snug',
    h5: 'text-lg font-semibold leading-normal',
    h6: 'text-base font-semibold leading-normal',
    body: 'text-base leading-relaxed',
    'body-sm': 'text-sm leading-relaxed',
    'body-lg': 'text-lg leading-relaxed',
    caption: 'text-xs leading-normal',
    label: 'text-sm leading-normal',
    overline: 'text-xs uppercase tracking-wider',
  },

  colors: {
    default: 'text-foreground',
    muted: 'text-muted',
    primary: 'text-primary',
    secondary: 'text-secondary',
    success: 'text-success',
    warning: 'text-warning',
    error: 'text-error',
    info: 'text-info',
  },

  weights: {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  alignments: {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  },
} as const
