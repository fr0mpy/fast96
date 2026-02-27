# Theme Architecture (React Native)

## Overview

React Native doesn't have CSS variables. Use **NativeWind** (Tailwind for RN) with theme configuration, plus **Theme Context** for dynamic theme switching.

## NativeWind Configuration

```js
// tailwind.config.js
const { platformSelect } = require('nativewind/theme')

module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './app/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#00af66',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#6366f1',
          foreground: '#FFFFFF',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#6b7280',
          foreground: '#f9fafb',
        },
        background: 'var(--color-background)',
        foreground: 'var(--color-foreground)',
        border: 'var(--color-border)',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
        xl: '24px',
      },
      fontFamily: {
        sans: platformSelect({
          ios: 'System',
          android: 'Roboto',
          default: 'System',
        }),
      },
    },
  },
  plugins: [],
}
```

## Theme Provider

```tsx
// src/providers/ThemeProvider.tsx
import { createContext, useContext, useState, useEffect } from 'react'
import { useColorScheme as useSystemColorScheme } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { vars } from 'nativewind'

type ThemeMode = 'light' | 'dark' | 'system'

interface ThemeContextValue {
  mode: ThemeMode
  isDark: boolean
  setMode: (mode: ThemeMode) => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

const lightTheme = vars({
  '--color-background': '#FFFFFF',
  '--color-foreground': '#1a1a1a',
  '--color-border': '#e5e7eb',
})

const darkTheme = vars({
  '--color-background': '#0a0a0a',
  '--color-foreground': '#fafafa',
  '--color-border': '#27272a',
})

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useSystemColorScheme()
  const [mode, setModeState] = useState<ThemeMode>('system')

  // Load saved preference
  useEffect(() => {
    AsyncStorage.getItem('theme').then((saved) => {
      if (saved === 'light' || saved === 'dark' || saved === 'system') {
        setModeState(saved)
      }
    })
  }, [])

  const setMode = async (newMode: ThemeMode) => {
    setModeState(newMode)
    await AsyncStorage.setItem('theme', newMode)
  }

  const isDark =
    mode === 'dark' || (mode === 'system' && systemColorScheme === 'dark')

  const themeVars = isDark ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider value={{ mode, isDark, setMode }}>
      <View style={themeVars} className="flex-1">
        {children}
      </View>
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
```

## Using Theme in Components

```tsx
// With NativeWind classes
function Card({ children }) {
  return (
    <View className="bg-background border border-border rounded-lg p-4">
      <Text className="text-foreground">{children}</Text>
    </View>
  )
}

// Theme-aware styling
function ThemedButton({ variant = 'primary', children }) {
  const { isDark } = useTheme()

  return (
    <Pressable
      className={cn(
        'px-4 py-3 rounded-lg',
        variant === 'primary' && 'bg-primary',
        variant === 'secondary' && 'bg-secondary',
        variant === 'ghost' && (isDark ? 'bg-white/10' : 'bg-black/5')
      )}
    >
      <Text className="text-primary-foreground font-medium">{children}</Text>
    </Pressable>
  )
}
```

## Dark Mode Toggle

```tsx
function ThemeSwitcher() {
  const { mode, setMode } = useTheme()
  const { t } = useTranslation()

  return (
    <View className="gap-2">
      <Text className="text-foreground font-medium">
        {t('settings.theme')}
      </Text>

      {(['light', 'dark', 'system'] as const).map((option) => (
        <Pressable
          key={option}
          onPress={() => setMode(option)}
          className={cn(
            'flex-row items-center gap-3 p-3 rounded-lg',
            mode === option ? 'bg-primary/10' : 'bg-transparent'
          )}
          accessibilityRole="radio"
          accessibilityState={{ selected: mode === option }}
          accessibilityLabel={t(`settings.theme.${option}`)}
        >
          <View
            className={cn(
              'w-5 h-5 rounded-full border-2',
              mode === option
                ? 'border-primary bg-primary'
                : 'border-muted bg-transparent'
            )}
          />
          <Text className="text-foreground">
            {t(`settings.theme.${option}`)}
          </Text>
        </Pressable>
      ))}
    </View>
  )
}
```

## Status Bar Theming

```tsx
import { StatusBar } from 'expo-status-bar'

function RootLayout() {
  const { isDark } = useTheme()

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack />
    </>
  )
}
```

## Navigation Theming

```tsx
import { DarkTheme, DefaultTheme, ThemeProvider as NavThemeProvider } from '@react-navigation/native'

function App() {
  const { isDark } = useTheme()

  const navTheme = isDark ? {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      primary: '#00af66',
      background: '#0a0a0a',
      card: '#1a1a1a',
      text: '#fafafa',
      border: '#27272a',
    },
  } : {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      primary: '#00af66',
      background: '#FFFFFF',
      card: '#FFFFFF',
      text: '#1a1a1a',
      border: '#e5e7eb',
    },
  }

  return (
    <NavThemeProvider value={navTheme}>
      <Stack />
    </NavThemeProvider>
  )
}
```

## Platform-Specific Shadows

```tsx
// In styles.ts
import { Platform } from 'react-native'

export const shadowStyles = {
  sm: Platform.select({
    ios: 'shadow-sm',
    android: 'elevation-2',
  }),
  md: Platform.select({
    ios: 'shadow-md',
    android: 'elevation-4',
  }),
  lg: Platform.select({
    ios: 'shadow-lg',
    android: 'elevation-8',
  }),
}
```

## Token Constants

```tsx
// src/constants/theme.ts
export const COLORS = {
  primary: '#00af66',
  primaryForeground: '#FFFFFF',
  // ... other colors
} as const

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const

export const RADII = {
  sm: 6,
  md: 10,
  lg: 16,
  xl: 24,
  full: 9999,
} as const

// For use in StyleSheet when needed
import { StyleSheet } from 'react-native'

export const baseStyles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    borderRadius: RADII.lg,
    padding: SPACING.md,
  },
})
```

## System Color Scheme Detection

```tsx
import { useColorScheme } from 'react-native'

function Component() {
  const colorScheme = useColorScheme() // 'light' | 'dark' | null

  // Responds to system theme changes automatically
}
```
