/**
 * CellularMap component styles
 * NativeWind classes for the cellular activity map and organ detail card
 */

import { Platform, StyleSheet } from 'react-native'

/**
 * CellularMap container styles
 */
export const CellularMapStyles = {
  /** Main container */
  container: 'items-center justify-center',

  /** Container with padding */
  containerPadded: 'items-center justify-center p-4',

  /** Body silhouette wrapper */
  silhouetteWrapper: 'relative',

  /** Overlay for detail card */
  detailOverlay: 'absolute bottom-0 left-0 right-0 px-4 pb-4',
} as const

/**
 * OrganDetailCard styles
 */
export const OrganDetailCardStyles = {
  /** Card container */
  container: 'bg-background rounded-theme-xl overflow-hidden',

  /** Card with shadow */
  containerShadow: 'bg-background rounded-theme-xl overflow-hidden shadow-lg',

  /** Card header */
  header: 'flex-row items-center justify-between p-4 pb-2',

  /** Organ name text */
  title: 'text-lg font-semibold text-foreground',

  /** Close button */
  closeButton: 'p-2 -mr-2 rounded-full active:bg-muted/20',

  /** Card content */
  content: 'px-4 pb-4',

  /** Description text */
  description: 'text-sm text-muted leading-relaxed',

  /** Activity level container */
  activityContainer: 'flex-row items-center mt-3 gap-3',

  /** Activity bar background */
  activityBarBg: 'flex-1 h-2 bg-muted/20 rounded-full overflow-hidden',

  /** Activity bar fill */
  activityBarFill: 'h-full rounded-full',

  /** Activity percentage text */
  activityText: 'text-sm font-medium text-foreground w-12 text-right',

  /** Activity label */
  activityLabel: 'text-xs text-muted mt-1',

  /** Category badge */
  categoryBadge: 'px-2 py-1 rounded-full mt-2 self-start',

  /** Category badge text */
  categoryBadgeText: 'text-xs font-medium',
} as const

/**
 * Activity level colors
 */
export const ActivityLevelColors = {
  low: '#6B7280',    // Gray
  medium: '#F59E0B', // Amber
  high: '#22C55E',   // Green
  peak: '#8B5CF6',   // Purple
} as const

/**
 * Activity category colors
 */
export const ActivityCategoryColors = {
  fed: {
    background: 'bg-blue-500/10',
    text: 'text-blue-600',
    fill: '#3B82F6',
  },
  ketosis: {
    background: 'bg-green-500/10',
    text: 'text-green-600',
    fill: '#22C55E',
  },
  autophagy: {
    background: 'bg-purple-500/10',
    text: 'text-purple-600',
    fill: '#8B5CF6',
  },
} as const

/**
 * Platform-specific shadows
 */
export const CellularMapShadowStyles = StyleSheet.create({
  card: Platform.select({
    ios: {
      shadowColor: '#000000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 12,
    },
    android: {
      elevation: 8,
    },
    default: {},
  }),
})

/**
 * Activity level thresholds for display
 */
export const ACTIVITY_THRESHOLDS = [
  { value: 0.0, labelKey: 'fasting.activity.dormant', color: ActivityLevelColors.low },
  { value: 0.3, labelKey: 'fasting.activity.low', color: ActivityLevelColors.low },
  { value: 0.5, labelKey: 'fasting.activity.moderate', color: ActivityLevelColors.medium },
  { value: 0.7, labelKey: 'fasting.activity.high', color: ActivityLevelColors.high },
  { value: 0.85, labelKey: 'fasting.activity.peak', color: ActivityLevelColors.peak },
] as const

/**
 * Get activity level info based on value
 */
export function getActivityLevelInfo(level: number): {
  labelKey: string
  color: string
} {
  for (let i = ACTIVITY_THRESHOLDS.length - 1; i >= 0; i--) {
    if (level >= ACTIVITY_THRESHOLDS[i].value) {
      return ACTIVITY_THRESHOLDS[i]
    }
  }
  return ACTIVITY_THRESHOLDS[0]
}
