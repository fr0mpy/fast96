/**
 * Arc primitive styles
 * NativeWind classes for the circular progress component
 */

import { Platform, StyleSheet } from 'react-native'

export const ArcStyles = {
  /** Container wrapper */
  container: 'items-center justify-center',

  /** Neumorphic container variant */
  containerNeumorphic: 'items-center justify-center rounded-full',

  /** Center content wrapper */
  centerContent: 'absolute items-center justify-center',

  /** Marker dot */
  marker: 'absolute rounded-full',

  /** Marker sizes */
  markerSizes: {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  },
} as const

/**
 * Platform-specific shadow styles for neumorphic effect
 */
export const ArcNeuShadowStyles = StyleSheet.create({
  raised: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 6, height: 6 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    },
    android: {
      elevation: 12,
    },
    default: {},
  }),
  inner: Platform.select({
    ios: {
      shadowColor: '#FFFFFF',
      shadowOffset: { width: -4, height: -4 },
      shadowOpacity: 0.8,
      shadowRadius: 8,
    },
    android: {
      elevation: 0,
    },
    default: {},
  }),
})

/**
 * Arc drawing constants
 */
export const ArcDrawingConfig = {
  /** Default stroke width */
  defaultStrokeWidth: 12,

  /** Default arc size (diameter) */
  defaultSize: 200,

  /** Start angle offset (top of circle) */
  startAngleOffset: -Math.PI / 2,

  /** Full circle in radians */
  fullCircle: Math.PI * 2,

  /** Stroke cap style */
  strokeCap: 'round' as const,

  /** Background track opacity */
  trackOpacity: 0.15,

  /** Marker dot radius multiplier (relative to stroke width) */
  markerRadiusMultiplier: 0.6,
} as const
