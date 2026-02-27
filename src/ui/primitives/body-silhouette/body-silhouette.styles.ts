/**
 * BodySilhouette primitive styles
 * NativeWind classes for the 3D body visualization component
 */

import { Platform, StyleSheet } from 'react-native'

/**
 * NativeWind style classes
 */
export const BodySilhouetteStyles = {
  /** Container wrapper */
  container: 'items-center justify-center overflow-hidden',

  /** Container with rounded corners */
  containerRounded: 'items-center justify-center overflow-hidden rounded-theme-xl',

  /** Fallback container when WebGL is not available */
  fallback: 'items-center justify-center bg-muted/10',

  /** Loading state */
  loading: 'items-center justify-center',
} as const

/**
 * Platform-specific shadow styles for container
 */
export const BodySilhouetteShadowStyles = StyleSheet.create({
  raised: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 6,
    },
    default: {},
  }),
})

/**
 * 3D rendering configuration
 */
export const BodySilhouetteConfig = {
  /** Default canvas size */
  defaultSize: { width: 280, height: 400 },

  /** Camera settings */
  camera: {
    position: [0, 0, 3] as [number, number, number],
    fov: 50,
    near: 0.1,
    far: 100,
  },

  /** Body scale (normalized) */
  bodyScale: 1.0,

  /** Body capsule dimensions */
  bodyDimensions: {
    /** Radius of body capsule */
    radius: 0.35,
    /** Height of body capsule */
    height: 2.0,
  },

  /** Head dimensions */
  headDimensions: {
    /** Radius of head sphere */
    radius: 0.22,
    /** Y offset from body top */
    yOffset: 0.15,
  },

  /** Organ glow settings */
  glow: {
    /** Minimum emissive intensity */
    minIntensity: 0,
    /** Maximum emissive intensity */
    maxIntensity: 2.5,
    /** Animation speed (oscillation) */
    pulseSpeed: 0.5,
  },

  /** Base material settings */
  materials: {
    /** Body outline color */
    bodyColor: '#2A3544',
    /** Body opacity */
    bodyOpacity: 0.15,
    /** Organ base color (when not highlighted) */
    organBaseColor: '#4A5568',
    /** Organ roughness */
    organRoughness: 0.7,
    /** Organ metalness */
    organMetalness: 0.1,
  },

  /** Lighting setup */
  lighting: {
    ambient: {
      intensity: 0.6,
    },
    point: {
      position: [5, 5, 5] as [number, number, number],
      intensity: 1.0,
    },
    fill: {
      position: [-5, 3, -5] as [number, number, number],
      intensity: 0.3,
    },
  },
} as const
