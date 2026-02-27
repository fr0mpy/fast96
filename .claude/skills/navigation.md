# Navigation Patterns (React Native)

## Expo Router Basics

Expo Router uses file-based routing similar to Next.js.

## File Structure

```
app/
├── _layout.tsx           # Root layout
├── index.tsx             # Home (/)
├── (tabs)/               # Tab group
│   ├── _layout.tsx       # Tab navigator config
│   ├── home.tsx          # /home
│   ├── logs.tsx          # /logs
│   └── settings.tsx      # /settings
├── logs/
│   ├── index.tsx         # /logs (alternative)
│   └── [id].tsx          # /logs/:id (dynamic)
├── modal.tsx             # Modal presentation
└── +not-found.tsx        # 404 screen
```

## Layout Files

```tsx
// app/_layout.tsx - Root layout
import { Stack } from 'expo-router'
import { ThemeProvider } from '@/providers/ThemeProvider'
import { QueryProvider } from '@/providers/QueryProvider'

export default function RootLayout() {
  return (
    <QueryProvider>
      <ThemeProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="modal"
            options={{ presentation: 'modal' }}
          />
        </Stack>
      </ThemeProvider>
    </QueryProvider>
  )
}
```

```tsx
// app/(tabs)/_layout.tsx - Tab navigator
import { Tabs } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { HomeIcon, LogsIcon, SettingsIcon } from '@/components/icons'

export default function TabLayout() {
  const { t } = useTranslation()

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#00af66',
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: t('tabs.home'),
          tabBarIcon: ({ color }) => <HomeIcon color={color} />,
          tabBarAccessibilityLabel: t('tabs.home'),
        }}
      />
      <Tabs.Screen
        name="logs"
        options={{
          title: t('tabs.logs'),
          tabBarIcon: ({ color }) => <LogsIcon color={color} />,
          tabBarAccessibilityLabel: t('tabs.logs'),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('tabs.settings'),
          tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
          tabBarAccessibilityLabel: t('tabs.settings'),
        }}
      />
    </Tabs>
  )
}
```

## Navigation Methods

### Declarative (Link)

```tsx
import { Link } from 'expo-router'

// Basic link
<Link href="/logs">
  <Text>View Logs</Text>
</Link>

// With params
<Link href={`/logs/${log.id}`}>
  <Text>View Detail</Text>
</Link>

// As child (wraps Pressable)
<Link href="/settings" asChild>
  <Pressable className="p-4">
    <Text>Settings</Text>
  </Pressable>
</Link>
```

### Imperative (router)

```tsx
import { router } from 'expo-router'

// Push (adds to stack)
router.push('/logs')
router.push(`/logs/${id}`)

// Replace (replaces current screen)
router.replace('/home')

// Back
router.back()

// With params
router.push({
  pathname: '/logs/[id]',
  params: { id: '123' }
})

// Navigate (smart - push or pop)
router.navigate('/logs')
```

## Dynamic Routes

```tsx
// app/logs/[id].tsx
import { useLocalSearchParams } from 'expo-router'

export default function LogDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()

  const { data: log } = useLog(id)

  return <LogDetail log={log} />
}
```

## Route Constants

```tsx
// src/constants/routes.ts
export const Routes = {
  home: '/',
  tabs: {
    home: '/(tabs)/home',
    logs: '/(tabs)/logs',
    settings: '/(tabs)/settings',
  },
  logs: {
    index: '/logs',
    detail: (id: string) => `/logs/${id}` as const,
  },
  modal: '/modal',
} as const

// Usage
import { Routes } from '@/constants/routes'
router.push(Routes.logs.detail('123'))
```

## Navigation Guards

```tsx
// Protected screen
import { Redirect, useRootNavigationState } from 'expo-router'
import { useAuth } from '@/hooks/useAuth'

export default function ProtectedScreen() {
  const { isAuthenticated, isLoading } = useAuth()
  const rootNavigationState = useRootNavigationState()

  // Wait for navigation to be ready
  if (!rootNavigationState?.key) return null

  if (isLoading) return <LoadingScreen />

  if (!isAuthenticated) {
    return <Redirect href="/login" />
  }

  return <ProtectedContent />
}
```

## Modal Presentation

```tsx
// app/_layout.tsx
<Stack.Screen
  name="modal"
  options={{
    presentation: 'modal',
    animation: 'slide_from_bottom',
  }}
/>

// Open modal
router.push('/modal')

// Close modal
router.back()
// or
router.dismiss()
```

## Header Configuration

```tsx
// Per-screen header
import { Stack } from 'expo-router'

export default function LogsScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          title: t('logs.title'),
          headerRight: () => <FilterButton />,
        }}
      />
      <LogsList />
    </>
  )
}
```

## Deep Linking

```json
// app.json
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
          "data": [
            { "scheme": "https", "host": "fast96.health" }
          ],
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

## Common Patterns

### Tab with Stack

```
(tabs)/
├── _layout.tsx           # TabNavigator
└── logs/
    ├── _layout.tsx       # StackNavigator
    ├── index.tsx         # List
    └── [id].tsx          # Detail
```

### Nested Navigation

```tsx
// app/(tabs)/logs/_layout.tsx
import { Stack } from 'expo-router'

export default function LogsLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Logs' }} />
      <Stack.Screen name="[id]" options={{ title: 'Log Detail' }} />
    </Stack>
  )
}
```
