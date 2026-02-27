# Animation Patterns (React Native)

## Overview

Use **Reanimated 3** for performant animations that run on the UI thread.

## Basic Setup

```tsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from 'react-native-reanimated'
```

## Shared Values

```tsx
// Create animated values
const opacity = useSharedValue(0)
const scale = useSharedValue(1)
const translateY = useSharedValue(100)

// Update values (triggers animation)
opacity.value = 1
scale.value = withSpring(1.2)
translateY.value = withTiming(0, { duration: 300 })
```

## Animated Styles

```tsx
function FadeInView({ children }) {
  const opacity = useSharedValue(0)

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 500 })
  }, [])

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }))

  return (
    <Animated.View style={animatedStyle}>
      {children}
    </Animated.View>
  )
}
```

## Spring Animations

```tsx
import { withSpring, WithSpringConfig } from 'react-native-reanimated'

// Spring configs
const SPRING_CONFIG: WithSpringConfig = {
  damping: 20,
  stiffness: 300,
  mass: 1,
}

// Usage
scale.value = withSpring(1.2, SPRING_CONFIG)
```

## Timing Animations

```tsx
import { withTiming, Easing } from 'react-native-reanimated'

// With easing
opacity.value = withTiming(1, {
  duration: 300,
  easing: Easing.bezier(0.25, 0.1, 0.25, 1),
})
```

## Press Animation Pattern

```tsx
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated'
import { Pressable } from 'react-native'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

function AnimatedButton({ children, onPress, ...props }) {
  const scale = useSharedValue(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  return (
    <AnimatedPressable
      style={animatedStyle}
      onPressIn={() => {
        scale.value = withSpring(0.95)
      }}
      onPressOut={() => {
        scale.value = withSpring(1)
      }}
      onPress={onPress}
      {...props}
    >
      {children}
    </AnimatedPressable>
  )
}
```

## Gesture Handler Integration

```tsx
import { Gesture, GestureDetector } from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated'

function DraggableCard() {
  const translateX = useSharedValue(0)
  const translateY = useSharedValue(0)

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      translateX.value = event.translationX
      translateY.value = event.translationY
    })
    .onEnd(() => {
      translateX.value = withSpring(0)
      translateY.value = withSpring(0)
    })

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }))

  return (
    <GestureDetector gesture={gesture}>
      <Animated.View style={animatedStyle}>
        <CardContent />
      </Animated.View>
    </GestureDetector>
  )
}
```

## Sequence Animations

```tsx
import { withSequence, withDelay } from 'react-native-reanimated'

// Bounce effect
scale.value = withSequence(
  withTiming(1.2, { duration: 100 }),
  withTiming(0.9, { duration: 100 }),
  withSpring(1)
)

// Delayed start
opacity.value = withDelay(500, withTiming(1))
```

## Layout Animations

```tsx
import Animated, { FadeIn, FadeOut, Layout } from 'react-native-reanimated'

function AnimatedList({ items }) {
  return (
    <View>
      {items.map((item) => (
        <Animated.View
          key={item.id}
          entering={FadeIn.duration(300)}
          exiting={FadeOut.duration(200)}
          layout={Layout.springify()}
        >
          <ListItem item={item} />
        </Animated.View>
      ))}
    </View>
  )
}
```

## Entering/Exiting Animations

```tsx
import {
  FadeIn,
  FadeOut,
  SlideInRight,
  SlideOutLeft,
  ZoomIn,
} from 'react-native-reanimated'

// Fade
<Animated.View entering={FadeIn} exiting={FadeOut}>

// Slide
<Animated.View
  entering={SlideInRight.duration(300)}
  exiting={SlideOutLeft.duration(200)}
>

// Zoom
<Animated.View entering={ZoomIn.springify()}>

// Custom entering
<Animated.View
  entering={FadeIn.delay(200).springify()}
>
```

## Interpolation

```tsx
import { interpolate, Extrapolation } from 'react-native-reanimated'

const animatedStyle = useAnimatedStyle(() => {
  const opacity = interpolate(
    scrollY.value,
    [0, 100],
    [1, 0],
    Extrapolation.CLAMP
  )

  const scale = interpolate(
    scrollY.value,
    [0, 100],
    [1, 0.8],
    Extrapolation.CLAMP
  )

  return {
    opacity,
    transform: [{ scale }],
  }
})
```

## Scroll Animations

```tsx
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated'

function AnimatedScrollView({ children }) {
  const scrollY = useSharedValue(0)

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y
    },
  })

  const headerStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 100], [1, 0]),
    transform: [
      { translateY: interpolate(scrollY.value, [0, 100], [0, -50]) },
    ],
  }))

  return (
    <>
      <Animated.View style={headerStyle}>
        <Header />
      </Animated.View>
      <Animated.ScrollView onScroll={scrollHandler}>
        {children}
      </Animated.ScrollView>
    </>
  )
}
```

## Common Animation Configs

```tsx
// src/constants/animations.ts
export const SPRING = {
  default: { damping: 20, stiffness: 300 },
  bouncy: { damping: 10, stiffness: 400 },
  gentle: { damping: 30, stiffness: 200 },
  snappy: { damping: 20, stiffness: 500 },
} as const

export const TIMING = {
  fast: 150,
  normal: 250,
  slow: 400,
} as const
```

## Performance Tips

1. **Use worklets** for complex calculations
2. **Avoid `runOnJS`** in performance-critical animations
3. **Use `useAnimatedStyle`** instead of inline styles
4. **Prefer springs** over timing for natural feel
5. **Use layout animations** for list reordering
