# Safe Area Wrapper

React Native wrapper for safe area handling on iOS notches and Android navigation.

## Dependencies

```bash
npx expo install react-native-safe-area-context
```

## Basic Implementation

```tsx
// safe-area-wrapper.tsx
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'
import { ViewStyle, StyleSheet } from 'react-native'

type SafeAreaWrapperProps = {
  children: React.ReactNode
  edges?: Edge[]
  style?: ViewStyle
  className?: string
}

export function SafeAreaWrapper({
  children,
  edges = ['top', 'bottom'],
  style,
  className,
}: SafeAreaWrapperProps) {
  return (
    <SafeAreaView
      edges={edges}
      style={[styles.container, style]}
      className={className}
    >
      {children}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
```

## With NativeWind

```tsx
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'

type SafeAreaWrapperProps = {
  children: React.ReactNode
  edges?: Edge[]
  className?: string
}

export function SafeAreaWrapper({
  children,
  edges = ['top', 'bottom'],
  className = '',
}: SafeAreaWrapperProps) {
  return (
    <SafeAreaView edges={edges} className={`flex-1 ${className}`}>
      {children}
    </SafeAreaView>
  )
}
```

## Edge Configurations

```tsx
// Full screen with all edges
<SafeAreaWrapper edges={['top', 'bottom', 'left', 'right']}>

// Only top (common for lists that extend to bottom)
<SafeAreaWrapper edges={['top']}>

// Only bottom (for modals with custom headers)
<SafeAreaWrapper edges={['bottom']}>

// No edges (when parent handles safe area)
<SafeAreaWrapper edges={[]}>
```

## Usage

```tsx
// Screen with safe area
export default function HomeScreen() {
  return (
    <SafeAreaWrapper>
      <View className="flex-1 p-4">
        <Text className="text-xl font-bold">Welcome</Text>
      </View>
    </SafeAreaWrapper>
  )
}

// Screen with custom edge handling
export default function ProfileScreen() {
  return (
    <SafeAreaWrapper edges={['top']} className="bg-white">
      <ScrollView className="flex-1">
        {/* Content */}
      </ScrollView>
      {/* Tab bar handles bottom safe area */}
    </SafeAreaWrapper>
  )
}
```

## Expo Router Setup

```tsx
// app/_layout.tsx
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <Stack />
    </SafeAreaProvider>
  )
}
```

## Getting Insets Hook

```tsx
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export function CustomHeader() {
  const insets = useSafeAreaInsets()

  return (
    <View style={{ paddingTop: insets.top }}>
      {/* Header content */}
    </View>
  )
}
```

## Accessibility

- No special accessibility requirements
- Content within is automatically accessible
- Safe area doesn't affect screen reader navigation
