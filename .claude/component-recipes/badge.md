# Badge

Small status indicator or count badge.

## Implementation

```tsx
// badge.tsx
import { View } from 'react-native'
import { Text } from '@/components/text'
import { BadgeStyles as S } from './badge.styles'

type BadgeVariant = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'outline'
type BadgeSize = 'sm' | 'md' | 'lg'

type BadgeProps = {
  children?: React.ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  count?: number
  maxCount?: number
  className?: string
}

export function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  count,
  maxCount = 99,
  className = '',
}: BadgeProps) {
  // Count badge
  if (typeof count === 'number') {
    if (count === 0) return null

    const displayCount = count > maxCount ? `${maxCount}+` : String(count)

    return (
      <View
        className={`${S.base} ${S.variants[variant]} ${S.countSizes[size]} ${className}`}
        accessibilityLabel={`${count} notifications`}
      >
        <Text className={S.countText({ size, variant })}>{displayCount}</Text>
      </View>
    )
  }

  // Dot badge
  if (dot) {
    return (
      <View
        className={`${S.dot} ${S.variants[variant]} ${className}`}
        accessibilityLabel="New"
      />
    )
  }

  // Text badge
  return (
    <View
      className={`${S.base} ${S.variants[variant]} ${S.sizes[size]} ${className}`}
    >
      <Text className={S.text({ size, variant })}>{children}</Text>
    </View>
  )
}

// Badge wrapper for positioning on other elements
export function BadgeWrapper({
  children,
  badge,
  position = 'top-right',
}: {
  children: React.ReactNode
  badge: React.ReactNode
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
}) {
  return (
    <View className="relative">
      {children}
      <View className={S.positions[position]}>{badge}</View>
    </View>
  )
}
```

## Styles

```tsx
// badge.styles.ts
import { cva } from 'class-variance-authority'

export const BadgeStyles = {
  base: 'rounded-full items-center justify-center',

  variants: {
    default: 'bg-gray-100',
    primary: 'bg-primary',
    secondary: 'bg-secondary',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    error: 'bg-red-500',
    outline: 'bg-transparent border border-gray-300',
  },

  sizes: {
    sm: 'px-1.5 py-0.5',
    md: 'px-2 py-0.5',
    lg: 'px-2.5 py-1',
  },

  countSizes: {
    sm: 'min-w-[18px] h-[18px] px-1',
    md: 'min-w-[22px] h-[22px] px-1.5',
    lg: 'min-w-[26px] h-[26px] px-2',
  },

  dot: 'w-2.5 h-2.5 rounded-full',

  text: cva('font-medium', {
    variants: {
      size: {
        sm: 'text-xs',
        md: 'text-xs',
        lg: 'text-sm',
      },
      variant: {
        default: 'text-gray-700',
        primary: 'text-white',
        secondary: 'text-primary',
        success: 'text-white',
        warning: 'text-black',
        error: 'text-white',
        outline: 'text-gray-700',
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'default',
    },
  }),

  countText: cva('font-bold text-center', {
    variants: {
      size: {
        sm: 'text-[10px]',
        md: 'text-xs',
        lg: 'text-sm',
      },
      variant: {
        default: 'text-gray-700',
        primary: 'text-white',
        secondary: 'text-primary',
        success: 'text-white',
        warning: 'text-black',
        error: 'text-white',
        outline: 'text-gray-700',
      },
    },
  }),

  positions: {
    'top-right': 'absolute -top-1 -right-1',
    'top-left': 'absolute -top-1 -left-1',
    'bottom-right': 'absolute -bottom-1 -right-1',
    'bottom-left': 'absolute -bottom-1 -left-1',
  },
} as const
```

## Usage

```tsx
// Text badges
<Badge>New</Badge>
<Badge variant="primary">Featured</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="warning">Pending</Badge>
<Badge variant="error">Error</Badge>

// Sizes
<Badge size="sm">Small</Badge>
<Badge size="md">Medium</Badge>
<Badge size="lg">Large</Badge>

// Count badges
<Badge count={5} variant="error" />
<Badge count={99} variant="primary" />
<Badge count={150} maxCount={99} variant="error" /> // Shows "99+"

// Dot indicator
<Badge dot variant="error" />

// On avatar (notification badge)
<BadgeWrapper
  badge={<Badge count={3} variant="error" />}
  position="top-right"
>
  <Avatar src={user.avatar} />
</BadgeWrapper>

// On tab icon
<BadgeWrapper
  badge={<Badge dot variant="error" />}
  position="top-right"
>
  <NotificationsIcon />
</BadgeWrapper>

// Status indicator
<View className="flex-row items-center gap-2">
  <Badge variant="success">Active</Badge>
  <Text>Server Status</Text>
</View>
```

## Accessibility

- Count badges announce count via `accessibilityLabel`
- Dot badges announce "New"
- Text badges read their content
- Screen readers understand badge context from parent
