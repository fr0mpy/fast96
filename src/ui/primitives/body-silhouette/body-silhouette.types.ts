/**
 * BodySilhouette primitive type definitions
 * 3D body visualization for organ activity mapping
 */

import type { ViewProps } from 'react-native'
import type { OrganId, OrganHighlight } from '@/features/fasting/types/fasting.types'

/**
 * 3D position for organ placement
 */
export interface OrganPosition {
  /** X position (normalized -1 to 1, where 0 is center) */
  x: number
  /** Y position (normalized 0 to 1, where 0 is bottom, 1 is top) */
  y: number
  /** Z position (normalized -1 to 1, depth) */
  z: number
}

/**
 * Organ 3D configuration
 */
export interface OrganConfig {
  /** Unique identifier */
  id: OrganId
  /** Position in body space */
  position: OrganPosition
  /** Scale factors for organ shape */
  scale: [number, number, number]
  /** Base color when not highlighted */
  baseColor: string
}

/**
 * BodySilhouette component props
 */
export interface BodySilhouetteProps extends Omit<ViewProps, 'children'> {
  /** Array of organ highlights with glow intensity */
  highlights: OrganHighlight[]
  /** Callback when an organ is pressed */
  onOrganPress?: (organ: OrganId) => void
  /** Size of the canvas container */
  size?: { width: number; height: number }
  /** Additional className for container */
  className?: string
  /** Required accessibility label */
  accessibilityLabel: string
}

/**
 * Props for individual organ mesh
 */
export interface OrganMeshProps {
  /** Organ identifier */
  organ: OrganId
  /** Glow intensity (0-1) */
  glow: number
  /** Highlight color */
  color: string
  /** Press handler */
  onPress?: () => void
}

/**
 * Body mesh props
 */
export interface BodyMeshProps {
  /** Opacity of the body outline */
  opacity?: number
}
