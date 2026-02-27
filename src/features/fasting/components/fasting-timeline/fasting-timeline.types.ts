/**
 * FastingTimeline component type definitions
 */

import type { ViewStyle } from 'react-native'

/**
 * Props for the FastingTimeline component
 */
export interface FastingTimelineProps {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Target fasting duration in hours (default: 96) */
  targetHours?: number
  /** Arc diameter in pixels (default: 280) */
  size?: number
  /** Additional className for container */
  className?: string
  /** Additional style for container */
  style?: ViewStyle
}
