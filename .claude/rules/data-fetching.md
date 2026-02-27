# Data Fetching (React Native)

## Overview

React Native is client-only. Use **React Query** for server state and **Zustand** for client state.

## React Query Setup

```tsx
// src/providers/QueryProvider.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 minutes
      gcTime: 30 * 60 * 1000,        // 30 minutes (formerly cacheTime)
      retry: 2,
      refetchOnWindowFocus: false,   // Mobile: use refetchOnAppFocus
    },
  },
})

export function QueryProvider({ children }: { children: React.ReactNode }) {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

## Query Hooks

```tsx
// hooks/useLogs.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'

export function useLogs(filters?: LogFilters) {
  return useQuery({
    queryKey: ['logs', filters],
    queryFn: () => api.logs.list(filters),
  })
}

export function useLog(id: string) {
  return useQuery({
    queryKey: ['logs', id],
    queryFn: () => api.logs.get(id),
    enabled: !!id,
  })
}

export function useCreateLog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateLogData) => api.logs.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logs'] })
    },
  })
}

export function useDeleteLog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.logs.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logs'] })
    },
  })
}
```

## Usage in Components

```tsx
function LogsScreen() {
  const [filters, setFilters] = useState<LogFilters>({})
  const { data, error, isLoading, refetch } = useLogs(filters)
  const { mutate: deleteLog, isPending: isDeleting } = useDeleteLog()

  if (error) return <ErrorState onRetry={refetch} />
  if (isLoading) return <LogsSkeleton />
  if (!data?.length) return <EmptyState message={t('logs.noLogs')} />

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => (
        <LogItem
          log={item}
          onDelete={() => deleteLog(item.id)}
          isDeleting={isDeleting}
        />
      )}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
    />
  )
}
```

## Optimistic Updates

```tsx
export function useToggleFavorite() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => api.logs.toggleFavorite(id),
    onMutate: async (id) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['logs'] })

      // Snapshot previous value
      const previousLogs = queryClient.getQueryData(['logs'])

      // Optimistically update
      queryClient.setQueryData(['logs'], (old: Log[]) =>
        old.map(log =>
          log.id === id ? { ...log, isFavorite: !log.isFavorite } : log
        )
      )

      return { previousLogs }
    },
    onError: (err, id, context) => {
      // Rollback on error
      queryClient.setQueryData(['logs'], context?.previousLogs)
      showError(t('errors.failedToUpdate'))
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['logs'] })
    },
  })
}
```

## Infinite Scroll

```tsx
import { useInfiniteQuery } from '@tanstack/react-query'

export function useInfiniteLogs() {
  return useInfiniteQuery({
    queryKey: ['logs', 'infinite'],
    queryFn: ({ pageParam = 0 }) =>
      api.logs.list({ offset: pageParam, limit: 20 }),
    getNextPageParam: (lastPage, pages) =>
      lastPage.hasMore ? pages.length * 20 : undefined,
    initialPageParam: 0,
  })
}

// Usage
function InfiniteLogsList() {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteLogs()

  const logs = data?.pages.flatMap(page => page.items) ?? []

  return (
    <FlatList
      data={logs}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage()
        }
      }}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        isFetchingNextPage ? <ActivityIndicator /> : null
      }
    />
  )
}
```

## Offline Support

```tsx
import { onlineManager, QueryClient } from '@tanstack/react-query'
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister'
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client'
import AsyncStorage from '@react-native-async-storage/async-storage'
import NetInfo from '@react-native-community/netinfo'

// Set up online/offline detection
onlineManager.setEventListener((setOnline) => {
  return NetInfo.addEventListener((state) => {
    setOnline(!!state.isConnected)
  })
})

// Persist cache to AsyncStorage
const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
})

// Provider
export function QueryProvider({ children }) {
  return (
    <PersistQueryClientProvider
      client={queryClient}
      persistOptions={{ persister: asyncStoragePersister }}
    >
      {children}
    </PersistQueryClientProvider>
  )
}
```

## Refetch on App Focus

```tsx
import { useEffect } from 'react'
import { AppState, AppStateStatus } from 'react-native'
import { focusManager } from '@tanstack/react-query'

export function useAppFocusRefetch() {
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (status: AppStateStatus) => {
        focusManager.setFocused(status === 'active')
      }
    )

    return () => subscription.remove()
  }, [])
}

// Add to root component
function App() {
  useAppFocusRefetch()
  return <AppContent />
}
```

## API Client

```tsx
// services/api.ts
import * as SecureStore from 'expo-secure-store'

const BASE_URL = 'https://api.fast96.health'

async function getAuthHeaders() {
  const token = await SecureStore.getItemAsync('auth_token')
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...(await getAuthHeaders()),
      ...options.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new ApiError(error.message, response.status)
  }

  return response.json()
}

export const api = {
  logs: {
    list: (filters?: LogFilters) =>
      request<Log[]>(`/logs?${new URLSearchParams(filters)}`),
    get: (id: string) => request<Log>(`/logs/${id}`),
    create: (data: CreateLogData) =>
      request<Log>('/logs', { method: 'POST', body: JSON.stringify(data) }),
    delete: (id: string) =>
      request<void>(`/logs/${id}`, { method: 'DELETE' }),
  },
}
```

## Parallel Queries

```tsx
import { useQueries } from '@tanstack/react-query'

function Dashboard() {
  const results = useQueries({
    queries: [
      { queryKey: ['stats'], queryFn: fetchStats },
      { queryKey: ['recent-logs'], queryFn: fetchRecentLogs },
      { queryKey: ['alerts'], queryFn: fetchAlerts },
    ],
  })

  const isLoading = results.some(r => r.isLoading)
  const isError = results.some(r => r.isError)

  if (isLoading) return <DashboardSkeleton />
  if (isError) return <ErrorState />

  const [stats, logs, alerts] = results.map(r => r.data)

  return <DashboardContent stats={stats} logs={logs} alerts={alerts} />
}
```
