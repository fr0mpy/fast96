# Platform-Specific Rules (React Native)

## Platform Detection

```tsx
import { Platform } from 'react-native'

// Check current platform
if (Platform.OS === 'ios') { /* iOS specific */ }
if (Platform.OS === 'android') { /* Android specific */ }

// Version check
if (Platform.Version >= 33) { /* Android 13+ */ }
if (parseInt(Platform.Version, 10) >= 16) { /* iOS 16+ */ }
```

## Platform.select Pattern

```tsx
// ALWAYS - use Platform.select for platform differences
const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
})

// In NativeWind - use Platform.select in styles.ts
export const CardStyles = {
  shadow: Platform.select({
    ios: 'shadow-md',
    android: 'elevation-4',
  }),
} as const
```

## Safe Area Handling

```tsx
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

// Full screen with safe areas
function Screen({ children }) {
  return (
    <SafeAreaView className="flex-1 bg-background">
      {children}
    </SafeAreaView>
  )
}

// Custom safe area usage
function CustomHeader() {
  const insets = useSafeAreaInsets()

  return (
    <View style={{ paddingTop: insets.top }}>
      <HeaderContent />
    </View>
  )
}

// Specify which edges to protect
<SafeAreaView edges={['top', 'left', 'right']}>
```

## Keyboard Handling

```tsx
import { KeyboardAvoidingView, Platform } from 'react-native'

// ALWAYS - wrap forms in KeyboardAvoidingView
function FormScreen() {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1"
    >
      <ScrollView>
        <FormContent />
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

// Keyboard dismiss
import { Keyboard, TouchableWithoutFeedback } from 'react-native'

<TouchableWithoutFeedback onPress={Keyboard.dismiss}>
  <View className="flex-1">
    <FormContent />
  </View>
</TouchableWithoutFeedback>
```

## Status Bar

```tsx
import { StatusBar } from 'expo-status-bar'

// Per-screen status bar
function LightScreen() {
  return (
    <>
      <StatusBar style="dark" />
      <ScreenContent />
    </>
  )
}

function DarkScreen() {
  return (
    <>
      <StatusBar style="light" />
      <ScreenContent />
    </>
  )
}
```

## Haptic Feedback

```tsx
import * as Haptics from 'expo-haptics'

// Light feedback for selections
const handlePress = () => {
  Haptics.selectionAsync()
  // ... action
}

// Impact for button presses
const handleSubmit = () => {
  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)
  // ... action
}

// Notification feedback
const handleError = () => {
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error)
}
```

## Platform-Specific Components

```tsx
// File naming convention for platform-specific code
components/
├── button.tsx          # Shared code
├── button.ios.tsx      # iOS-specific (auto-selected)
├── button.android.tsx  # Android-specific (auto-selected)

// Or conditional rendering
function PlatformButton(props) {
  if (Platform.OS === 'ios') {
    return <IOSButton {...props} />
  }
  return <AndroidButton {...props} />
}
```

## Styling Differences

| Aspect | iOS | Android |
|--------|-----|---------|
| Shadows | `shadowColor/Offset/Opacity/Radius` | `elevation` |
| Font weight | Numeric (400, 700) | May need font family |
| Border radius | Clip works | May need `overflow: 'hidden'` |
| Text rendering | San Francisco | Roboto |
| Touch feedback | None by default | Ripple effect |

```tsx
// Shadow pattern
const shadowStyle = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  android: {
    elevation: 4,
  },
})

// Ripple effect (Android only)
<Pressable
  android_ripple={{ color: 'rgba(0, 0, 0, 0.1)' }}
>
```

## Font Loading

```tsx
import { useFonts } from 'expo-font'

function App() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('./assets/fonts/Inter-Medium.ttf'),
    'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
  })

  if (!fontsLoaded) return <SplashScreen />

  return <AppContent />
}
```

## Permissions

```tsx
import * as ImagePicker from 'expo-image-picker'

async function pickImage() {
  // Request permission
  const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()

  if (status !== 'granted') {
    Alert.alert(
      t('permissions.photoLibrary'),
      t('permissions.photoLibraryDescription'),
      [{ text: t('common.ok') }]
    )
    return
  }

  // Proceed with action
  const result = await ImagePicker.launchImageLibraryAsync()
}
```

## App Links / Deep Links

```json
// app.json
{
  "expo": {
    "scheme": "fast96health",
    "ios": {
      "associatedDomains": ["applinks:fast96.health"],
      "bundleIdentifier": "health.fast96.app"
    },
    "android": {
      "package": "health.fast96.app",
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [
            { "scheme": "https", "host": "fast96.health", "pathPrefix": "/" }
          ],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

## Device Info

```tsx
import { Dimensions, useWindowDimensions } from 'react-native'
import Constants from 'expo-constants'

// Screen dimensions (responsive)
function ResponsiveComponent() {
  const { width, height } = useWindowDimensions()

  const isTablet = width >= 768

  return isTablet ? <TabletLayout /> : <PhoneLayout />
}

// Device constants
const appVersion = Constants.expoConfig?.version
const buildNumber = Constants.expoConfig?.ios?.buildNumber
```
