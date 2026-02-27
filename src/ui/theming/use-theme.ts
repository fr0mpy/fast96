import { useThemeContext } from './theme-context'
import { LightTheme, DarkTheme, type ThemeColors } from './colors'

/**
 * Hook for accessing theme values
 */
export function useTheme() {
  const { mode, resolvedMode, setMode, toggleMode } = useThemeContext()

  const colors: ThemeColors = resolvedMode === 'dark' ? DarkTheme : LightTheme
  const isDark = resolvedMode === 'dark'

  return {
    mode,
    resolvedMode,
    setMode,
    toggleMode,
    colors,
    isDark,
    isLight: !isDark,
  }
}

/**
 * Hook for accessing just the color scheme
 */
export function useColorScheme() {
  const { resolvedMode } = useThemeContext()
  return resolvedMode
}

/**
 * Hook for checking if dark mode is active
 */
export function useIsDarkMode() {
  const { resolvedMode } = useThemeContext()
  return resolvedMode === 'dark'
}
