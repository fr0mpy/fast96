# Swipeable Row

Swipe-to-reveal actions for list items (delete, archive, etc.).

## Dependencies

```bash
npx expo install react-native-gesture-handler react-native-reanimated
```

## Implementation

```tsx
// swipeable-row.tsx
import { View, Pressable, StyleSheet } from 'react-native'
import { GestureDetector, Gesture } from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  runOnJS,
  interpolate,
  Extrapolation,
} from 'react-native-reanimated'
import { Text } from '@/components/text'

type SwipeAction = {
  key: string
  label: string
  icon?: React.ReactNode
  backgroundColor: string
  onPress: () => void
}

type SwipeableRowProps = {
  children: React.ReactNode
  leftActions?: SwipeAction[]
  rightActions?: SwipeAction[]
  actionWidth?: number
  threshold?: number
}

const SPRING_CONFIG = { damping: 20, stiffness: 200 }

export function SwipeableRow({
  children,
  leftActions = [],
  rightActions = [],
  actionWidth = 80,
  threshold = 0.4,
}: SwipeableRowProps) {
  const translateX = useSharedValue(0)
  const contextX = useSharedValue(0)

  const leftActionsWidth = leftActions.length * actionWidth
  const rightActionsWidth = rightActions.length * actionWidth

  const panGesture = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value
    })
    .onUpdate((event) => {
      const newValue = contextX.value + event.translationX
      // Clamp within bounds
      translateX.value = Math.max(
        -rightActionsWidth,
        Math.min(leftActionsWidth, newValue)
      )
    })
    .onEnd((event) => {
      const velocity = event.velocityX

      // Determine final position based on position and velocity
      if (translateX.value > leftActionsWidth * threshold || velocity > 500) {
        translateX.value = withSpring(leftActionsWidth, SPRING_CONFIG)
      } else if (translateX.value < -rightActionsWidth * threshold || velocity < -500) {
        translateX.value = withSpring(-rightActionsWidth, SPRING_CONFIG)
      } else {
        translateX.value = withSpring(0, SPRING_CONFIG)
      }
    })

  const contentStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }))

  const leftActionsStyle = useAnimatedStyle(() => ({
    width: interpolate(
      translateX.value,
      [0, leftActionsWidth],
      [0, leftActionsWidth],
      Extrapolation.CLAMP
    ),
  }))

  const rightActionsStyle = useAnimatedStyle(() => ({
    width: interpolate(
      translateX.value,
      [-rightActionsWidth, 0],
      [rightActionsWidth, 0],
      Extrapolation.CLAMP
    ),
  }))

  const close = () => {
    translateX.value = withSpring(0, SPRING_CONFIG)
  }

  const handleAction = (action: SwipeAction) => {
    close()
    action.onPress()
  }

  return (
    <View className="relative overflow-hidden">
      {/* Left actions */}
      {leftActions.length > 0 && (
        <Animated.View
          style={[styles.actionsContainer, styles.leftActions, leftActionsStyle]}
        >
          {leftActions.map((action) => (
            <Pressable
              key={action.key}
              onPress={() => handleAction(action)}
              style={[styles.action, { backgroundColor: action.backgroundColor }]}
              accessibilityRole="button"
              accessibilityLabel={action.label}
            >
              {action.icon}
              <Text className="text-white text-xs font-medium mt-1">
                {action.label}
              </Text>
            </Pressable>
          ))}
        </Animated.View>
      )}

      {/* Right actions */}
      {rightActions.length > 0 && (
        <Animated.View
          style={[styles.actionsContainer, styles.rightActions, rightActionsStyle]}
        >
          {rightActions.map((action) => (
            <Pressable
              key={action.key}
              onPress={() => handleAction(action)}
              style={[styles.action, { backgroundColor: action.backgroundColor }]}
              accessibilityRole="button"
              accessibilityLabel={action.label}
            >
              {action.icon}
              <Text className="text-white text-xs font-medium mt-1">
                {action.label}
              </Text>
            </Pressable>
          ))}
        </Animated.View>
      )}

      {/* Content */}
      <GestureDetector gesture={panGesture}>
        <Animated.View style={contentStyle}>{children}</Animated.View>
      </GestureDetector>
    </View>
  )
}

const styles = StyleSheet.create({
  actionsContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    flexDirection: 'row',
  },
  leftActions: {
    left: 0,
  },
  rightActions: {
    right: 0,
  },
  action: {
    width: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
```

## Usage

```tsx
// Basic delete action
<SwipeableRow
  rightActions={[
    {
      key: 'delete',
      label: 'Delete',
      icon: <TrashIcon className="w-6 h-6 text-white" />,
      backgroundColor: '#EF4444',
      onPress: () => deleteItem(item.id),
    },
  ]}
>
  <ListItem title={item.title} subtitle={item.description} />
</SwipeableRow>

// Multiple right actions
<SwipeableRow
  rightActions={[
    {
      key: 'archive',
      label: 'Archive',
      icon: <ArchiveIcon className="w-6 h-6 text-white" />,
      backgroundColor: '#6B7280',
      onPress: () => archiveItem(item.id),
    },
    {
      key: 'delete',
      label: 'Delete',
      icon: <TrashIcon className="w-6 h-6 text-white" />,
      backgroundColor: '#EF4444',
      onPress: () => deleteItem(item.id),
    },
  ]}
>
  <ListItem title={item.title} />
</SwipeableRow>

// Left and right actions
<SwipeableRow
  leftActions={[
    {
      key: 'star',
      label: 'Star',
      icon: <StarIcon className="w-6 h-6 text-white" />,
      backgroundColor: '#F59E0B',
      onPress: () => starItem(item.id),
    },
  ]}
  rightActions={[
    {
      key: 'delete',
      label: 'Delete',
      icon: <TrashIcon className="w-6 h-6 text-white" />,
      backgroundColor: '#EF4444',
      onPress: () => deleteItem(item.id),
    },
  ]}
>
  <EmailListItem email={email} />
</SwipeableRow>

// In FlatList
<FlatList
  data={items}
  renderItem={({ item }) => (
    <SwipeableRow
      rightActions={[
        {
          key: 'delete',
          label: 'Delete',
          icon: <TrashIcon className="w-6 h-6 text-white" />,
          backgroundColor: '#EF4444',
          onPress: () => deleteItem(item.id),
        },
      ]}
    >
      <ListItem
        title={item.title}
        subtitle={item.subtitle}
        onPress={() => openItem(item)}
      />
    </SwipeableRow>
  )}
  keyExtractor={(item) => item.id}
/>
```

## Accessibility

- Actions have `accessibilityRole="button"`
- Action labels describe the action
- Swipe gesture is platform standard
- Consider adding VoiceOver custom actions
