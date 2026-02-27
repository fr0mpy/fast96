# Checkbox

Selectable checkbox with label and accessibility.

## Implementation

```tsx
// checkbox.tsx
import { Pressable, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  interpolateColor,
} from 'react-native-reanimated'
import { CheckIcon } from '@/components/icons'
import { Text } from '@/components/text'
import { CheckboxStyles as S } from './checkbox.styles'

type CheckboxProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
  error?: string
}

export function Checkbox({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
  error,
}: CheckboxProps) {
  const progress = useSharedValue(checked ? 1 : 0)

  React.useEffect(() => {
    progress.value = withSpring(checked ? 1 : 0, {
      damping: 15,
      stiffness: 300,
    })
  }, [checked, progress])

  const boxStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      ['transparent', '#007AFF']
    ),
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [error ? '#EF4444' : '#D1D5DB', '#007AFF']
    ),
  }))

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: progress.value }],
    opacity: progress.value,
  }))

  const handlePress = () => {
    if (!disabled) {
      onCheckedChange(!checked)
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      className={S.container({ disabled })}
      accessibilityRole="checkbox"
      accessibilityState={{
        checked,
        disabled,
      }}
      accessibilityLabel={label}
      accessibilityHint={description}
    >
      <Animated.View className={S.box} style={boxStyle}>
        <Animated.View style={checkStyle}>
          <CheckIcon className="w-4 h-4 text-white" />
        </Animated.View>
      </Animated.View>

      {(label || description) && (
        <View className={S.content}>
          {label && <Text className={S.label}>{label}</Text>}
          {description && <Text className={S.description}>{description}</Text>}
        </View>
      )}
    </Pressable>
  )
}

// Checkbox group for multiple selections
export function CheckboxGroup({
  options,
  value,
  onChange,
  label,
}: {
  options: Array<{ value: string; label: string; description?: string }>
  value: string[]
  onChange: (value: string[]) => void
  label?: string
}) {
  const handleChange = (optionValue: string, checked: boolean) => {
    if (checked) {
      onChange([...value, optionValue])
    } else {
      onChange(value.filter((v) => v !== optionValue))
    }
  }

  return (
    <View
      accessibilityRole="group"
      accessibilityLabel={label}
    >
      {label && <Text className={S.groupLabel}>{label}</Text>}
      <View className={S.groupOptions}>
        {options.map((option) => (
          <Checkbox
            key={option.value}
            checked={value.includes(option.value)}
            onCheckedChange={(checked) => handleChange(option.value, checked)}
            label={option.label}
            description={option.description}
          />
        ))}
      </View>
    </View>
  )
}
```

## Styles

```tsx
// checkbox.styles.ts
import { cva } from 'class-variance-authority'

export const CheckboxStyles = {
  container: cva('flex-row items-start py-2', {
    variants: {
      disabled: {
        true: 'opacity-50',
      },
    },
  }),

  box: 'w-6 h-6 rounded-md border-2 items-center justify-center',

  content: 'flex-1 ml-3',

  label: 'text-base font-medium text-foreground',

  description: 'text-sm text-gray-500 mt-0.5',

  groupLabel: 'text-sm font-medium text-gray-700 mb-2',

  groupOptions: 'gap-1',
} as const
```

## Usage

```tsx
// Basic checkbox
const [agreed, setAgreed] = useState(false)

<Checkbox
  checked={agreed}
  onCheckedChange={setAgreed}
  label="I agree to the terms and conditions"
/>

// With description
<Checkbox
  checked={newsletter}
  onCheckedChange={setNewsletter}
  label="Subscribe to newsletter"
  description="Get weekly updates about new features"
/>

// Disabled
<Checkbox
  checked={true}
  onCheckedChange={() => {}}
  label="Premium feature"
  description="Upgrade to enable"
  disabled
/>

// With error
<Checkbox
  checked={accepted}
  onCheckedChange={setAccepted}
  label="Accept privacy policy"
  error={!accepted ? "You must accept to continue" : undefined}
/>

// Checkbox group
<CheckboxGroup
  label="Notification preferences"
  options={[
    { value: 'email', label: 'Email', description: 'Receive email notifications' },
    { value: 'push', label: 'Push', description: 'Receive push notifications' },
    { value: 'sms', label: 'SMS', description: 'Receive text messages' },
  ]}
  value={notifications}
  onChange={setNotifications}
/>

// In form
<View className="gap-4">
  <Checkbox
    checked={terms}
    onCheckedChange={setTerms}
    label="I agree to the Terms of Service"
  />
  <Checkbox
    checked={privacy}
    onCheckedChange={setPrivacy}
    label="I agree to the Privacy Policy"
  />
  <Checkbox
    checked={marketing}
    onCheckedChange={setMarketing}
    label="Send me marketing emails"
    description="You can unsubscribe at any time"
  />
</View>
```

## Accessibility

- `accessibilityRole="checkbox"` for proper semantics
- `accessibilityState.checked` indicates state
- `accessibilityLabel` from label prop
- `accessibilityHint` from description prop
- Touch target is full row for easier interaction
