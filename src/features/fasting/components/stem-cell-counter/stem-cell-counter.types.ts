/**
 * StemCellCounter component type definitions
 */

import type { ViewStyle } from 'react-native'

/**
 * Stem cell regeneration state based on fasting duration
 * - dormant: <48 hours - stem cells in normal state
 * - activating: 48-72 hours - IGF-1 suppression triggering activation
 * - active: 72+ hours - full stem cell regeneration mode
 */
export type StemCellState = 'dormant' | 'activating' | 'active'

/**
 * Props for the StemCellCounter component
 */
export interface StemCellCounterProps {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Counter diameter in pixels (default: 140) */
  size?: number
  /** Additional className for container */
  className?: string
  /** Additional style for container */
  style?: ViewStyle
}

/**
 * Computed stem cell data based on fasting duration
 */
export interface StemCellData {
  /** Current regeneration state */
  state: StemCellState
  /** Progress within current state (0-1) for arc display */
  progress: number
  /** IGF-1 suppression level (0-1, where lower is better for regeneration) */
  igf1Level: number
  /** Overall regeneration score (0-100) */
  regenerationScore: number
}
