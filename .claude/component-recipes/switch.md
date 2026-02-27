# Switch / Toggle

On/off toggle switch with accessibility.

## Implementation

```tsx
// switch.tsx
import { Pressable, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  interpolateColor,
} from 'react-native-reanimated'
import { SwitchStyles as S } from './switch.styles'

type SwitchProps = {
  value: boolean
  onValueChange: (value: boolean) => void
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  label?: string
}

const SPRING_CONFIG = { damping: 15, stiffness: 300 }

export function Switch({
  value,
  onValueChange,
  disabled = false,
  size = 'md',
  label,
}: SwitchProps) {
  const progress = useSharedValue(value ? 1 : 0)

  // Update animation when value changes
  React.useEffect(() => {
    progress.value = withSpring(value ? 1 : 0, SPRING_CONFIG)
  }, [value, progress])

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['#E5E7EB', '#007AFF']
    ),
  }))

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: withSpring(
          progress.value * S.thumbOffset[size],
          SPRING_CONFIG
        ),
      },
    ],
  }))

  const handlePress = () => {
    if (!disabled) {
      onValueChange(!value)
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{
        checked: value,
        disabled,
      }}
      accessibilityLabel={label}
    >
      <Animated.View
        className={S.track({ size, disabled })}
        style={trackStyle}
      >
        <Animated.View className={S.thumb({ size })} style={thumbStyle} />
      </Animated.View>
    </Pressable>
  )
}

// Labeled switch row
export function SwitchRow({
  label,
  description,
  value,
  onValueChange,
  disabled,
}: {
  label: string
  description?: string
  value: boolean
  onValueChange: (value: boolean) => void
  disabled?: boolean
}) {
  return (
    <Pressable
      onPress={() => !disabled && onValueChange(!value)}
      disabled={disabled}
      className={S.row}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      accessibilityLabel={label}
      accessibilityHint={description}
    >
      <View className={S.rowContent}>
        <Text className={S.rowLabel}>{label}</Text>
        {description && <Text className={S.rowDescription}>{description}</Text>}
      </View>
      <Switch value={value} onValueChange={onValueChange} disabled={disabled} />
    </Pressable>
  )
}
```

## Styles

```tsx
// switch.styles.ts
import { cva } from 'class-variance-authority'

export const SwitchStyles = {
  track: cva('rounded-full justify-center', {
    variants: {
      size: {
        sm: 'w-9 h-5 px-0.5',
        md: 'w-12 h-7 px-0.5',
        lg: 'w-14 h-8 px-1',
      },
      disabled: {
        true: 'opacity-50',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }),

  thumb: cva('rounded-full bg-white shadow-sm', {
    variants: {
      size: {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-6 h-6',
      },
    },
  }),

  // Pixel offset for thumb translation
  thumbOffset: {
    sm: 16,
    md: 20,
    lg: 24,
  },

  row: 'flex-row items-center justify-between py-3 px-4 active:bg-gray-50',
  rowContent: 'flex-1 mr-4',
  rowLabel: 'text-base font-medium text-foreground',
  rowDescription: 'text-sm text-gray-500 mt-0.5',
} as const
```

## Usage

```tsx
// Basic switch
const [enabled, setEnabled] = useState(false)

<Switch value={enabled} onValueChange={setEnabled} />

// Sizes
<Switch value={enabled} onValueChange={setEnabled} size="sm" />
<Switch value={enabled} onValueChange={setEnabled} size="md" />
<Switch value={enabled} onValueChange={setEnabled} size="lg" />

// Disabled
<Switch value={enabled} onValueChange={setEnabled} disabled />

// With label (for accessibility)
<Switch
  value={enabled}
  onValueChange={setEnabled}
  label="Enable notifications"
/>

// Settings row pattern
<SwitchRow
  label="Push Notifications"
  description="Receive push notifications for new messages"
  value={pushEnabled}
  onValueChange={setPushEnabled}
/>

// In a settings list
<View>
  <SwitchRow
    label="Dark Mode"
    value={darkMode}
    onValueChange={setDarkMode}
  />
  <SwitchRow
    label="Biometric Login"
    description="Use Face ID or fingerprint to log in"
    value={biometric}
    onValueChange={setBiometric}
  />
  <SwitchRow
    label="Marketing Emails"
    value={marketing}
    onValueChange={setMarking}
  />
</View>
```

## Alternative: Native Switch

```tsx
import { Switch as RNSwitch } from 'react-native'

<RNSwitch
  value={enabled}
  onValueChange={setEnabled}
  trackColor={{ false: '#E5E7EB', true: '#007AFF' }}
  thumbColor="#FFFFFF"
  ios_backgroundColor="#E5E7EB"
/>
```

## Accessibility

- `accessibilityRole="switch"` for proper semantics
- `accessibilityState.checked` reflects current state
- `accessibilityLabel` describes what the switch controls
- Tappable area includes full row when using SwitchRow
