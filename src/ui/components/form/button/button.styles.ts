/**
 * Button component styles
 * Includes standard and neumorphic variants
 */

export const ButtonStyles = {
  base: [
    'flex-row items-center justify-center',
    'rounded-theme-xl',
    'active:scale-95',
    'transition-transform',
  ].join(' '),

  variants: {
    // Standard variants
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    outline: 'border-2 border-primary bg-transparent',
    ghost: 'bg-transparent',

    // Neumorphic variants
    'neu-raised': [
      'bg-neu-base',
      // iOS shadow
      'shadow-neu-raised',
    ].join(' '),

    'neu-flat': [
      'bg-neu-base',
      'border border-border',
    ].join(' '),
  },

  // Pressed states for neumorphic buttons
  pressedVariants: {
    primary: 'bg-primary/90',
    secondary: 'bg-secondary/90',
    outline: 'bg-primary/10',
    ghost: 'bg-foreground/5',
    'neu-raised': 'shadow-neu-pressed',
    'neu-flat': 'bg-neu-pressed',
  },

  sizes: {
    sm: 'h-9 px-3 gap-1.5',
    md: 'h-11 px-4 gap-2',    // 44px - WCAG compliant
    lg: 'h-14 px-6 gap-2.5',
  },

  fullWidth: 'w-full',

  disabled: 'opacity-50',

  text: {
    primary: 'text-white font-semibold text-base',
    secondary: 'text-white font-semibold text-base',
    outline: 'text-primary font-semibold text-base',
    ghost: 'text-foreground font-medium text-base',
    'neu-raised': 'text-foreground font-semibold text-base',
    'neu-flat': 'text-foreground font-semibold text-base',
  },

  textSizes: {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  },

  // Spinner colors per variant
  spinnerColors: {
    primary: '#FFFFFF',
    secondary: '#FFFFFF',
    outline: '#007AFF',
    ghost: '#000000',
    'neu-raised': '#000000',
    'neu-flat': '#000000',
  },

  icon: {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  },
} as const

// Platform-specific shadow styles for neumorphism
// These will be applied via StyleSheet for iOS
export const NeuShadowStyles = {
  raised: {
    // Light shadow (top-left highlight)
    shadowColor: '#FFFFFF',
    shadowOffset: { width: -4, height: -4 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
    // For Android
    elevation: 8,
  },
  pressed: {
    // Dark shadow (inner shadow effect simulated)
    shadowColor: '#000000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
} as const
