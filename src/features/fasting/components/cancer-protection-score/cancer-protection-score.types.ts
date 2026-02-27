/**
 * CancerProtectionScore component type definitions
 */

import type { ViewStyle } from 'react-native'

/**
 * Individual protection factor with calculated value
 */
export interface ProtectionFactor {
  /** Unique identifier for the factor */
  id: string
  /** i18n translation key for the factor label */
  labelKey: string
  /** Calculated value (0-1) based on fasting duration */
  value: number
  /** Weight contribution to overall score (0-1, all weights sum to 1) */
  weight: number
  /** Display color for the factor indicator */
  color: string
}

/**
 * Props for the CancerProtectionScore component
 */
export interface CancerProtectionScoreProps {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Score visualization diameter in pixels (default: 160) */
  size?: number
  /** Whether to show the factor breakdown below the arc (default: true) */
  showFactors?: boolean
  /** Additional className for container */
  className?: string
  /** Additional style for container */
  style?: ViewStyle
}
