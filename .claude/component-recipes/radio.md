# Radio / Radio Group

Single-select radio buttons.

## Implementation

```tsx
// radio.tsx
import { Pressable, View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated'
import { Text } from '@/components/text'
import { RadioStyles as S } from './radio.styles'

type RadioOption = {
  value: string
  label: string
  description?: string
  disabled?: boolean
}

type RadioGroupProps = {
  options: RadioOption[]
  value: string
  onValueChange: (value: string) => void
  label?: string
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
}

export function RadioGroup({
  options,
  value,
  onValueChange,
  label,
  orientation = 'vertical',
  disabled = false,
}: RadioGroupProps) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label}>
      {label && <Text className={S.groupLabel}>{label}</Text>}
      <View className={S.options({ orientation })}>
        {options.map((option) => (
          <RadioItem
            key={option.value}
            option={option}
            selected={value === option.value}
            onSelect={() => onValueChange(option.value)}
            disabled={disabled || option.disabled}
          />
        ))}
      </View>
    </View>
  )
}

function RadioItem({
  option,
  selected,
  onSelect,
  disabled,
}: {
  option: RadioOption
  selected: boolean
  onSelect: () => void
  disabled: boolean
}) {
  const scale = useSharedValue(selected ? 1 : 0)

  React.useEffect(() => {
    scale.value = withSpring(selected ? 1 : 0, {
      damping: 15,
      stiffness: 300,
    })
  }, [selected, scale])

  const innerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: scale.value,
  }))

  return (
    <Pressable
      onPress={onSelect}
      disabled={disabled}
      className={S.item({ disabled })}
      accessibilityRole="radio"
      accessibilityState={{
        checked: selected,
        disabled,
      }}
      accessibilityLabel={option.label}
      accessibilityHint={option.description}
    >
      <View className={S.circle({ selected })}>
        <Animated.View className={S.innerCircle} style={innerStyle} />
      </View>

      <View className={S.content}>
        <Text className={S.label}>{option.label}</Text>
        {option.description && (
          <Text className={S.description}>{option.description}</Text>
        )}
      </View>
    </Pressable>
  )
}

// Simple inline radio for forms
export function RadioSelect({
  options,
  value,
  onValueChange,
}: {
  options: Array<{ value: string; label: string }>
  value: string
  onValueChange: (value: string) => void
}) {
  return (
    <View className={S.selectContainer}>
      {options.map((option) => (
        <Pressable
          key={option.value}
          onPress={() => onValueChange(option.value)}
          className={S.selectItem({ selected: value === option.value })}
          accessibilityRole="radio"
          accessibilityState={{ checked: value === option.value }}
        >
          <Text
            className={S.selectLabel({ selected: value === option.value })}
          >
            {option.label}
          </Text>
        </Pressable>
      ))}
    </View>
  )
}
```

## Styles

```tsx
// radio.styles.ts
import { cva } from 'class-variance-authority'

export const RadioStyles = {
  groupLabel: 'text-sm font-medium text-gray-700 mb-3',

  options: cva('', {
    variants: {
      orientation: {
        vertical: 'gap-2',
        horizontal: 'flex-row gap-4',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  }),

  item: cva('flex-row items-start py-2', {
    variants: {
      disabled: {
        true: 'opacity-50',
      },
    },
  }),

  circle: cva(
    'w-6 h-6 rounded-full border-2 items-center justify-center',
    {
      variants: {
        selected: {
          true: 'border-primary',
          false: 'border-gray-300',
        },
      },
    }
  ),

  innerCircle: 'w-3 h-3 rounded-full bg-primary',

  content: 'flex-1 ml-3',

  label: 'text-base font-medium text-foreground',

  description: 'text-sm text-gray-500 mt-0.5',

  // Inline select styles
  selectContainer: 'flex-row border border-gray-200 rounded-lg overflow-hidden',

  selectItem: cva('flex-1 py-3 items-center', {
    variants: {
      selected: {
        true: 'bg-primary',
        false: 'bg-white',
      },
    },
  }),

  selectLabel: cva('text-sm font-medium', {
    variants: {
      selected: {
        true: 'text-white',
        false: 'text-gray-600',
      },
    },
  }),
} as const
```

## Usage

```tsx
// Basic radio group
const [size, setSize] = useState('md')

<RadioGroup
  label="Select size"
  options={[
    { value: 'sm', label: 'Small' },
    { value: 'md', label: 'Medium' },
    { value: 'lg', label: 'Large' },
  ]}
  value={size}
  onValueChange={setSize}
/>

// With descriptions
<RadioGroup
  label="Shipping method"
  options={[
    {
      value: 'standard',
      label: 'Standard',
      description: '5-7 business days',
    },
    {
      value: 'express',
      label: 'Express',
      description: '2-3 business days',
    },
    {
      value: 'overnight',
      label: 'Overnight',
      description: 'Next business day',
    },
  ]}
  value={shipping}
  onValueChange={setShipping}
/>

// Horizontal layout
<RadioGroup
  options={[
    { value: 'yes', label: 'Yes' },
    { value: 'no', label: 'No' },
  ]}
  value={answer}
  onValueChange={setAnswer}
  orientation="horizontal"
/>

// With disabled option
<RadioGroup
  options={[
    { value: 'free', label: 'Free Plan' },
    { value: 'pro', label: 'Pro Plan' },
    { value: 'enterprise', label: 'Enterprise', disabled: true },
  ]}
  value={plan}
  onValueChange={setPlan}
/>

// Inline segmented select
<RadioSelect
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
  value={timeRange}
  onValueChange={setTimeRange}
/>
```

## Accessibility

- Container has `accessibilityRole="radiogroup"`
- Items have `accessibilityRole="radio"`
- `accessibilityState.checked` indicates selection
- Labels and descriptions are announced
- Only one item can be selected
