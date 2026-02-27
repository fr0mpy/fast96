# Floating Action Button (FAB)

Primary action button floating above content.

## Implementation

```tsx
// floating-action-button.tsx
import { Pressable, View, StyleSheet } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/text'
import { PlusIcon, XIcon } from '@/components/icons'
import { FABStyles as S } from './floating-action-button.styles'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

type FABSize = 'sm' | 'md' | 'lg'

type FloatingActionButtonProps = {
  onPress: () => void
  icon?: React.ReactNode
  label?: string
  size?: FABSize
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center'
  extended?: boolean
  disabled?: boolean
}

export function FloatingActionButton({
  onPress,
  icon = <PlusIcon className="w-6 h-6 text-white" />,
  label,
  size = 'md',
  position = 'bottom-right',
  extended = false,
  disabled = false,
}: FloatingActionButtonProps) {
  const insets = useSafeAreaInsets()
  const scale = useSharedValue(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const handlePressIn = () => {
    scale.value = withSpring(0.92, { damping: 15 })
  }

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15 })
  }

  const positionStyle = {
    bottom: insets.bottom + 16,
    ...(position === 'bottom-right' && { right: 16 }),
    ...(position === 'bottom-left' && { left: 16 }),
    ...(position === 'bottom-center' && { left: '50%', marginLeft: -28 }),
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[styles.fab, positionStyle, animatedStyle]}
      className={S.button({ size, extended, disabled })}
      accessibilityRole="button"
      accessibilityLabel={label || 'Add'}
    >
      {icon}
      {extended && label && (
        <Text className={S.label}>{label}</Text>
      )}
    </AnimatedPressable>
  )
}

// Expandable FAB with multiple actions
type FABAction = {
  key: string
  icon: React.ReactNode
  label: string
  onPress: () => void
}

export function ExpandableFAB({
  actions,
  mainIcon = <PlusIcon className="w-6 h-6 text-white" />,
  closeIcon = <XIcon className="w-6 h-6 text-white" />,
}: {
  actions: FABAction[]
  mainIcon?: React.ReactNode
  closeIcon?: React.ReactNode
}) {
  const insets = useSafeAreaInsets()
  const [isOpen, setIsOpen] = useState(false)
  const rotation = useSharedValue(0)

  const toggleOpen = () => {
    setIsOpen(!isOpen)
    rotation.value = withSpring(isOpen ? 0 : 1)
  }

  const mainButtonStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(rotation.value, [0, 1], [0, 45])}deg` }],
  }))

  return (
    <View style={[styles.fabContainer, { bottom: insets.bottom + 16 }]}>
      {/* Action buttons */}
      {isOpen && (
        <View className={S.actionsContainer}>
          {actions.map((action, index) => (
            <Animated.View
              key={action.key}
              entering={FadeIn.delay(index * 50)}
              exiting={FadeOut}
              className={S.actionRow}
            >
              <View className={S.actionLabel}>
                <Text className="text-sm text-white">{action.label}</Text>
              </View>
              <Pressable
                onPress={() => {
                  action.onPress()
                  setIsOpen(false)
                }}
                className={S.actionButton}
                accessibilityLabel={action.label}
              >
                {action.icon}
              </Pressable>
            </Animated.View>
          ))}
        </View>
      )}

      {/* Main FAB */}
      <Pressable
        onPress={toggleOpen}
        className={S.mainButton}
        accessibilityLabel={isOpen ? 'Close menu' : 'Open menu'}
        accessibilityState={{ expanded: isOpen }}
      >
        <Animated.View style={mainButtonStyle}>
          {isOpen ? closeIcon : mainIcon}
        </Animated.View>
      </Pressable>

      {/* Backdrop */}
      {isOpen && (
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={() => setIsOpen(false)}
          accessibilityLabel="Close menu"
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  fabContainer: {
    position: 'absolute',
    right: 16,
    alignItems: 'flex-end',
  },
})
```

## Styles

```tsx
// floating-action-button.styles.ts
import { cva } from 'class-variance-authority'

export const FABStyles = {
  button: cva(
    'items-center justify-center rounded-full bg-primary active:bg-primary/90',
    {
      variants: {
        size: {
          sm: 'w-12 h-12',
          md: 'w-14 h-14',
          lg: 'w-16 h-16',
        },
        extended: {
          true: 'flex-row px-6 rounded-full',
        },
        disabled: {
          true: 'opacity-50',
        },
      },
      compoundVariants: [
        { extended: true, size: 'md', className: 'h-14 w-auto' },
      ],
      defaultVariants: {
        size: 'md',
        extended: false,
        disabled: false,
      },
    }
  ),

  label: 'text-white font-semibold ml-2',

  actionsContainer: 'mb-4 gap-3',

  actionRow: 'flex-row items-center justify-end',

  actionLabel: 'bg-gray-800 px-3 py-1.5 rounded-lg mr-3',

  actionButton: 'w-12 h-12 rounded-full bg-white items-center justify-center shadow-lg',

  mainButton: 'w-14 h-14 rounded-full bg-primary items-center justify-center shadow-lg',
} as const
```

## Usage

```tsx
// Basic FAB
<FloatingActionButton
  onPress={handleAdd}
  icon={<PlusIcon className="w-6 h-6 text-white" />}
/>

// Extended FAB with label
<FloatingActionButton
  onPress={handleCompose}
  icon={<EditIcon className="w-5 h-5 text-white" />}
  label="Compose"
  extended
/>

// Different positions
<FloatingActionButton position="bottom-left" onPress={handleAdd} />
<FloatingActionButton position="bottom-center" onPress={handleAdd} />

// Sizes
<FloatingActionButton size="sm" onPress={handleAdd} />
<FloatingActionButton size="lg" onPress={handleAdd} />

// Expandable with actions
<ExpandableFAB
  actions={[
    {
      key: 'photo',
      icon: <CameraIcon className="w-5 h-5 text-primary" />,
      label: 'Take Photo',
      onPress: takePhoto,
    },
    {
      key: 'gallery',
      icon: <ImageIcon className="w-5 h-5 text-primary" />,
      label: 'Choose from Gallery',
      onPress: pickImage,
    },
    {
      key: 'document',
      icon: <FileIcon className="w-5 h-5 text-primary" />,
      label: 'Upload Document',
      onPress: pickDocument,
    },
  ]}
/>
```

## Accessibility

- `accessibilityRole="button"` on FAB
- `accessibilityLabel` describes the action
- Expandable FAB has `accessibilityState.expanded`
- Actions are properly labeled
