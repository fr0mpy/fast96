# Screen Wrapper

Combines SafeArea + KeyboardAvoiding + ScrollView for consistent screen layouts.

## Dependencies

```bash
npx expo install react-native-safe-area-context
```

## Implementation

```tsx
// screen-wrapper.tsx
import { ReactNode } from 'react'
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native'
import { SafeAreaView, type Edge } from 'react-native-safe-area-context'
import { ScreenWrapperStyles as S } from './screen-wrapper.styles'

type ScreenWrapperProps = {
  children: ReactNode
  scrollable?: boolean
  keyboardAvoiding?: boolean
  edges?: Edge[]
  contentContainerClassName?: string
  className?: string
}

export function ScreenWrapper({
  children,
  scrollable = true,
  keyboardAvoiding = true,
  edges = ['top'],
  contentContainerClassName = '',
  className = '',
}: ScreenWrapperProps) {
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      contentContainerClassName={`flex-grow ${contentContainerClassName}`}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View className={`flex-1 ${contentContainerClassName}`}>{children}</View>
  )

  const wrappedContent = keyboardAvoiding ? (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      {content}
    </KeyboardAvoidingView>
  ) : (
    content
  )

  return (
    <SafeAreaView edges={edges} className={`flex-1 bg-white ${className}`}>
      {wrappedContent}
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
})
```

## Styles

```tsx
// screen-wrapper.styles.ts
export const ScreenWrapperStyles = {
  container: 'flex-1 bg-background',
  content: 'flex-1 px-4',
  scrollContent: 'flex-grow',
} as const
```

## Usage Patterns

### Basic Screen

```tsx
export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <View className="p-4">
        <Text className="text-2xl font-bold">Home</Text>
        {/* Screen content */}
      </View>
    </ScreenWrapper>
  )
}
```

### Form Screen with Keyboard

```tsx
export default function LoginScreen() {
  return (
    <ScreenWrapper keyboardAvoiding>
      <View className="p-4 gap-4">
        <TextInput placeholder="Email" />
        <TextInput placeholder="Password" secureTextEntry />
        <Button onPress={handleLogin}>Log In</Button>
      </View>
    </ScreenWrapper>
  )
}
```

### Non-Scrollable Screen

```tsx
export default function DetailsScreen() {
  return (
    <ScreenWrapper scrollable={false}>
      <View className="flex-1 justify-center items-center">
        <Text>Fixed content</Text>
      </View>
    </ScreenWrapper>
  )
}
```

### Full-Bleed Screen (All Edges)

```tsx
export default function MediaScreen() {
  return (
    <ScreenWrapper edges={['top', 'bottom']} className="bg-black">
      <Image source={media} className="flex-1" />
    </ScreenWrapper>
  )
}
```

### List Screen (Bottom Edge for Tab Bar)

```tsx
export default function ListScreen() {
  return (
    <ScreenWrapper scrollable={false} edges={['top']}>
      <FlatList
        data={items}
        renderItem={({ item }) => <ListItem item={item} />}
        contentContainerClassName="pb-safe"
      />
    </ScreenWrapper>
  )
}
```

## With Custom Header

```tsx
export default function ProfileScreen() {
  return (
    <ScreenWrapper edges={[]} keyboardAvoiding={false}>
      <CustomHeader />
      <View className="flex-1 p-4">
        {/* Content */}
      </View>
    </ScreenWrapper>
  )
}
```

## Accessibility

- Scrollable content is keyboard accessible
- Focus management works correctly with keyboard avoiding
- Screen reader navigates content in correct order
