# Spinner / Loading Indicator

Activity indicator for loading states.

## Implementation

```tsx
// spinner.tsx
import { ActivityIndicator, View, ActivityIndicatorProps } from 'react-native'
import { SpinnerStyles as S } from './spinner.styles'

type SpinnerSize = 'sm' | 'md' | 'lg'
type SpinnerVariant = 'primary' | 'white' | 'gray'

type SpinnerProps = {
  size?: SpinnerSize
  variant?: SpinnerVariant
  centered?: boolean
  fullScreen?: boolean
  className?: string
}

const sizeMap: Record<SpinnerSize, ActivityIndicatorProps['size']> = {
  sm: 'small',
  md: 'small',
  lg: 'large',
}

const colorMap: Record<SpinnerVariant, string> = {
  primary: '#007AFF',
  white: '#FFFFFF',
  gray: '#9CA3AF',
}

export function Spinner({
  size = 'md',
  variant = 'primary',
  centered = false,
  fullScreen = false,
  className = '',
}: SpinnerProps) {
  const spinner = (
    <ActivityIndicator
      size={sizeMap[size]}
      color={colorMap[variant]}
      accessibilityLabel="Loading"
    />
  )

  if (fullScreen) {
    return (
      <View
        className={S.fullScreen}
        accessibilityRole="progressbar"
        accessibilityLabel="Loading content"
      >
        {spinner}
      </View>
    )
  }

  if (centered) {
    return (
      <View
        className={`${S.centered} ${className}`}
        accessibilityRole="progressbar"
      >
        {spinner}
      </View>
    )
  }

  return spinner
}

// Loading overlay for modals/cards
export function LoadingOverlay({
  visible,
  message,
}: {
  visible: boolean
  message?: string
}) {
  if (!visible) return null

  return (
    <View
      className={S.overlay}
      accessibilityRole="alert"
      accessibilityLabel={message || 'Loading'}
    >
      <View className={S.overlayContent}>
        <Spinner size="lg" />
        {message && <Text className={S.overlayMessage}>{message}</Text>}
      </View>
    </View>
  )
}
```

## Styles

```tsx
// spinner.styles.ts
export const SpinnerStyles = {
  centered: 'flex-1 items-center justify-center',

  fullScreen: 'flex-1 items-center justify-center bg-white',

  overlay: 'absolute inset-0 bg-black/50 items-center justify-center z-50',

  overlayContent: 'bg-white rounded-xl p-6 items-center gap-4',

  overlayMessage: 'text-base text-foreground font-medium',
} as const
```

## Usage

```tsx
// Inline spinner
<Spinner />

// Sizes
<Spinner size="sm" />
<Spinner size="md" />
<Spinner size="lg" />

// Variants
<Spinner variant="primary" />
<Spinner variant="white" />  // For dark backgrounds
<Spinner variant="gray" />

// Centered in container
<View className="h-48">
  <Spinner centered />
</View>

// Full screen loading
function LoadingScreen() {
  return <Spinner fullScreen />
}

// In button
<Button loading>
  <Spinner variant="white" size="sm" />
  <Text>Submitting...</Text>
</Button>

// Loading state
function DataComponent() {
  const { data, isLoading } = useQuery(...)

  if (isLoading) {
    return <Spinner centered />
  }

  return <DataDisplay data={data} />
}

// With overlay
function Form() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  return (
    <View className="relative">
      <LoadingOverlay visible={isSubmitting} message="Saving..." />
      {/* Form content */}
    </View>
  )
}

// Pull to refresh indicator (handled by RefreshControl)
<FlatList
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  }
/>
```

## Platform Differences

| Platform | Default | Notes |
|----------|---------|-------|
| iOS | Spinner circles | Native UIActivityIndicator |
| Android | Spinning circle | Material design style |

## Accessibility

- `accessibilityLabel="Loading"` for spinner
- `accessibilityRole="progressbar"` for container
- Screen readers announce loading state
- Consider using `accessibilityLiveRegion` for dynamic updates

```tsx
<View
  accessibilityLiveRegion="polite"
  accessibilityRole="progressbar"
  accessibilityLabel={isLoading ? 'Loading content' : 'Content loaded'}
>
  {isLoading ? <Spinner /> : <Content />}
</View>
```
