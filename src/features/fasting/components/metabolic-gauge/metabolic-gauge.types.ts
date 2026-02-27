/**
 * MetabolicGauge component type definitions
 */

import type { ViewStyle } from 'react-native'

/**
 * Type of metabolic marker to display
 */
export type MetabolicGaugeType = 'insulin' | 'ketone'

/**
 * Props for the MetabolicGauge component
 */
export interface MetabolicGaugeProps {
  /** Which metabolic marker to display */
  type: MetabolicGaugeType
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Gauge diameter in pixels (default: 120) */
  size?: number
  /** Additional className for container */
  className?: string
  /** Additional style for container */
  style?: ViewStyle
}
