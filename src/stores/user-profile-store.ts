/**
 * User Profile Store
 * Manages user profile data and preferences
 */

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'

/**
 * User preferences
 */
export interface UserPreferences {
  /** Default fasting target in hours */
  defaultTargetHours: number
  /** Whether notifications are enabled */
  notificationsEnabled: boolean
  /** Unit system preference */
  units: 'metric' | 'imperial'
}

/**
 * User profile data
 */
export interface UserProfile {
  /** User ID */
  id: string
  /** Display name */
  displayName: string
  /** Avatar URL (optional) */
  avatarUrl?: string
  /** User preferences */
  preferences: UserPreferences
}

/**
 * Default preferences for new users
 */
const DEFAULT_PREFERENCES: UserPreferences = {
  defaultTargetHours: 16,
  notificationsEnabled: true,
  units: 'metric',
}

/**
 * Default guest profile
 */
const GUEST_PROFILE: UserProfile = {
  id: 'guest',
  displayName: 'Guest',
  preferences: DEFAULT_PREFERENCES,
}

interface UserProfileState {
  /** Current user profile */
  profile: UserProfile
  /** Whether user is authenticated (not guest) */
  isAuthenticated: boolean

  /** Set the full user profile */
  setProfile: (profile: UserProfile) => void
  /** Update display name */
  setDisplayName: (name: string) => void
  /** Update avatar URL */
  setAvatarUrl: (url: string | undefined) => void
  /** Update user preferences */
  updatePreferences: (prefs: Partial<UserPreferences>) => void
  /** Clear profile and reset to guest */
  signOut: () => void
}

/**
 * User profile store with persistence
 * Manages user data, authentication state, and preferences
 */
export const useUserProfileStore = create<UserProfileState>()(
  persist(
    (set, get) => ({
      profile: GUEST_PROFILE,
      isAuthenticated: false,

      setProfile: (profile) => {
        set({
          profile,
          isAuthenticated: profile.id !== 'guest',
        })
      },

      setDisplayName: (displayName) => {
        const { profile } = get()
        set({
          profile: { ...profile, displayName },
        })
      },

      setAvatarUrl: (avatarUrl) => {
        const { profile } = get()
        set({
          profile: { ...profile, avatarUrl },
        })
      },

      updatePreferences: (prefs) => {
        const { profile } = get()
        set({
          profile: {
            ...profile,
            preferences: { ...profile.preferences, ...prefs },
          },
        })
      },

      signOut: () => {
        set({
          profile: GUEST_PROFILE,
          isAuthenticated: false,
        })
      },
    }),
    {
      name: 'user-profile-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)
