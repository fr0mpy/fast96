/**
 * Card component styles
 * Includes standard and neumorphic variants
 */

export const CardStyles = {
  // Base container styles
  container: 'overflow-hidden',

  variants: {
    // Standard variants
    default: [
      'bg-background',
      'rounded-theme-xl',
      'shadow-card',
    ].join(' '),

    outline: [
      'bg-background',
      'rounded-theme-xl',
      'border border-border',
    ].join(' '),

    // Neumorphic variants
    'neu-raised': [
      'bg-neu-base',
      'rounded-theme-xl',
      'shadow-neu-raised',
    ].join(' '),

    'neu-flat': [
      'bg-neu-base',
      'rounded-theme-xl',
      'border border-border/50',
    ].join(' '),

    'neu-pressed': [
      'bg-neu-pressed',
      'rounded-theme-xl',
      'shadow-neu-pressed',
    ].join(' '),
  },

  // Card header
  header: 'flex-col space-y-1.5 p-4',

  // Card title
  title: 'font-heading text-lg font-semibold text-foreground',

  // Card description
  description: 'text-sm text-muted',

  // Card content
  content: 'p-4 pt-0',

  // Card content with padding on all sides
  contentPadded: 'p-4',

  // Card footer
  footer: 'flex-row items-center p-4 pt-0',

  // Card footer with border
  footerBordered: 'flex-row items-center p-4 border-t border-border',
} as const

// Platform-specific shadow styles for neumorphism
export const CardNeuShadowStyles = {
  raised: {
    // Outer shadow for raised effect
    shadowColor: '#000000',
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  pressed: {
    // Inner shadow effect (simulated)
    shadowColor: '#000000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
} as const
