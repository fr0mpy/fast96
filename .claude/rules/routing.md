# Navigation & Routing Rules (React Native)

## Navigation Stack

This project uses **Expo Router** for file-based navigation.

## Route Configuration

**Routes MUST come from centralized config - never hardcode route strings.**

```tsx
// src/constants/routes.ts
export const Routes = {
  home: '/',
  profile: '/profile',
  settings: '/settings',
  logs: {
    index: '/logs',
    detail: (id: string) => `/logs/${id}` as const,
  },
} as const

// Usage
import { Routes } from '@/constants/routes'
import { router } from 'expo-router'

// NEVER - hardcoded paths
router.push('/logs/123')

// ALWAYS - from routes config
router.push(Routes.logs.detail('123'))
```

## File-Based Routing Structure

```
app/
├── _layout.tsx           # Root layout (providers, fonts)
├── index.tsx             # Home screen (/)
├── (tabs)/               # Tab navigator group
│   ├── _layout.tsx       # Tab bar configuration
│   ├── home.tsx          # /home tab
│   ├── profile.tsx       # /profile tab
│   └── settings.tsx      # /settings tab
├── (stack)/              # Stack navigator group
│   ├── _layout.tsx       # Stack configuration
│   └── [id].tsx          # Dynamic route
├── modal.tsx             # Modal screen
└── +not-found.tsx        # 404 screen
```

## Layout Files

```tsx
// app/_layout.tsx - Root layout
import { Stack } from 'expo-router'
import { ThemeProvider } from '@/providers/ThemeProvider'

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
      </Stack>
    </ThemeProvider>
  )
}

// app/(tabs)/_layout.tsx - Tab navigator
import { Tabs } from 'expo-router'
import { useTranslation } from 'react-i18next'

export default function TabLayout() {
  const { t } = useTranslation()

  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#00af66' }}>
      <Tabs.Screen
        name="home"
        options={{
          title: t('navigation.home'),
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
          tabBarAccessibilityLabel: t('navigation.homeTab'),
        }}
      />
    </Tabs>
  )
}
```

## Navigation Methods

```tsx
import { router, useRouter, Link } from 'expo-router'

// Declarative navigation (preferred)
<Link href={Routes.profile}>
  <Text>Go to Profile</Text>
</Link>

// Imperative navigation
const router = useRouter()
router.push(Routes.logs.detail(id))
router.replace(Routes.home)
router.back()

// With params
router.push({
  pathname: Routes.logs.detail('[id]'),
  params: { id: '123' }
})
```

## Dynamic Routes

```tsx
// app/logs/[id].tsx
import { useLocalSearchParams } from 'expo-router'

export default function LogDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  return <LogDetail logId={id} />
}
```

## Deep Linking

Configure in `app.json`:

```json
{
  "expo": {
    "scheme": "fast96health",
    "ios": {
      "associatedDomains": ["applinks:fast96.health"]
    },
    "android": {
      "intentFilters": [
        {
          "action": "VIEW",
          "autoVerify": true,
          "data": [{ "scheme": "https", "host": "fast96.health" }],
          "category": ["BROWSABLE", "DEFAULT"]
        }
      ]
    }
  }
}
```

## Type-Safe Navigation

```tsx
// src/types/navigation.ts
import { Routes } from '@/constants/routes'

declare global {
  namespace ReactNavigation {
    interface RootParamList {
      '(tabs)': undefined
      'logs/[id]': { id: string }
      modal: { title?: string }
    }
  }
}
```

## Screen Options

```tsx
// ALWAYS - set accessibility labels for tab items
<Tabs.Screen
  options={{
    tabBarAccessibilityLabel: t('tabs.home'),
    headerTitle: t('screens.home.title'),
  }}
/>

// NEVER - missing accessibility on navigation elements
<Tabs.Screen options={{ title: 'Home' }} />
```

## Navigation Guards

```tsx
// Protect screens with authentication
import { Redirect, useRootNavigationState } from 'expo-router'
import { useAuth } from '@/hooks/useAuth'

export default function ProtectedScreen() {
  const { isAuthenticated, isLoading } = useAuth()
  const rootNavigationState = useRootNavigationState()

  if (!rootNavigationState?.key) return null // Navigation not ready
  if (isLoading) return <LoadingScreen />
  if (!isAuthenticated) return <Redirect href="/login" />

  return <ProtectedContent />
}
```
