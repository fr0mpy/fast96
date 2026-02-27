# React Patterns (React Native)

## Rules of Hooks

1. Only call hooks at the top level
2. Only call hooks from React functions
3. Order matters - hooks must be called in same order every render

```tsx
// NEVER - conditional hooks
if (condition) {
  const [state, setState] = useState(false)  // BAD
}

// ALWAYS - unconditional
const [state, setState] = useState(false)
if (condition) {
  // use state here
}
```

## useState

```tsx
// Basic state
const [count, setCount] = useState(0)

// Functional updates (when new state depends on old)
setCount(prev => prev + 1)

// Lazy initialization (expensive initial value)
const [data, setData] = useState(() => computeExpensiveValue())

// Object state
const [form, setForm] = useState({ name: '', email: '' })
setForm(prev => ({ ...prev, name: 'John' }))
```

## useEffect

```tsx
// Run on mount only
useEffect(() => {
  // setup
  return () => {
    // cleanup
  }
}, [])

// Run when dependencies change
useEffect(() => {
  fetchData(id)
}, [id])

// ALWAYS include all dependencies
useEffect(() => {
  doSomething(a, b)
}, [a, b])  // Include a and b
```

## useCallback

```tsx
// Memoize functions passed to children
const handlePress = useCallback((id: string) => {
  router.push(Routes.logs.detail(id))
}, [])

// ALWAYS use for FlatList renderItem
const renderItem = useCallback(({ item }: { item: Log }) => (
  <LogItem log={item} onPress={handlePress} />
), [handlePress])
```

## useMemo

```tsx
// Memoize expensive computations
const filteredLogs = useMemo(
  () => logs.filter(log => log.level === level),
  [logs, level]
)

// Memoize objects passed to children
const style = useMemo(
  () => ({ padding: size * 2 }),
  [size]
)
```

## useRef

```tsx
// DOM reference
const inputRef = useRef<TextInput>(null)
inputRef.current?.focus()

// Mutable value (doesn't trigger re-render)
const timerRef = useRef<NodeJS.Timeout | null>(null)

useEffect(() => {
  timerRef.current = setInterval(() => {}, 1000)
  return () => {
    if (timerRef.current) clearInterval(timerRef.current)
  }
}, [])
```

## React Native Specific Hooks

```tsx
import {
  useWindowDimensions,
  useColorScheme,
  Keyboard,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFocusEffect } from 'expo-router'

// Screen dimensions
const { width, height } = useWindowDimensions()

// System color scheme
const colorScheme = useColorScheme()  // 'light' | 'dark' | null

// Safe area insets
const insets = useSafeAreaInsets()
// insets.top, insets.bottom, insets.left, insets.right

// Screen focus (navigation)
useFocusEffect(
  useCallback(() => {
    // Called when screen comes into focus
    return () => {
      // Called when screen loses focus
    }
  }, [])
)
```

## Context Pattern

```tsx
// Create context
interface AuthContextValue {
  user: User | null
  login: (credentials: Credentials) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

// Provider
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback(async (credentials: Credentials) => {
    const user = await api.login(credentials)
    setUser(user)
  }, [])

  const logout = useCallback(async () => {
    await api.logout()
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, login, logout }),
    [user, login, logout]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

## Custom Hooks

```tsx
// useDebounce
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(timer)
  }, [value, delay])

  return debouncedValue
}

// useKeyboard
function useKeyboard() {
  const [isVisible, setIsVisible] = useState(false)
  const [height, setHeight] = useState(0)

  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setIsVisible(true)
      setHeight(e.endCoordinates.height)
    })
    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setIsVisible(false)
      setHeight(0)
    })

    return () => {
      showSub.remove()
      hideSub.remove()
    }
  }, [])

  return { isVisible, height }
}

// useAppState
function useAppState() {
  const [appState, setAppState] = useState(AppState.currentState)

  useEffect(() => {
    const subscription = AppState.addEventListener('change', setAppState)
    return () => subscription.remove()
  }, [])

  return appState
}
```

## memo() for Components

```tsx
// ALWAYS memo list items
const LogItem = memo(function LogItem({ log, onPress }: LogItemProps) {
  return (
    <Pressable onPress={() => onPress(log.id)}>
      <Text>{log.message}</Text>
    </Pressable>
  )
})

// Custom comparison
const LogItem = memo(
  function LogItem({ log }: LogItemProps) {
    return <Text>{log.message}</Text>
  },
  (prevProps, nextProps) => prevProps.log.id === nextProps.log.id
)
```

## Cleanup Patterns

```tsx
useEffect(() => {
  // Subscriptions
  const subscription = eventEmitter.addListener('event', handler)

  // Timers
  const timer = setTimeout(callback, 1000)

  // Fetch with abort
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })

  return () => {
    subscription.remove()
    clearTimeout(timer)
    controller.abort()
  }
}, [])
```

## Error Handling in Hooks

```tsx
function useData(id: string) {
  const [data, setData] = useState<Data | null>(null)
  const [error, setError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        setIsLoading(true)
        setError(null)
        const result = await fetchData(id)
        if (!cancelled) {
          setData(result)
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e : new Error('Unknown error'))
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [id])

  return { data, error, isLoading }
}
```
