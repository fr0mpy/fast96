# Drawer

Slide-out navigation panel from edge of screen.

## Dependencies

```bash
npx expo install react-native-reanimated react-native-gesture-handler
```

## Implementation

```tsx
// drawer.tsx
import { forwardRef, useImperativeHandle, useCallback, ReactNode } from 'react'
import { View, Pressable, Dimensions, StyleSheet } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated'
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from 'react-native-gesture-handler'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { DrawerStyles as S } from './drawer.styles'

const { width: SCREEN_WIDTH } = Dimensions.get('window')
const DRAWER_WIDTH = SCREEN_WIDTH * 0.8

type DrawerPosition = 'left' | 'right'

type DrawerProps = {
  children: ReactNode
  position?: DrawerPosition
  width?: number
  onClose?: () => void
}

export type DrawerRef = {
  open: () => void
  close: () => void
}

export const Drawer = forwardRef<DrawerRef, DrawerProps>(function Drawer(
  { children, position = 'left', width = DRAWER_WIDTH, onClose },
  ref
) {
  const insets = useSafeAreaInsets()
  const translateX = useSharedValue(position === 'left' ? -width : width)
  const backdropOpacity = useSharedValue(0)

  const open = useCallback(() => {
    translateX.value = withSpring(0, { damping: 20, stiffness: 200 })
    backdropOpacity.value = withTiming(0.5, { duration: 200 })
  }, [translateX, backdropOpacity])

  const close = useCallback(() => {
    translateX.value = withSpring(position === 'left' ? -width : width, {
      damping: 20,
      stiffness: 200,
    })
    backdropOpacity.value = withTiming(0, { duration: 200 })
    if (onClose) runOnJS(onClose)()
  }, [translateX, backdropOpacity, position, width, onClose])

  useImperativeHandle(ref, () => ({ open, close }), [open, close])

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      if (position === 'left') {
        translateX.value = Math.max(-width, Math.min(0, event.translationX))
      } else {
        translateX.value = Math.max(0, Math.min(width, event.translationX))
      }
      backdropOpacity.value =
        0.5 * (1 - Math.abs(translateX.value) / width)
    })
    .onEnd((event) => {
      const shouldClose =
        Math.abs(event.translationX) > width / 3 ||
        Math.abs(event.velocityX) > 500

      if (shouldClose) {
        runOnJS(close)()
      } else {
        translateX.value = withSpring(0)
        backdropOpacity.value = withTiming(0.5)
      }
    })

  const drawerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
    pointerEvents: backdropOpacity.value > 0 ? 'auto' : 'none',
  }))

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="box-none">
      {/* Backdrop */}
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={close}
          accessibilityLabel="Close drawer"
        />
      </Animated.View>

      {/* Drawer */}
      <GestureDetector gesture={gesture}>
        <Animated.View
          style={[
            styles.drawer,
            { width, [position]: 0 },
            drawerStyle,
          ]}
          accessibilityRole="menu"
          accessibilityViewIsModal
        >
          <View
            className={S.content}
            style={{
              paddingTop: insets.top,
              paddingBottom: insets.bottom,
            }}
          >
            {children}
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  )
})

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  drawer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 16,
  },
})
```

## Styles

```tsx
// drawer.styles.ts
export const DrawerStyles = {
  content: 'flex-1',

  header: 'px-4 py-6 border-b border-gray-100',

  menu: 'py-2',

  menuItem: 'flex-row items-center px-4 py-3 active:bg-gray-100',

  menuIcon: 'w-6 h-6 mr-4 text-gray-500',

  menuLabel: 'text-base font-medium text-foreground',

  footer: 'mt-auto p-4 border-t border-gray-100',
} as const
```

## Usage

```tsx
// With ref
function App() {
  const drawerRef = useRef<DrawerRef>(null)

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <View className="flex-1">
        <Header
          leftContent={
            <Pressable onPress={() => drawerRef.current?.open()}>
              <MenuIcon />
            </Pressable>
          }
        />
        <Content />
      </View>

      <Drawer ref={drawerRef} onClose={() => console.log('Drawer closed')}>
        <View className="p-4">
          <Avatar name="John Doe" size="lg" />
          <Text className="text-lg font-semibold mt-2">John Doe</Text>
          <Text className="text-sm text-gray-500">john@example.com</Text>
        </View>

        <View className="mt-4">
          <DrawerItem icon={<HomeIcon />} label="Home" onPress={goHome} />
          <DrawerItem icon={<UserIcon />} label="Profile" onPress={goProfile} />
          <DrawerItem icon={<SettingsIcon />} label="Settings" onPress={goSettings} />
          <Separator className="my-2" />
          <DrawerItem icon={<LogoutIcon />} label="Log Out" onPress={logout} />
        </View>
      </Drawer>
    </GestureHandlerRootView>
  )
}

// Drawer item component
function DrawerItem({
  icon,
  label,
  onPress,
}: {
  icon: ReactNode
  label: string
  onPress: () => void
}) {
  return (
    <Pressable onPress={onPress} className={S.menuItem}>
      <View className={S.menuIcon}>{icon}</View>
      <Text className={S.menuLabel}>{label}</Text>
    </Pressable>
  )
}

// Right-side drawer
<Drawer ref={drawerRef} position="right" width={300}>
  <FilterPanel />
</Drawer>
```

## With Expo Router

```tsx
// app/_layout.tsx
import { Drawer } from 'expo-router/drawer'

export default function Layout() {
  return (
    <Drawer>
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Home',
          title: 'Home',
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          drawerLabel: 'Settings',
          title: 'Settings',
        }}
      />
    </Drawer>
  )
}
```

## Accessibility

- `accessibilityRole="menu"` on drawer
- `accessibilityViewIsModal` traps focus
- Backdrop has close label
- Swipe gesture for natural dismissal
