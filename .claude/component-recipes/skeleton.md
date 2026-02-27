# Skeleton

Loading placeholder that matches content dimensions.

## Implementation

```tsx
// skeleton.tsx
import { useEffect } from 'react'
import { View, ViewProps } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated'
import { SkeletonStyles as S } from './skeleton.styles'

type SkeletonProps = ViewProps & {
  width?: number | string
  height?: number | string
  radius?: number | 'full'
  className?: string
}

export function Skeleton({
  width = '100%',
  height = 16,
  radius = 4,
  className = '',
  style,
  ...props
}: SkeletonProps) {
  const shimmer = useSharedValue(0)

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1500 }),
      -1,
      false
    )
  }, [shimmer])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.7, 0.3]),
  }))

  const borderRadius = radius === 'full' ? 9999 : radius

  return (
    <Animated.View
      className={`${S.base} ${className}`}
      style={[
        {
          width,
          height,
          borderRadius,
        },
        animatedStyle,
        style,
      ]}
      accessibilityLabel="Loading"
      accessibilityRole="progressbar"
      {...props}
    />
  )
}

// Pre-built skeleton components
export function SkeletonText({
  lines = 1,
  width = '100%',
  className = '',
}: {
  lines?: number
  width?: number | string
  className?: string
}) {
  return (
    <View className={`gap-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          width={i === lines - 1 && lines > 1 ? '75%' : width}
          height={16}
        />
      ))}
    </View>
  )
}

export function SkeletonCircle({
  size = 40,
  className = '',
}: {
  size?: number
  className?: string
}) {
  return (
    <Skeleton
      width={size}
      height={size}
      radius="full"
      className={className}
    />
  )
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <View className={`p-4 gap-3 ${className}`}>
      <View className="flex-row items-center gap-3">
        <SkeletonCircle size={48} />
        <View className="flex-1 gap-2">
          <Skeleton height={14} width="60%" />
          <Skeleton height={12} width="40%" />
        </View>
      </View>
      <SkeletonText lines={3} />
    </View>
  )
}

export function SkeletonListItem({ className = '' }: { className?: string }) {
  return (
    <View className={`flex-row items-center p-4 gap-3 ${className}`}>
      <SkeletonCircle size={40} />
      <View className="flex-1 gap-2">
        <Skeleton height={14} width="70%" />
        <Skeleton height={12} width="50%" />
      </View>
      <Skeleton width={24} height={24} radius={4} />
    </View>
  )
}

export function SkeletonButton({
  width = 100,
  height = 44,
  className = '',
}: {
  width?: number
  height?: number
  className?: string
}) {
  return (
    <Skeleton width={width} height={height} radius={8} className={className} />
  )
}
```

## Styles

```tsx
// skeleton.styles.ts
export const SkeletonStyles = {
  base: 'bg-gray-200',
} as const
```

## Usage

```tsx
// Basic skeleton
<Skeleton width={200} height={20} />

// Full width
<Skeleton width="100%" height={48} />

// Rounded
<Skeleton width={100} height={40} radius={20} />

// Circle (avatar)
<SkeletonCircle size={64} />

// Text lines
<SkeletonText lines={3} />

// Card skeleton
<SkeletonCard />

// List skeleton
<FlatList
  data={isLoading ? Array(5).fill(null) : data}
  renderItem={({ item }) =>
    isLoading ? <SkeletonListItem /> : <ListItem item={item} />
  }
/>

// Page skeleton
function ProfileSkeleton() {
  return (
    <View className="p-4 gap-6">
      {/* Header */}
      <View className="items-center gap-3">
        <SkeletonCircle size={80} />
        <Skeleton width={150} height={24} />
        <Skeleton width={200} height={16} />
      </View>

      {/* Stats */}
      <View className="flex-row justify-around">
        <View className="items-center gap-1">
          <Skeleton width={40} height={24} />
          <Skeleton width={60} height={14} />
        </View>
        <View className="items-center gap-1">
          <Skeleton width={40} height={24} />
          <Skeleton width={60} height={14} />
        </View>
        <View className="items-center gap-1">
          <Skeleton width={40} height={24} />
          <Skeleton width={60} height={14} />
        </View>
      </View>

      {/* Content */}
      <SkeletonText lines={4} />
    </View>
  )
}

// Conditional rendering
function ProfileScreen() {
  const { data, isLoading } = useQuery(...)

  if (isLoading) {
    return <ProfileSkeleton />
  }

  return <ProfileContent data={data} />
}
```

## Best Practices

1. **Match dimensions exactly** - Skeleton should be same size as content to prevent layout shift
2. **Use semantic skeletons** - Create named components like `SkeletonCard`
3. **Keep skeleton simple** - Don't replicate every detail
4. **Consider animation performance** - Reanimated runs on UI thread

## Accessibility

- `accessibilityLabel="Loading"` for screen readers
- `accessibilityRole="progressbar"` indicates loading state
- Animation doesn't affect screen reader users
