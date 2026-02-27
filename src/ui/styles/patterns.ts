/**
 * Common style patterns as Tailwind class strings
 * These are reusable combinations of utilities
 */

// Flex layout patterns
export const FlexPatterns = {
  // Row layouts
  row: 'flex flex-row',
  rowCenter: 'flex flex-row items-center',
  rowBetween: 'flex flex-row items-center justify-between',
  rowAround: 'flex flex-row items-center justify-around',
  rowEvenly: 'flex flex-row items-center justify-evenly',

  // Column layouts
  col: 'flex flex-col',
  colCenter: 'flex flex-col items-center',
  colStart: 'flex flex-col items-start',
  colEnd: 'flex flex-col items-end',

  // Centering
  center: 'flex items-center justify-center',
  centerX: 'flex justify-center',
  centerY: 'flex items-center',

  // Grow/shrink
  grow: 'flex-grow',
  shrink: 'flex-shrink',
  none: 'flex-none',
  '1': 'flex-1',
} as const

// Position patterns
export const PositionPatterns = {
  absolute: 'absolute',
  relative: 'relative',
  fixed: 'fixed',
  // Fill parent
  fill: 'absolute inset-0',
  fillX: 'absolute left-0 right-0',
  fillY: 'absolute top-0 bottom-0',
  // Centering with absolute
  centerAbsolute: 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
} as const

// Border patterns
export const BorderPatterns = {
  default: 'border border-border',
  top: 'border-t border-border',
  bottom: 'border-b border-border',
  left: 'border-l border-border',
  right: 'border-r border-border',
  // Rounded
  rounded: {
    none: 'rounded-none',
    sm: 'rounded-theme-sm',
    md: 'rounded-theme-md',
    lg: 'rounded-theme-lg',
    xl: 'rounded-theme-xl',
    full: 'rounded-full',
  },
} as const

// Shadow patterns
export const ShadowPatterns = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  default: 'shadow',
  md: 'shadow-md',
  lg: 'shadow-lg',
  xl: 'shadow-xl',
  card: 'shadow-card',
  cardHover: 'shadow-card-hover',
  // Neumorphic
  neuRaised: 'shadow-neu-raised',
  neuPressed: 'shadow-neu-pressed',
} as const

// Interactive patterns
export const InteractivePatterns = {
  // Pressable feedback
  pressable: 'active:opacity-70',
  pressableScale: 'active:scale-95',
  // Disabled state
  disabled: 'opacity-50',
  // Focus ring
  focusRing: 'focus:ring-2 focus:ring-ring focus:ring-offset-2',
} as const

// Background patterns
export const BackgroundPatterns = {
  default: 'bg-background',
  muted: 'bg-muted',
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  transparent: 'bg-transparent',
  // Neumorphic
  neuBase: 'bg-neu-base',
  neuRaised: 'bg-neu-raised',
  neuPressed: 'bg-neu-pressed',
} as const
