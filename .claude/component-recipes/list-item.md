# List Item

Pressable row for FlatList with leading/trailing content and disclosure indicators.

## Implementation

```tsx
// list-item.tsx
import { memo } from 'react'
import { View, Pressable, PressableProps } from 'react-native'
import { ChevronRightIcon } from '@/components/icons'
import { Text } from '@/components/text'
import { ListItemStyles as S } from './list-item.styles'

type ListItemProps = PressableProps & {
  title: string
  subtitle?: string
  leadingIcon?: React.ReactNode
  leadingImage?: React.ReactNode
  trailingContent?: React.ReactNode
  showChevron?: boolean
  destructive?: boolean
  selected?: boolean
}

export const ListItem = memo(function ListItem({
  title,
  subtitle,
  leadingIcon,
  leadingImage,
  trailingContent,
  showChevron = false,
  destructive = false,
  selected = false,
  onPress,
  disabled,
  ...props
}: ListItemProps) {
  const isInteractive = Boolean(onPress)

  const content = (
    <View className={S.container({ selected })}>
      {/* Leading */}
      {(leadingIcon || leadingImage) && (
        <View className={S.leading}>
          {leadingIcon || leadingImage}
        </View>
      )}

      {/* Content */}
      <View className={S.content}>
        <Text
          className={S.title({ destructive, disabled })}
          numberOfLines={1}
        >
          {title}
        </Text>
        {subtitle && (
          <Text className={S.subtitle} numberOfLines={2}>
            {subtitle}
          </Text>
        )}
      </View>

      {/* Trailing */}
      {trailingContent && (
        <View className={S.trailing}>{trailingContent}</View>
      )}

      {/* Chevron */}
      {showChevron && (
        <ChevronRightIcon className="w-5 h-5 text-gray-400" />
      )}
    </View>
  )

  if (isInteractive) {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        className={S.pressable}
        accessibilityRole="button"
        accessibilityState={{
          disabled: Boolean(disabled),
          selected,
        }}
        accessibilityLabel={title}
        accessibilityHint={subtitle}
        {...props}
      >
        {({ pressed }) => (
          <View className={pressed ? S.pressed : ''}>
            {content}
          </View>
        )}
      </Pressable>
    )
  }

  return content
})
```

## Styles

```tsx
// list-item.styles.ts
import { cva } from 'class-variance-authority'

export const ListItemStyles = {
  pressable: 'active:bg-gray-100',

  pressed: 'bg-gray-100',

  container: cva('flex-row items-center py-3 px-4 bg-white', {
    variants: {
      selected: {
        true: 'bg-primary/5',
      },
    },
  }),

  leading: 'mr-3',

  content: 'flex-1 mr-3',

  title: cva('text-base font-medium', {
    variants: {
      destructive: {
        true: 'text-red-500',
        false: 'text-foreground',
      },
      disabled: {
        true: 'opacity-50',
      },
    },
    defaultVariants: {
      destructive: false,
      disabled: false,
    },
  }),

  subtitle: 'text-sm text-gray-500 mt-0.5',

  trailing: 'ml-auto',
} as const
```

## Usage with FlatList

```tsx
const DATA = [
  { id: '1', title: 'Profile', subtitle: 'Manage your account' },
  { id: '2', title: 'Settings', subtitle: 'App preferences' },
  { id: '3', title: 'Help', subtitle: 'FAQ and support' },
]

function SettingsList() {
  const renderItem = useCallback(
    ({ item }: { item: typeof DATA[number] }) => (
      <ListItem
        title={item.title}
        subtitle={item.subtitle}
        leadingIcon={<SettingsIcon />}
        showChevron
        onPress={() => navigate(item.id)}
      />
    ),
    []
  )

  return (
    <FlatList
      data={DATA}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={Separator}
    />
  )
}
```

## Variants

```tsx
// Basic
<ListItem title="Simple Item" />

// With subtitle
<ListItem title="Item" subtitle="Description text" />

// With chevron (indicates navigation)
<ListItem title="Go to Profile" showChevron onPress={goToProfile} />

// With leading icon
<ListItem
  title="Settings"
  leadingIcon={<SettingsIcon className="w-6 h-6" />}
/>

// With trailing content
<ListItem
  title="Notifications"
  trailingContent={<Switch value={enabled} onValueChange={setEnabled} />}
/>

// Destructive
<ListItem
  title="Delete Account"
  destructive
  onPress={handleDelete}
/>

// Selected state
<ListItem
  title="Selected Option"
  selected={isSelected}
  trailingContent={<CheckIcon />}
/>
```

## Performance

```tsx
// ✅ List items are memoized by default
export const ListItem = memo(function ListItem(...) {

// ✅ Use keyExtractor
<FlatList keyExtractor={(item) => item.id} />

// ✅ Memoize renderItem
const renderItem = useCallback(({ item }) => (
  <ListItem {...item} />
), [])
```

## Accessibility

- `accessibilityRole="button"` for interactive items
- `accessibilityState.selected` for selection
- `accessibilityLabel` is the title
- `accessibilityHint` is the subtitle
