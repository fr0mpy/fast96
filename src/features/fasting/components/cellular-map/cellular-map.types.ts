/**
 * CellularMap component type definitions
 * Wrapper component for BodySilhouette with organ details
 */

import type { ViewProps } from 'react-native'
import type { OrganId } from '../../types/fasting.types'

/**
 * CellularMap component props
 */
export interface CellularMapProps extends Omit<ViewProps, 'children'> {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Additional className for container */
  className?: string
  /** Optional callback when organ is selected */
  onOrganSelect?: (organ: OrganId | null) => void
  /** Whether to show the organ detail card */
  showDetailCard?: boolean
  /** Size override for the body silhouette */
  size?: { width: number; height: number }
}

/**
 * OrganDetailCard component props
 */
export interface OrganDetailCardProps {
  /** The organ being displayed */
  organ: OrganId
  /** Activity level (0-1) */
  activityLevel: number
  /** Current activity category */
  activityCategory: 'fed' | 'ketosis' | 'autophagy'
  /** Close handler */
  onClose: () => void
  /** Additional className */
  className?: string
}

/**
 * Activity level display thresholds
 */
export interface ActivityThreshold {
  /** Threshold value (0-1) */
  value: number
  /** i18n key for the level label */
  labelKey: string
  /** Color for the indicator */
  color: string
}
