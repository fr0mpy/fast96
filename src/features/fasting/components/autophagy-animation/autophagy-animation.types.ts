/**
 * AutophagyAnimation component type definitions
 * Particle-based visualization of cellular cleanup during fasting
 */

import type { ViewStyle } from 'react-native'

/**
 * Type of particle in the autophagy simulation
 */
export type ParticleType = 'debris' | 'lysosome' | 'recycled'

/**
 * Individual particle in the autophagy animation
 */
export interface Particle {
  /** Unique identifier */
  id: number
  /** X position (0-1 normalized) */
  x: number
  /** Y position (0-1 normalized) */
  y: number
  /** Radius in pixels */
  radius: number
  /** Opacity (0-1) */
  opacity: number
  /** Particle type determines behavior and color */
  type: ParticleType
  /** Movement velocity */
  velocity: { x: number; y: number }
  /** Remaining lifespan (0-1, decreases over time) */
  lifespan: number
}

/**
 * Props for the AutophagyAnimation component
 */
export interface AutophagyAnimationProps {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Canvas size in pixels (default: 200) */
  size?: number
  /** Additional className for container */
  className?: string
  /** Additional style for container */
  style?: ViewStyle
}

/**
 * Intensity level information
 */
export interface IntensityInfo {
  /** Normalized intensity (0-1) */
  value: number
  /** Display percentage (0-100) */
  percentage: number
  /** Translation key for level description */
  levelKey: string
}
