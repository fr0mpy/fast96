# Empty State

Placeholder for empty lists or no-data scenarios.

## Implementation

```tsx
// empty-state.tsx
import { View, ViewProps } from 'react-native'
import { Text } from '@/components/text'
import { Button } from '@/components/button'
import { EmptyStateStyles as S } from './empty-state.styles'

type EmptyStateProps = ViewProps & {
  icon?: React.ReactNode
  title: string
  description?: string
  action?: {
    label: string
    onPress: () => void
  }
  secondaryAction?: {
    label: string
    onPress: () => void
  }
  compact?: boolean
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  secondaryAction,
  compact = false,
  className = '',
  ...props
}: EmptyStateProps) {
  return (
    <View
      className={`${S.container({ compact })} ${className}`}
      accessibilityRole="text"
      accessibilityLabel={`${title}. ${description || ''}`}
      {...props}
    >
      {icon && <View className={S.icon}>{icon}</View>}

      <Text className={S.title}>{title}</Text>

      {description && <Text className={S.description}>{description}</Text>}

      {(action || secondaryAction) && (
        <View className={S.actions}>
          {action && (
            <Button onPress={action.onPress}>{action.label}</Button>
          )}
          {secondaryAction && (
            <Button variant="ghost" onPress={secondaryAction.onPress}>
              {secondaryAction.label}
            </Button>
          )}
        </View>
      )}
    </View>
  )
}

// Pre-built empty states
export function NoResultsState({
  searchQuery,
  onClear,
}: {
  searchQuery?: string
  onClear?: () => void
}) {
  return (
    <EmptyState
      icon={<SearchIcon className="w-12 h-12 text-gray-300" />}
      title="No results found"
      description={
        searchQuery
          ? `No results for "${searchQuery}"`
          : 'Try adjusting your search or filters'
      }
      action={onClear ? { label: 'Clear search', onPress: onClear } : undefined}
    />
  )
}

export function NoDataState({
  entityName = 'items',
  onAdd,
}: {
  entityName?: string
  onAdd?: () => void
}) {
  return (
    <EmptyState
      icon={<InboxIcon className="w-12 h-12 text-gray-300" />}
      title={`No ${entityName} yet`}
      description={`Get started by adding your first ${entityName.slice(0, -1)}`}
      action={onAdd ? { label: `Add ${entityName.slice(0, -1)}`, onPress: onAdd } : undefined}
    />
  )
}

export function ErrorState({
  message = 'Something went wrong',
  onRetry,
}: {
  message?: string
  onRetry?: () => void
}) {
  return (
    <EmptyState
      icon={<AlertCircleIcon className="w-12 h-12 text-red-300" />}
      title="Error"
      description={message}
      action={onRetry ? { label: 'Try again', onPress: onRetry } : undefined}
    />
  )
}

export function OfflineState({ onRetry }: { onRetry?: () => void }) {
  return (
    <EmptyState
      icon={<WifiOffIcon className="w-12 h-12 text-gray-300" />}
      title="You're offline"
      description="Check your connection and try again"
      action={onRetry ? { label: 'Retry', onPress: onRetry } : undefined}
    />
  )
}
```

## Styles

```tsx
// empty-state.styles.ts
import { cva } from 'class-variance-authority'

export const EmptyStateStyles = {
  container: cva('items-center justify-center', {
    variants: {
      compact: {
        true: 'py-8 px-4',
        false: 'flex-1 py-16 px-8',
      },
    },
    defaultVariants: {
      compact: false,
    },
  }),

  icon: 'mb-4',

  title: 'text-lg font-semibold text-foreground text-center',

  description: 'text-sm text-gray-500 text-center mt-2 max-w-[280px]',

  actions: 'mt-6 gap-3',
} as const
```

## Usage

```tsx
// In FlatList
<FlatList
  data={items}
  renderItem={renderItem}
  ListEmptyComponent={
    <EmptyState
      icon={<PackageIcon className="w-12 h-12 text-gray-300" />}
      title="No items"
      description="Add your first item to get started"
      action={{
        label: 'Add Item',
        onPress: handleAdd,
      }}
    />
  }
/>

// With search
function SearchResults() {
  const { data, isLoading } = useSearch(query)

  if (isLoading) return <Spinner centered />

  if (!data?.length) {
    return <NoResultsState searchQuery={query} onClear={clearSearch} />
  }

  return <ResultsList data={data} />
}

// With error handling
function DataScreen() {
  const { data, error, refetch, isLoading } = useQuery(...)

  if (isLoading) return <Spinner centered />

  if (error) {
    return <ErrorState message={error.message} onRetry={refetch} />
  }

  if (!data?.length) {
    return <NoDataState entityName="posts" onAdd={createPost} />
  }

  return <PostList data={data} />
}

// Compact in card
<Card>
  <Card.Content>
    {items.length === 0 ? (
      <EmptyState
        compact
        title="No notifications"
        description="You're all caught up!"
      />
    ) : (
      <NotificationList items={items} />
    )}
  </Card.Content>
</Card>

// Custom empty state
<EmptyState
  icon={<CalendarIcon className="w-16 h-16 text-primary/30" />}
  title="No events scheduled"
  description="Your calendar is clear. Time to plan something fun!"
  action={{
    label: 'Create Event',
    onPress: createEvent,
  }}
  secondaryAction={{
    label: 'Import Calendar',
    onPress: importCalendar,
  }}
/>
```

## Accessibility

- Container has `accessibilityRole="text"`
- Combined `accessibilityLabel` with title and description
- Action buttons are properly labeled
- Screen readers can navigate to actions
