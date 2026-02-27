/**
 * Arc primitive type definitions
 * Skia-based circular progress visualization
 */

import type { ViewProps } from 'react-native'

/**
 * Represents a colored segment within the arc
 */
export interface ArcSegment {
  /** Start position (0-1) */
  start: number
  /** End position (0-1) */
  end: number
  /** Segment color */
  color: string
  /** Accessibility label for this segment */
  label?: string
}

/**
 * Arc component props
 */
export interface ArcProps extends Omit<ViewProps, 'children'> {
  /** Progress value (0-1) */
  progress: number
  /** Optional colored segments for stages */
  segments?: ArcSegment[]
  /** Stroke width in pixels */
  strokeWidth?: number
  /** Arc diameter in pixels */
  size?: number
  /** Show progress marker dot */
  showMarker?: boolean
  /** Enable neumorphic shadow effect */
  neumorphic?: boolean
  /** Content to render in center */
  children?: React.ReactNode
  /** Additional className for container */
  className?: string
  /** Required accessibility label */
  accessibilityLabel: string
  /** Optional accessibility hint */
  accessibilityHint?: string
}

/**
 * Arc segment configuration with computed angles
 */
export interface ComputedArcSegment extends ArcSegment {
  /** Start angle in radians */
  startAngle: number
  /** End angle in radians */
  endAngle: number
}

/**
 * Arc animation configuration
 */
export interface ArcAnimationConfig {
  /** Duration in milliseconds */
  duration?: number
  /** Use spring physics */
  useSpring?: boolean
}
