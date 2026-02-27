/**
 * AutophagyAnimation component styles
 * NativeWind classes for particle-based cellular cleanup visualization
 */

import { Platform, StyleSheet } from 'react-native'

export const AutophagyAnimationStyles = {
  /** Container wrapper with rounded corners and overflow hidden */
  container: 'items-center justify-center rounded-2xl overflow-hidden',

  /** Label container at bottom of visualization */
  labelContainer: 'absolute bottom-3 items-center',

  /** Title text style */
  title: 'text-sm font-medium text-foreground',

  /** Intensity percentage text */
  intensity: 'text-xs text-muted mt-0.5',
} as const

/**
 * Particle colors by type
 * - debris: Gray - damaged organelles being cleaned up
 * - lysosome: Purple - cellular cleanup machinery
 * - recycled: Green - recycled material returning to cell
 */
export const ParticleColors = {
  debris: '#6B7280',
  lysosome: '#8B5CF6',
  recycled: '#22C55E',
} as const

/**
 * Background color for the canvas
 */
export const CanvasBackgroundColor = 'rgba(0, 0, 0, 0.02)'

/**
 * Platform-specific shadow styles for neumorphic effect
 */
export const AutophagyNeuShadowStyles = StyleSheet.create({
  raised: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 4, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
})

/**
 * StyleSheet for canvas and absolute positioning
 */
export const AutophagyLayoutStyles = StyleSheet.create({
  canvas: {
    flex: 1,
  },
  labelContainer: {
    position: 'absolute',
    bottom: 12,
    alignItems: 'center',
  },
})
