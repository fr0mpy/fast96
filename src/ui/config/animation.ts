/**
 * Animation configuration constants
 * Reanimated 3 spring configs and timing values
 */

// Spring configurations for Reanimated
export const SPRING = {
  // Quick, responsive animations (buttons, toggles)
  snappy: {
    damping: 15,
    stiffness: 400,
    mass: 0.5,
  },
  // Balanced animations (modals, sheets)
  smooth: {
    damping: 20,
    stiffness: 200,
    mass: 1,
  },
  // Gentle, slow animations (page transitions)
  gentle: {
    damping: 25,
    stiffness: 120,
    mass: 1,
  },
  // Bouncy animations (success states, celebrations)
  bouncy: {
    damping: 10,
    stiffness: 300,
    mass: 0.8,
  },
} as const

// Duration values in milliseconds
export const DURATION = {
  instant: 50,
  fast: 150,
  normal: 200,
  slow: 300,
  verySlow: 500,
} as const

// Easing curves (for timing-based animations)
export const EASING = {
  // Standard Material Design easing
  standard: [0.4, 0, 0.2, 1],
  // Decelerate - for incoming elements
  decelerate: [0, 0, 0.2, 1],
  // Accelerate - for outgoing elements
  accelerate: [0.4, 0, 1, 1],
  // Sharp - for quick adjustments
  sharp: [0.4, 0, 0.6, 1],
} as const

// Opacity values for fade animations
export const OPACITY = {
  hidden: 0,
  disabled: 0.5,
  muted: 0.7,
  visible: 1,
} as const

// Scale values for press/tap feedback
export const SCALE = {
  pressed: 0.95,
  normal: 1,
  emphasized: 1.05,
} as const

// Offset values for slide animations
export const OFFSET = {
  // Vertical offsets
  slideUp: { y: 20 },
  slideDown: { y: -20 },
  // Horizontal offsets
  slideLeft: { x: 20 },
  slideRight: { x: -20 },
  // Larger offsets for page transitions
  pageSlideUp: { y: 100 },
  pageSlideDown: { y: -100 },
} as const
