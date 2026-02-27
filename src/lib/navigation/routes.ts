/**
 * Route constants
 * Centralized route definitions for type-safe navigation
 */

export const Routes = {
  // Tab routes
  tabs: {
    home: '/(tabs)',
    explore: '/(tabs)/explore',
    profile: '/(tabs)/profile',
  },

  // Auth routes
  auth: {
    login: '/(auth)/login',
    register: '/(auth)/register',
  },

  // Stack routes
  stack: {
    detail: (id: string) => `/(stack)/${id}` as const,
  },
} as const
