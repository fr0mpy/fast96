/**
 * Navigation types
 * Type definitions for Expo Router
 */

// Route params for dynamic routes
export interface RouteParams {
  '(stack)/[id]': { id: string }
}

// Typed route paths
export type RoutePath =
  | '/'
  | '/(tabs)'
  | '/(tabs)/explore'
  | '/(tabs)/profile'
  | '/(auth)/login'
  | '/(auth)/register'
  | `/(stack)/${string}`
