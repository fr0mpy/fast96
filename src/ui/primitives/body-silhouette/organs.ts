/**
 * Organ 3D definitions
 * Position and scale configurations for body organs
 */

import type { OrganId } from '@/features/fasting/types/fasting.types'
import type { OrganConfig } from './body-silhouette.types'

/**
 * Organ position definitions
 * Positions are normalized to body height (0 = bottom, 1 = top)
 * X is lateral (-1 = left, 1 = right), Z is depth (-1 = back, 1 = front)
 */
export const ORGAN_CONFIGS: Record<OrganId, OrganConfig> = {
  liver: {
    id: 'liver',
    position: {
      x: 0.15,
      y: 0.55,
      z: 0.05,
    },
    scale: [0.18, 0.12, 0.1],
    baseColor: '#8B4513',
  },
  brain: {
    id: 'brain',
    position: {
      x: 0,
      y: 0.92,
      z: 0,
    },
    scale: [0.14, 0.12, 0.12],
    baseColor: '#FFB6C1',
  },
  adipose: {
    id: 'adipose',
    position: {
      x: 0,
      y: 0.4,
      z: 0.12,
    },
    scale: [0.25, 0.1, 0.08],
    baseColor: '#FFA500',
  },
  muscle: {
    id: 'muscle',
    position: {
      x: 0.18,
      y: 0.25,
      z: 0,
    },
    scale: [0.1, 0.2, 0.08],
    baseColor: '#CD5C5C',
  },
  gut: {
    id: 'gut',
    position: {
      x: 0,
      y: 0.45,
      z: 0,
    },
    scale: [0.12, 0.15, 0.1],
    baseColor: '#FFC0CB',
  },
  immune: {
    id: 'immune',
    position: {
      x: -0.08,
      y: 0.65,
      z: 0.02,
    },
    scale: [0.08, 0.1, 0.06],
    baseColor: '#98FB98',
  },
} as const

/**
 * All organ IDs for iteration
 */
export const ALL_ORGAN_IDS: OrganId[] = [
  'liver',
  'brain',
  'adipose',
  'muscle',
  'gut',
  'immune',
]

/**
 * Convert normalized organ position to 3D world position
 * Maps from body-normalized coordinates to Three.js world space
 *
 * @param position - Normalized organ position
 * @param bodyHeight - Total body height in world units
 * @returns 3D position array [x, y, z]
 */
export function organPositionToWorld(
  position: { x: number; y: number; z: number },
  bodyHeight: number = 2.0
): [number, number, number] {
  // Y: map 0-1 to -bodyHeight/2 to +bodyHeight/2
  const worldY = (position.y - 0.5) * bodyHeight

  // X: map -1 to 1 directly with body width scaling
  const bodyWidth = bodyHeight * 0.35 // Approximate body width ratio
  const worldX = position.x * bodyWidth

  // Z: map -1 to 1 to depth
  const worldZ = position.z * 0.5

  return [worldX, worldY, worldZ]
}

/**
 * Get organ scale in world units
 *
 * @param scale - Normalized scale factors
 * @param baseScale - Base scale multiplier
 * @returns 3D scale array [x, y, z]
 */
export function organScaleToWorld(
  scale: [number, number, number],
  baseScale: number = 1.0
): [number, number, number] {
  return [
    scale[0] * baseScale,
    scale[1] * baseScale,
    scale[2] * baseScale,
  ]
}
