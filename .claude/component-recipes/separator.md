# Separator / Divider

Visual separator between content sections.

## Implementation

```tsx
// separator.tsx
import { View, ViewProps } from 'react-native'
import { Text } from '@/components/text'
import { SeparatorStyles as S } from './separator.styles'

type SeparatorProps = ViewProps & {
  orientation?: 'horizontal' | 'vertical'
  label?: string
  className?: string
}

export function Separator({
  orientation = 'horizontal',
  label,
  className = '',
  ...props
}: SeparatorProps) {
  if (label) {
    return (
      <View
        className={`${S.labelContainer} ${className}`}
        accessibilityRole="separator"
        {...props}
      >
        <View className={S.line} />
        <Text className={S.label}>{label}</Text>
        <View className={S.line} />
      </View>
    )
  }

  return (
    <View
      className={`${S.separator({ orientation })} ${className}`}
      accessibilityRole="separator"
      {...props}
    />
  )
}

// List item separator for FlatList
export function ItemSeparator() {
  return <View className={S.itemSeparator} />
}

// Inset separator (indented)
export function InsetSeparator({
  inset = 16,
}: {
  inset?: number
}) {
  return (
    <View style={{ paddingLeft: inset }}>
      <View className={S.separator({ orientation: 'horizontal' })} />
    </View>
  )
}
```

## Styles

```tsx
// separator.styles.ts
import { cva } from 'class-variance-authority'

export const SeparatorStyles = {
  separator: cva('bg-gray-200', {
    variants: {
      orientation: {
        horizontal: 'h-px w-full',
        vertical: 'w-px h-full',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  }),

  labelContainer: 'flex-row items-center py-4',

  line: 'flex-1 h-px bg-gray-200',

  label: 'px-4 text-sm text-gray-500 font-medium',

  itemSeparator: 'h-px bg-gray-100 ml-4',
} as const
```

## Usage

```tsx
// Basic horizontal separator
<View className="gap-4">
  <Text>Section 1</Text>
  <Separator />
  <Text>Section 2</Text>
</View>

// With label
<Separator label="or" />
<Separator label="Continue with" />

// Vertical separator
<View className="flex-row items-center h-10 gap-4">
  <Text>Item 1</Text>
  <Separator orientation="vertical" />
  <Text>Item 2</Text>
  <Separator orientation="vertical" />
  <Text>Item 3</Text>
</View>

// In FlatList
<FlatList
  data={items}
  renderItem={renderItem}
  ItemSeparatorComponent={ItemSeparator}
/>

// Inset separator for list items with icons
<FlatList
  data={items}
  renderItem={renderItem}
  ItemSeparatorComponent={() => <InsetSeparator inset={56} />}
/>

// In login form
<View className="gap-4">
  <Button onPress={handleLogin}>Log In</Button>
  <Separator label="or" />
  <Button variant="outline" onPress={handleGoogleLogin}>
    Continue with Google
  </Button>
</View>

// Between sections
function SettingsScreen() {
  return (
    <ScrollView>
      <View className="py-2">
        <ListItem title="Account" />
        <ListItem title="Privacy" />
      </View>

      <Separator />

      <View className="py-2">
        <ListItem title="Notifications" />
        <ListItem title="Appearance" />
      </View>

      <Separator />

      <View className="py-2">
        <ListItem title="Help" />
        <ListItem title="About" />
      </View>
    </ScrollView>
  )
}

// Custom styling
<Separator className="bg-primary/20" />
<Separator className="my-6" />
```

## Accessibility

- `accessibilityRole="separator"` for semantic meaning
- Provides visual boundary between sections
- Does not affect screen reader navigation flow
- Label text is announced when present
