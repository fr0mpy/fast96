# Pull to Refresh

RefreshControl wrapper for pull-to-refresh functionality.

## Basic Usage

```tsx
import { RefreshControl, FlatList, ScrollView } from 'react-native'
import { useState, useCallback } from 'react'

function RefreshableList() {
  const [refreshing, setRefreshing] = useState(false)
  const { data, refetch } = useQuery(...)

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    await refetch()
    setRefreshing(false)
  }, [refetch])

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <ListItem item={item} />}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor="#007AFF"
          colors={['#007AFF']} // Android
        />
      }
    />
  )
}
```

## Reusable Wrapper

```tsx
// pull-to-refresh.tsx
import { RefreshControl, RefreshControlProps, Platform } from 'react-native'
import { useTheme } from '@/hooks/useTheme'

type PullToRefreshProps = {
  refreshing: boolean
  onRefresh: () => void
  children: React.ReactElement
}

export function usePullToRefresh(refetchFn: () => Promise<unknown>) {
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = useCallback(async () => {
    setRefreshing(true)
    try {
      await refetchFn()
    } finally {
      setRefreshing(false)
    }
  }, [refetchFn])

  const refreshControl = (
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor="#007AFF"
      colors={['#007AFF']}
      progressBackgroundColor="#FFFFFF"
    />
  )

  return { refreshing, onRefresh, refreshControl }
}

// Themed refresh control
export function ThemedRefreshControl(props: RefreshControlProps) {
  const { isDark } = useTheme()

  return (
    <RefreshControl
      {...props}
      tintColor={isDark ? '#FFFFFF' : '#007AFF'}
      colors={[isDark ? '#FFFFFF' : '#007AFF']}
      progressBackgroundColor={isDark ? '#1F2937' : '#FFFFFF'}
    />
  )
}
```

## Usage with Hook

```tsx
function DataList() {
  const { data, refetch } = useQuery(['items'], fetchItems)
  const { refreshControl } = usePullToRefresh(refetch)

  return (
    <FlatList
      data={data}
      renderItem={({ item }) => <Item {...item} />}
      refreshControl={refreshControl}
    />
  )
}
```

## With ScrollView

```tsx
function ScrollContent() {
  const [refreshing, setRefreshing] = useState(false)

  const onRefresh = async () => {
    setRefreshing(true)
    await loadData()
    setRefreshing(false)
  }

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Content />
    </ScrollView>
  )
}
```

## Platform Styling

```tsx
const refreshControl = (
  <RefreshControl
    refreshing={refreshing}
    onRefresh={onRefresh}
    // iOS
    tintColor="#007AFF"
    title="Pull to refresh"
    titleColor="#666666"
    // Android
    colors={['#007AFF', '#00C853', '#FF6D00']}
    progressBackgroundColor="#FFFFFF"
    progressViewOffset={0}
    size={Platform.OS === 'android' ? 1 : undefined} // 1 = large
  />
)
```

## With React Query

```tsx
import { useQueryClient } from '@tanstack/react-query'

function QueryList() {
  const queryClient = useQueryClient()
  const { data, isRefetching } = useQuery(['items'], fetchItems)

  const onRefresh = useCallback(() => {
    queryClient.invalidateQueries(['items'])
  }, [queryClient])

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={onRefresh} />
      }
    />
  )
}
```

## Pull to Refresh in Sections

```tsx
function SectionedList() {
  const { refreshControl } = usePullToRefresh(async () => {
    await Promise.all([
      refetchUsers(),
      refetchPosts(),
      refetchComments(),
    ])
  })

  return (
    <SectionList
      sections={sections}
      renderItem={renderItem}
      renderSectionHeader={renderSectionHeader}
      refreshControl={refreshControl}
    />
  )
}
```

## Accessibility

- RefreshControl announces "refreshing" state to screen readers
- Pull gesture is standard platform behavior
- Loading state is communicated automatically
- No additional accessibility configuration needed

## Best Practices

1. **Show loading state** - `refreshing` prop should reflect actual loading
2. **Handle errors** - Show toast or error state on refresh failure
3. **Debounce rapid pulls** - Prevent multiple simultaneous refreshes
4. **Cache invalidation** - Consider what data should be refreshed
