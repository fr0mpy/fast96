# Tabs

Horizontal tab navigation with animated indicator.

## Implementation

```tsx
// tabs.tsx
import { useState, useRef, useCallback } from 'react'
import { View, Pressable, ScrollView, LayoutChangeEvent } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated'
import { Text } from '@/components/text'
import { TabsStyles as S } from './tabs.styles'

type Tab = {
  key: string
  label: string
  icon?: React.ReactNode
  badge?: number
}

type TabsProps = {
  tabs: Tab[]
  activeTab: string
  onTabChange: (key: string) => void
  scrollable?: boolean
}

const SPRING_CONFIG = { damping: 20, stiffness: 300 }

export function Tabs({
  tabs,
  activeTab,
  onTabChange,
  scrollable = false,
}: TabsProps) {
  const [tabLayouts, setTabLayouts] = useState<Record<string, { x: number; width: number }>>({})
  const indicatorX = useSharedValue(0)
  const indicatorWidth = useSharedValue(0)

  const handleTabLayout = useCallback(
    (key: string) => (event: LayoutChangeEvent) => {
      const { x, width } = event.nativeEvent.layout
      setTabLayouts((prev) => ({ ...prev, [key]: { x, width } }))

      // Update indicator if this is the active tab
      if (key === activeTab) {
        indicatorX.value = withSpring(x, SPRING_CONFIG)
        indicatorWidth.value = withSpring(width, SPRING_CONFIG)
      }
    },
    [activeTab, indicatorX, indicatorWidth]
  )

  const handleTabPress = useCallback(
    (key: string) => {
      onTabChange(key)
      const layout = tabLayouts[key]
      if (layout) {
        indicatorX.value = withSpring(layout.x, SPRING_CONFIG)
        indicatorWidth.value = withSpring(layout.width, SPRING_CONFIG)
      }
    },
    [tabLayouts, onTabChange, indicatorX, indicatorWidth]
  )

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: indicatorX.value }],
    width: indicatorWidth.value,
  }))

  const Container = scrollable ? ScrollView : View
  const containerProps = scrollable
    ? { horizontal: true, showsHorizontalScrollIndicator: false }
    : {}

  return (
    <View className={S.container}>
      <Container
        {...containerProps}
        className={scrollable ? '' : S.tabList}
      >
        <View className={S.tabList}>
          {tabs.map((tab) => (
            <Pressable
              key={tab.key}
              onPress={() => handleTabPress(tab.key)}
              onLayout={handleTabLayout(tab.key)}
              className={S.tab({ active: activeTab === tab.key })}
              accessibilityRole="tab"
              accessibilityState={{ selected: activeTab === tab.key }}
              accessibilityLabel={tab.label}
            >
              {tab.icon}
              <Text className={S.tabLabel({ active: activeTab === tab.key })}>
                {tab.label}
              </Text>
              {tab.badge !== undefined && tab.badge > 0 && (
                <View className={S.badge}>
                  <Text className={S.badgeText}>{tab.badge}</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </Container>

      {/* Animated indicator */}
      <Animated.View className={S.indicator} style={indicatorStyle} />
    </View>
  )
}

// Tab content wrapper
export function TabContent({
  children,
  activeTab,
  tabKey,
}: {
  children: React.ReactNode
  activeTab: string
  tabKey: string
}) {
  if (activeTab !== tabKey) return null
  return <View className="flex-1">{children}</View>
}
```

## Styles

```tsx
// tabs.styles.ts
import { cva } from 'class-variance-authority'

export const TabsStyles = {
  container: 'border-b border-gray-200 relative',

  tabList: 'flex-row',

  tab: cva('flex-row items-center justify-center px-4 py-3 gap-2', {
    variants: {
      active: {
        true: '',
        false: '',
      },
    },
  }),

  tabLabel: cva('text-sm font-medium', {
    variants: {
      active: {
        true: 'text-primary',
        false: 'text-gray-500',
      },
    },
  }),

  indicator: 'absolute bottom-0 h-0.5 bg-primary',

  badge: 'bg-red-500 rounded-full min-w-[18px] h-[18px] items-center justify-center px-1',

  badgeText: 'text-[10px] font-bold text-white',
} as const
```

## Usage

```tsx
// Basic tabs
const [activeTab, setActiveTab] = useState('all')

const tabs = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

<Tabs
  tabs={tabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
/>

// With icons
const tabs = [
  { key: 'home', label: 'Home', icon: <HomeIcon className="w-5 h-5" /> },
  { key: 'search', label: 'Search', icon: <SearchIcon className="w-5 h-5" /> },
  { key: 'profile', label: 'Profile', icon: <UserIcon className="w-5 h-5" /> },
]

// With badges
const tabs = [
  { key: 'inbox', label: 'Inbox', badge: 5 },
  { key: 'sent', label: 'Sent', badge: 0 },
  { key: 'drafts', label: 'Drafts', badge: 2 },
]

// Scrollable (many tabs)
<Tabs
  tabs={manyTabs}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  scrollable
/>

// Full example with content
function TabbedScreen() {
  const [activeTab, setActiveTab] = useState('all')

  return (
    <View className="flex-1">
      <Tabs
        tabs={[
          { key: 'all', label: 'All' },
          { key: 'active', label: 'Active' },
          { key: 'completed', label: 'Completed' },
        ]}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <TabContent activeTab={activeTab} tabKey="all">
        <AllItemsList />
      </TabContent>

      <TabContent activeTab={activeTab} tabKey="active">
        <ActiveItemsList />
      </TabContent>

      <TabContent activeTab={activeTab} tabKey="completed">
        <CompletedItemsList />
      </TabContent>
    </View>
  )
}
```

## Accessibility

- `accessibilityRole="tab"` on each tab
- `accessibilityState.selected` indicates active tab
- Tab content is hidden when not active
- Focus management works with tab navigation
