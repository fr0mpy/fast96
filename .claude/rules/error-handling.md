# Error Handling (React Native)

## Error Boundaries

**Wrap major sections with Error Boundaries to prevent app crashes.**

```tsx
// src/components/ErrorBoundary.tsx
import { Component, ReactNode } from 'react'
import { View, Text, Pressable } from 'react-native'
import { useTranslation } from 'react-i18next'

interface Props {
  children: ReactNode
  fallback?: ReactNode
}

interface State {
  hasError: boolean
  error?: Error
}

class ErrorBoundaryClass extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log to crash reporting service
    console.error('Error caught by boundary:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? <DefaultErrorFallback />
    }
    return this.props.children
  }
}

function DefaultErrorFallback() {
  const { t } = useTranslation()

  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-lg font-semibold text-foreground">
        {t('errors.somethingWentWrong')}
      </Text>
      <Text className="text-muted mt-2 text-center">
        {t('errors.tryAgainLater')}
      </Text>
    </View>
  )
}

export { ErrorBoundaryClass as ErrorBoundary }
```

## App-Level Error Boundary

```tsx
// App.tsx or _layout.tsx
import * as Sentry from '@sentry/react-native'
import { ErrorBoundary } from '@/components/ErrorBoundary'

export default function RootLayout() {
  return (
    <ErrorBoundary fallback={<AppCrashScreen />}>
      <Providers>
        <Stack />
      </Providers>
    </ErrorBoundary>
  )
}

// With Sentry
const App = Sentry.wrap(function App() {
  return <AppContent />
})
```

## Screen-Level Error Boundaries

```tsx
// Wrap individual screens for isolated error handling
function LogsScreen() {
  return (
    <ErrorBoundary fallback={<LogsErrorState />}>
      <LogsList />
    </ErrorBoundary>
  )
}

function LogsErrorState() {
  const { t } = useTranslation()
  const router = useRouter()

  return (
    <View className="flex-1 items-center justify-center p-6">
      <Text className="text-lg font-semibold">
        {t('logs.errorLoadingLogs')}
      </Text>
      <Pressable
        onPress={() => router.replace('/logs')}
        className="mt-4 px-4 py-2 bg-primary rounded-lg"
        accessibilityLabel={t('common.retry')}
        accessibilityRole="button"
      >
        <Text className="text-primary-foreground">{t('common.retry')}</Text>
      </Pressable>
    </View>
  )
}
```

## Component Error States

**Components that fetch data MUST handle error states.**

```tsx
// NEVER - no error handling
function UserList() {
  const { data } = useQuery({ queryKey: ['users'], queryFn: fetchUsers })
  return <FlatList data={data} />
}

// ALWAYS - explicit error, loading, empty states
function UserList() {
  const { data, error, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  })

  if (error) return <ErrorState message={t('errors.failedToLoadUsers')} />
  if (isLoading) return <UserListSkeleton />
  if (!data?.length) return <EmptyState message={t('users.noUsers')} />

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <UserItem user={item} />}
    />
  )
}
```

## State Priority Order

| Priority | State | Display |
|----------|-------|---------|
| 1 | Error | Error message + retry |
| 2 | Loading | Skeleton/spinner |
| 3 | Empty | Empty state |
| 4 | Success | Data |

## Try-Catch Patterns

```tsx
// NEVER - swallow errors silently
try {
  await saveData(data)
} catch (e) {
  // nothing
}

// NEVER - log only
try {
  await saveData(data)
} catch (e) {
  console.error(e)
}

// ALWAYS - handle or re-throw
async function saveData(data: Data) {
  try {
    await api.save(data)
    showToast(t('success.saved'))
  } catch (e) {
    if (e instanceof ValidationError) {
      setErrors(e.fields)
      return
    }
    if (e instanceof NetworkError) {
      showToast(t('errors.network'))
      return
    }
    // Re-throw unexpected errors for error boundary
    throw e
  }
}
```

## API Error Handling

```tsx
// services/api.ts
class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string
  ) {
    super(message)
    this.name = 'ApiError'
  }
}

async function fetchWithErrorHandling<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: await getAuthHeaders(),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new ApiError(
      data.message ?? 'Request failed',
      response.status,
      data.code
    )
  }

  return response.json()
}
```

## React Query Error Handling

```tsx
import { useQuery, QueryClient } from '@tanstack/react-query'

// Global error handler
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          return false
        }
        return failureCount < 3
      },
    },
    mutations: {
      onError: (error) => {
        // Global mutation error handling
        if (error instanceof NetworkError) {
          showToast(t('errors.network'))
        }
      },
    },
  },
})

// Per-query error handling
const { data, error } = useQuery({
  queryKey: ['logs'],
  queryFn: fetchLogs,
  onError: (error) => {
    if (error instanceof ApiError && error.status === 401) {
      router.replace('/login')
    }
  },
})
```

## Toast Notifications

```tsx
import Toast from 'react-native-toast-message'

// Error toast
function showError(message: string) {
  Toast.show({
    type: 'error',
    text1: t('errors.title'),
    text2: message,
    position: 'bottom',
  })
}

// Success toast
function showSuccess(message: string) {
  Toast.show({
    type: 'success',
    text1: t('success.title'),
    text2: message,
    position: 'bottom',
  })
}
```

## Crash Reporting

```tsx
// Initialize Sentry
import * as Sentry from '@sentry/react-native'

Sentry.init({
  dsn: 'your-dsn',
  enableAutoSessionTracking: true,
  tracesSampleRate: 0.2,
})

// Capture manual errors
try {
  riskyOperation()
} catch (error) {
  Sentry.captureException(error)
  showError(t('errors.generic'))
}

// Add context
Sentry.setUser({ id: user.id, email: user.email })
Sentry.setTag('screen', 'LogsScreen')
```

## Error Recovery Actions

```tsx
function ErrorState({ error, onRetry }: { error: Error; onRetry: () => void }) {
  const { t } = useTranslation()

  const getErrorMessage = () => {
    if (error instanceof NetworkError) return t('errors.network')
    if (error instanceof ApiError && error.status === 404) return t('errors.notFound')
    return t('errors.generic')
  }

  return (
    <View className="flex-1 items-center justify-center p-6" accessibilityRole="alert">
      <AlertIcon className="text-destructive mb-4" />
      <Text className="text-lg font-semibold text-center">
        {getErrorMessage()}
      </Text>
      <Pressable
        onPress={onRetry}
        className="mt-4 px-6 py-3 bg-primary rounded-lg"
        accessibilityLabel={t('common.tryAgain')}
        accessibilityRole="button"
      >
        <Text className="text-primary-foreground font-medium">
          {t('common.tryAgain')}
        </Text>
      </Pressable>
    </View>
  )
}
```
