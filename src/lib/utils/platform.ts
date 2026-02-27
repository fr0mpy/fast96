import { Platform } from 'react-native'

/**
 * Platform detection utilities
 */

export const isIOS = Platform.OS === 'ios'
export const isAndroid = Platform.OS === 'android'
export const isWeb = Platform.OS === 'web'

/**
 * Select value based on platform
 *
 * @example
 * ```ts
 * const padding = platformSelect({ ios: 20, android: 16, default: 16 })
 * ```
 */
export function platformSelect<T>(options: {
  ios?: T
  android?: T
  web?: T
  default: T
}): T {
  if (isIOS && options.ios !== undefined) return options.ios
  if (isAndroid && options.android !== undefined) return options.android
  if (isWeb && options.web !== undefined) return options.web
  return options.default
}

/**
 * Get platform-specific shadow style
 * iOS uses shadow properties, Android uses elevation
 */
export function platformShadow(
  level: 'sm' | 'md' | 'lg' | 'xl' = 'md'
): Record<string, unknown> {
  const shadows = {
    sm: { ios: { shadowOpacity: 0.1, shadowRadius: 2 }, android: 2 },
    md: { ios: { shadowOpacity: 0.15, shadowRadius: 4 }, android: 4 },
    lg: { ios: { shadowOpacity: 0.2, shadowRadius: 8 }, android: 8 },
    xl: { ios: { shadowOpacity: 0.25, shadowRadius: 16 }, android: 16 },
  }

  const config = shadows[level]

  if (isIOS) {
    return {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: config.ios.shadowOpacity,
      shadowRadius: config.ios.shadowRadius,
    }
  }

  return {
    elevation: config.android,
  }
}
