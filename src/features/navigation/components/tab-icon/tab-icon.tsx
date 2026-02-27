/**
 * TabIcon component
 * Renders the appropriate Ionicon for each tab
 */

import { View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { TAB_ICONS, TAB_ICON_SIZE } from '../../constants/tabs.constants'
import { TabIconStyles as S } from './tab-icon.styles'
import type { TabIconProps } from './tab-icon.types'

/**
 * TabIcon component
 *
 * Renders the appropriate icon for a tab based on its focused state.
 * Uses Ionicons from @expo/vector-icons.
 *
 * @example
 * ```tsx
 * <TabIcon name="index" focused={true} color="#00af66" />
 * ```
 */
export function TabIcon({
  name,
  focused,
  color,
  size = TAB_ICON_SIZE,
}: TabIconProps) {
  const icons = TAB_ICONS[name]
  const iconName = focused ? icons.active : icons.inactive

  return (
    <View className={S.container}>
      <Ionicons name={iconName} size={size} color={color} />
    </View>
  )
}
