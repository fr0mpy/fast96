/**
 * Tab navigation constants
 */

/** Height of the tab bar in pixels */
export const TAB_BAR_HEIGHT = 83

/** Padding above the tab bar content */
export const TAB_BAR_PADDING_TOP = 8

/** Tab icon size in pixels */
export const TAB_ICON_SIZE = 24

/** Tab names mapped to their icon names (Ionicons) */
export const TAB_ICONS = {
  index: { active: 'home', inactive: 'home-outline' },
  explore: { active: 'compass', inactive: 'compass-outline' },
  profile: { active: 'person', inactive: 'person-outline' },
} as const

/** Tab names mapped to their i18n keys */
export const TAB_LABELS = {
  index: 'navigation.home',
  explore: 'navigation.explore',
  profile: 'navigation.profile',
} as const

/** Tab names mapped to their accessibility label i18n keys */
export const TAB_ACCESSIBILITY_LABELS = {
  index: 'navigation.homeTab',
  explore: 'navigation.exploreTab',
  profile: 'navigation.profileTab',
} as const

export type TabName = keyof typeof TAB_ICONS
