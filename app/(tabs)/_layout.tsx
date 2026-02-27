/**
 * Tab navigator layout
 * Theme-aware tab bar with proper accessibility
 */

import { Tabs } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/ui/theming'
import {
  TabIcon,
  TAB_BAR_HEIGHT,
  TAB_BAR_PADDING_TOP,
  TAB_LABELS,
  TAB_ACCESSIBILITY_LABELS,
} from '@/features/navigation'

/**
 * Tab layout with theme-aware styling and i18n
 */
export default function TabLayout() {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.background,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingTop: TAB_BAR_PADDING_TOP,
          height: TAB_BAR_HEIGHT,
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: t(TAB_LABELS.index),
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name="index" focused={focused} color={color} />
          ),
          tabBarAccessibilityLabel: t(TAB_ACCESSIBILITY_LABELS.index),
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: t(TAB_LABELS.explore),
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name="explore" focused={focused} color={color} />
          ),
          tabBarAccessibilityLabel: t(TAB_ACCESSIBILITY_LABELS.explore),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: t(TAB_LABELS.profile),
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name="profile" focused={focused} color={color} />
          ),
          tabBarAccessibilityLabel: t(TAB_ACCESSIBILITY_LABELS.profile),
        }}
      />
    </Tabs>
  )
}
