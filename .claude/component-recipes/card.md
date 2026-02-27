# Card

Container with elevation, padding, and optional pressable behavior.

## Implementation

```tsx
// card.tsx
import { View, Pressable, PressableProps, ViewProps, Platform } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { CardStyles as S } from './card.styles'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

type CardVariant = 'elevated' | 'outlined' | 'filled'

type CardProps = ViewProps & {
  variant?: CardVariant
  pressable?: boolean
  onPress?: PressableProps['onPress']
  children: React.ReactNode
}

export function Card({
  variant = 'elevated',
  pressable = false,
  onPress,
  children,
  className = '',
  ...props
}: CardProps) {
  const scale = useSharedValue(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const handlePressIn = () => {
    if (pressable) {
      scale.value = withSpring(0.98, { damping: 15 })
    }
  }

  const handlePressOut = () => {
    if (pressable) {
      scale.value = withSpring(1, { damping: 15 })
    }
  }

  const cardClassName = `${S.base} ${S.variants[variant]} ${className}`

  if (pressable && onPress) {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={animatedStyle}
        className={cardClassName}
        accessibilityRole="button"
        {...props}
      >
        {children}
      </AnimatedPressable>
    )
  }

  return (
    <View className={cardClassName} {...props}>
      {children}
    </View>
  )
}

// Sub-components
export function CardHeader({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <View className={`${S.header} ${className}`}>{children}</View>
}

export function CardContent({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <View className={`${S.content} ${className}`}>{children}</View>
}

export function CardFooter({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <View className={`${S.footer} ${className}`}>{children}</View>
}
```

## Styles

```tsx
// card.styles.ts
import { Platform, StyleSheet } from 'react-native'

export const CardStyles = {
  base: 'rounded-xl overflow-hidden',

  variants: {
    elevated: Platform.select({
      ios: 'bg-white shadow-md',
      android: 'bg-white elevation-4',
    }) ?? 'bg-white shadow-md',

    outlined: 'bg-white border border-gray-200',

    filled: 'bg-gray-100',
  },

  header: 'px-4 pt-4 pb-2',
  content: 'px-4 py-2',
  footer: 'px-4 pt-2 pb-4 flex-row justify-end gap-2',
} as const

// For platform-specific shadows if needed
export const cardShadow = StyleSheet.create({
  elevated: Platform.select({
    ios: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 8,
    },
    android: {
      elevation: 4,
    },
  }) ?? {},
})
```

## Usage

```tsx
// Basic elevated card
<Card>
  <CardContent>
    <Text>Card content here</Text>
  </CardContent>
</Card>

// Outlined variant
<Card variant="outlined">
  <CardContent>
    <Text>Outlined card</Text>
  </CardContent>
</Card>

// With header and footer
<Card>
  <CardHeader>
    <Text className="text-lg font-bold">Card Title</Text>
    <Text className="text-gray-500">Subtitle</Text>
  </CardHeader>
  <CardContent>
    <Text>Main content of the card goes here.</Text>
  </CardContent>
  <CardFooter>
    <Button variant="ghost">Cancel</Button>
    <Button>Confirm</Button>
  </CardFooter>
</Card>

// Pressable card
<Card pressable onPress={handleCardPress}>
  <CardContent>
    <Text>Tap me!</Text>
  </CardContent>
</Card>

// In a list
{items.map((item) => (
  <Card key={item.id} className="mb-4">
    <CardContent>
      <Text className="font-semibold">{item.title}</Text>
      <Text className="text-gray-500">{item.description}</Text>
    </CardContent>
  </Card>
))}
```

## Compound Pattern

```tsx
// Re-export as compound
import { Card as CardBase, CardHeader, CardContent, CardFooter } from './card'

export const Card = Object.assign(CardBase, {
  Header: CardHeader,
  Content: CardContent,
  Footer: CardFooter,
})

// Usage
<Card>
  <Card.Header>
    <Text>Title</Text>
  </Card.Header>
  <Card.Content>
    <Text>Content</Text>
  </Card.Content>
  <Card.Footer>
    <Button>Action</Button>
  </Card.Footer>
</Card>
```

## Accessibility

```tsx
<Card
  pressable
  onPress={handlePress}
  accessibilityLabel="User profile card"
  accessibilityHint="Opens user profile details"
>
  {/* ... */}
</Card>
```
