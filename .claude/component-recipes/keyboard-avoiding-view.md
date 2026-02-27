# Keyboard Avoiding View

Smart keyboard handling that works consistently across iOS and Android.

## Basic Implementation

```tsx
// keyboard-avoiding-wrapper.tsx
import { ReactNode } from 'react'
import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native'

type KeyboardAvoidingWrapperProps = {
  children: ReactNode
  dismissOnTap?: boolean
  offset?: number
  className?: string
}

export function KeyboardAvoidingWrapper({
  children,
  dismissOnTap = true,
  offset = 0,
  className = '',
}: KeyboardAvoidingWrapperProps) {
  const content = (
    <KeyboardAvoidingView
      style={styles.container}
      className={`flex-1 ${className}`}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.select({
        ios: offset,
        android: offset + 20,
      })}
    >
      {children}
    </KeyboardAvoidingView>
  )

  if (dismissOnTap) {
    return (
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        {content}
      </TouchableWithoutFeedback>
    )
  }

  return content
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
```

## Advanced Hook

```tsx
// useKeyboard.ts
import { useEffect, useState } from 'react'
import { Keyboard, KeyboardEvent, Platform } from 'react-native'

export function useKeyboard() {
  const [keyboardHeight, setKeyboardHeight] = useState(0)
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false)

  useEffect(() => {
    const showEvent = Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow'
    const hideEvent = Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide'

    const handleShow = (event: KeyboardEvent) => {
      setKeyboardHeight(event.endCoordinates.height)
      setIsKeyboardVisible(true)
    }

    const handleHide = () => {
      setKeyboardHeight(0)
      setIsKeyboardVisible(false)
    }

    const showSubscription = Keyboard.addListener(showEvent, handleShow)
    const hideSubscription = Keyboard.addListener(hideEvent, handleHide)

    return () => {
      showSubscription.remove()
      hideSubscription.remove()
    }
  }, [])

  return { keyboardHeight, isKeyboardVisible, dismiss: Keyboard.dismiss }
}
```

## Usage

### Form with Keyboard Handling

```tsx
export default function LoginScreen() {
  return (
    <SafeAreaWrapper>
      <KeyboardAvoidingWrapper>
        <ScrollView
          contentContainerClassName="flex-grow justify-center p-4"
          keyboardShouldPersistTaps="handled"
        >
          <Text className="text-2xl font-bold mb-8">Log In</Text>
          <TextInput
            placeholder="Email"
            keyboardType="email-address"
            autoCapitalize="none"
            className="border p-4 rounded mb-4"
          />
          <TextInput
            placeholder="Password"
            secureTextEntry
            className="border p-4 rounded mb-6"
          />
          <Pressable className="bg-primary p-4 rounded">
            <Text className="text-white text-center">Log In</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingWrapper>
    </SafeAreaWrapper>
  )
}
```

### With Custom Offset (for headers)

```tsx
<KeyboardAvoidingWrapper offset={64}>
  {/* Form content */}
</KeyboardAvoidingWrapper>
```

### Using the Hook

```tsx
function ChatInput() {
  const { keyboardHeight, isKeyboardVisible, dismiss } = useKeyboard()

  return (
    <View
      style={{
        paddingBottom: isKeyboardVisible ? 0 : 16,
        marginBottom: keyboardHeight,
      }}
    >
      <TextInput
        placeholder="Type a message..."
        className="border p-4 rounded"
      />
      <Pressable onPress={() => dismiss()}>
        <Text>Send</Text>
      </Pressable>
    </View>
  )
}
```

## Platform-Specific Behavior

| Platform | Behavior | Notes |
|----------|----------|-------|
| iOS | `padding` | Smooth animation with keyboard |
| Android | `height` | Resize view, not pad |

## Common Issues

### Issue: Content Cut Off

```tsx
// ✅ Add flexGrow to ScrollView content
<ScrollView contentContainerStyle={{ flexGrow: 1 }}>
```

### Issue: Buttons Unreachable

```tsx
// ✅ Use keyboardShouldPersistTaps
<ScrollView keyboardShouldPersistTaps="handled">
```

### Issue: Wrong Offset with Header

```tsx
// ✅ Account for header height
const HEADER_HEIGHT = 64
<KeyboardAvoidingWrapper offset={HEADER_HEIGHT}>
```

## Accessibility

- Tap to dismiss is excluded from accessibility tree
- Form fields maintain focus order
- Keyboard navigation works correctly
