# Avatar

User avatar with image, initials fallback, and status indicator.

## Implementation

```tsx
// avatar.tsx
import { View, Image } from 'react-native'
import { Text } from '@/components/text'
import { AvatarStyles as S } from './avatar.styles'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type AvatarStatus = 'online' | 'offline' | 'busy' | 'away'

type AvatarProps = {
  src?: string | null
  name?: string
  size?: AvatarSize
  status?: AvatarStatus
  className?: string
}

export function Avatar({
  src,
  name,
  size = 'md',
  status,
  className = '',
}: AvatarProps) {
  const initials = getInitials(name)

  return (
    <View
      className={`${S.container} ${S.sizes[size]} ${className}`}
      accessibilityRole="image"
      accessibilityLabel={name ? `Avatar of ${name}` : 'Avatar'}
    >
      {src ? (
        <Image
          source={{ uri: src }}
          className={S.image}
          resizeMode="cover"
        />
      ) : (
        <View className={`${S.fallback} ${S.sizes[size]}`}>
          <Text className={S.initials({ size })}>{initials}</Text>
        </View>
      )}

      {status && (
        <View className={`${S.statusIndicator} ${S.statusColors[status]}`} />
      )}
    </View>
  )
}

// Avatar group for stacked display
export function AvatarGroup({
  avatars,
  max = 3,
  size = 'md',
}: {
  avatars: Array<{ src?: string; name?: string }>
  max?: number
  size?: AvatarSize
}) {
  const visibleAvatars = avatars.slice(0, max)
  const remainingCount = avatars.length - max

  return (
    <View
      className="flex-row"
      accessibilityLabel={`${avatars.length} users`}
    >
      {visibleAvatars.map((avatar, index) => (
        <View
          key={index}
          className={S.groupItem}
          style={{ marginLeft: index > 0 ? -8 : 0, zIndex: max - index }}
        >
          <Avatar {...avatar} size={size} />
        </View>
      ))}

      {remainingCount > 0 && (
        <View
          className={`${S.overflow} ${S.sizes[size]}`}
          style={{ marginLeft: -8 }}
        >
          <Text className={S.overflowText({ size })}>+{remainingCount}</Text>
        </View>
      )}
    </View>
  )
}

// Utility
function getInitials(name?: string): string {
  if (!name) return '?'
  const parts = name.trim().split(' ')
  if (parts.length === 1) {
    return parts[0][0]?.toUpperCase() || '?'
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}
```

## Styles

```tsx
// avatar.styles.ts
import { cva } from 'class-variance-authority'

export const AvatarStyles = {
  container: 'relative rounded-full overflow-hidden bg-gray-200',

  sizes: {
    xs: 'w-6 h-6',
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20',
  },

  image: 'w-full h-full',

  fallback: 'items-center justify-center bg-primary',

  initials: cva('font-semibold text-white', {
    variants: {
      size: {
        xs: 'text-[10px]',
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-lg',
        xl: 'text-2xl',
      },
    },
  }),

  statusIndicator: 'absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white',

  statusColors: {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    busy: 'bg-red-500',
    away: 'bg-yellow-500',
  },

  groupItem: 'border-2 border-white rounded-full',

  overflow: 'items-center justify-center rounded-full bg-gray-200 border-2 border-white',

  overflowText: cva('font-semibold text-gray-600', {
    variants: {
      size: {
        xs: 'text-[8px]',
        sm: 'text-[10px]',
        md: 'text-xs',
        lg: 'text-sm',
        xl: 'text-base',
      },
    },
  }),
} as const
```

## Usage

```tsx
// With image
<Avatar src="https://example.com/avatar.jpg" name="John Doe" />

// Fallback to initials
<Avatar name="John Doe" />

// Single letter
<Avatar name="Admin" />

// Sizes
<Avatar name="John" size="xs" />
<Avatar name="John" size="sm" />
<Avatar name="John" size="md" />
<Avatar name="John" size="lg" />
<Avatar name="John" size="xl" />

// With status
<Avatar src={user.avatar} name={user.name} status="online" />
<Avatar name="John" status="busy" />
<Avatar name="John" status="away" />
<Avatar name="John" status="offline" />

// Avatar group
<AvatarGroup
  avatars={[
    { src: 'url1', name: 'Alice' },
    { src: 'url2', name: 'Bob' },
    { name: 'Charlie' },
    { name: 'Diana' },
    { name: 'Eve' },
  ]}
  max={3}
/>

// In list item
<ListItem
  leadingImage={<Avatar src={user.avatar} name={user.name} size="sm" />}
  title={user.name}
  subtitle={user.email}
/>
```

## Accessibility

- `accessibilityRole="image"` for proper semantics
- `accessibilityLabel` includes user name
- Status indicators don't have separate labels (visual only)
