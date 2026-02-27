# Bottom Tab Bar

Custom tab bar for bottom navigation.

## With Expo Router

```tsx
// app/(tabs)/_layout.tsx
import { Tabs } from 'expo-router'
import { View, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { HomeIcon, SearchIcon, ProfileIcon } from '@/components/icons'
import { Text } from '@/components/text'

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' }, // Hide default, use custom
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <HomeIcon className={focused ? 'text-primary' : 'text-gray-400'} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Search',
          tabBarIcon: ({ focused }) => (
            <SearchIcon className={focused ? 'text-primary' : 'text-gray-400'} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <ProfileIcon className={focused ? 'text-primary' : 'text-gray-400'} />
          ),
        }}
      />
    </Tabs>
  )
}
```

## Custom Tab Bar Implementation

```tsx
// components/bottom-tab-bar.tsx
import { View, Pressable, StyleSheet } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { Text } from '@/components/text'
import { Badge } from '@/components/badge'
import { TabBarStyles as S } from './bottom-tab-bar.styles'

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets()

  return (
    <View
      className={S.container}
      style={{ paddingBottom: insets.bottom }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key]
        const isFocused = state.index === index

        const label =
          options.tabBarLabel ?? options.title ?? route.name

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          })

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name)
          }
        }

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: route.key,
          })
        }

        return (
          <TabItem
            key={route.key}
            label={label as string}
            icon={options.tabBarIcon?.({ focused: isFocused, color: '', size: 24 })}
            isFocused={isFocused}
            onPress={onPress}
            onLongPress={onLongPress}
            badge={options.tabBarBadge as number | undefined}
          />
        )
      })}
    </View>
  )
}

function TabItem({
  label,
  icon,
  isFocused,
  onPress,
  onLongPress,
  badge,
}: {
  label: string
  icon: React.ReactNode
  isFocused: boolean
  onPress: () => void
  onLongPress: () => void
  badge?: number
}) {
  const scale = useSharedValue(1)

  const handlePressIn = () => {
    scale.value = withSpring(0.9, { damping: 15 })
  }

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 })
  }

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={S.tabItem}
      accessibilityRole="tab"
      accessibilityState={{ selected: isFocused }}
      accessibilityLabel={label}
    >
      <Animated.View style={animatedStyle} className={S.iconContainer}>
        <View className="relative">
          {icon}
          {badge !== undefined && badge > 0 && (
            <View className={S.badge}>
              <Badge count={badge} variant="error" size="sm" />
            </View>
          )}
        </View>
        <Text className={S.label({ focused: isFocused })}>{label}</Text>
      </Animated.View>
    </Pressable>
  )
}
```

## Styles

```tsx
// bottom-tab-bar.styles.ts
import { cva } from 'class-variance-authority'

export const TabBarStyles = {
  container: 'flex-row bg-white border-t border-gray-100 pt-2',

  tabItem: 'flex-1 items-center justify-center py-1',

  iconContainer: 'items-center',

  badge: 'absolute -top-1 -right-2',

  label: cva('text-xs mt-1', {
    variants: {
      focused: {
        true: 'text-primary font-medium',
        false: 'text-gray-500',
      },
    },
  }),
} as const
```

## Usage

```tsx
// In app/(tabs)/_layout.tsx
import { CustomTabBar } from '@/components/bottom-tab-bar'

export default function TabLayout() {
  return (
    <Tabs tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <HomeIcon className={`w-6 h-6 ${focused ? 'text-primary' : 'text-gray-400'}`} />
          ),
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          title: 'Notifications',
          tabBarBadge: 5, // Shows badge
          tabBarIcon: ({ focused }) => (
            <BellIcon className={`w-6 h-6 ${focused ? 'text-primary' : 'text-gray-400'}`} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <UserIcon className={`w-6 h-6 ${focused ? 'text-primary' : 'text-gray-400'}`} />
          ),
        }}
      />
    </Tabs>
  )
}
```

## With React Navigation (Non-Expo)

```tsx
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

const Tab = createBottomTabNavigator()

function App() {
  return (
    <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  )
}
```

## Accessibility

- `accessibilityRole="tab"` on each item
- `accessibilityState.selected` indicates active tab
- Labels are accessible
- Touch targets are 44px minimum
