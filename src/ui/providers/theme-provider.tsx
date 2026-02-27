import { useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'
import { useColorScheme as useSystemColorScheme } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { ThemeContext, type ThemeMode } from '../theming/theme-context'

const THEME_STORAGE_KEY = '@fast96/theme'

interface ThemeProviderProps {
  children: ReactNode
  defaultMode?: ThemeMode
}

export function ThemeProvider({ children, defaultMode = 'system' }: ThemeProviderProps) {
  const systemColorScheme = useSystemColorScheme()
  const [mode, setModeState] = useState<ThemeMode>(defaultMode)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load saved theme preference
  useEffect(() => {
    async function loadTheme() {
      try {
        const savedMode = await AsyncStorage.getItem(THEME_STORAGE_KEY)
        if (savedMode && ['light', 'dark', 'system'].includes(savedMode)) {
          setModeState(savedMode as ThemeMode)
        }
      } catch (error) {
        console.warn('Failed to load theme preference:', error)
      } finally {
        setIsLoaded(true)
      }
    }
    loadTheme()
  }, [])

  // Resolve the actual color scheme
  const resolvedMode = useMemo(() => {
    if (mode === 'system') {
      return systemColorScheme ?? 'light'
    }
    return mode
  }, [mode, systemColorScheme])

  // Set and persist theme mode
  const setMode = useCallback(async (newMode: ThemeMode) => {
    setModeState(newMode)
    try {
      await AsyncStorage.setItem(THEME_STORAGE_KEY, newMode)
    } catch (error) {
      console.warn('Failed to save theme preference:', error)
    }
  }, [])

  // Toggle between light and dark
  const toggleMode = useCallback(() => {
    const nextMode = resolvedMode === 'dark' ? 'light' : 'dark'
    setMode(nextMode)
  }, [resolvedMode, setMode])

  const value = useMemo(
    () => ({
      mode,
      resolvedMode,
      setMode,
      toggleMode,
    }),
    [mode, resolvedMode, setMode, toggleMode]
  )

  // Don't render children until theme is loaded to prevent flash
  if (!isLoaded) {
    return null
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
