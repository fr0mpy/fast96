# Button

Pressable button with variants, loading states, and accessibility.

## Implementation

```tsx
// button.tsx
import { Pressable, ActivityIndicator, PressableProps } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { Text } from '@/components/text'
import { ButtonStyles } from './button.styles'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive'
type ButtonSize = 'sm' | 'md' | 'lg'

type ButtonProps = PressableProps & {
  children: React.ReactNode
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  disabled?: boolean
  fullWidth?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  onPress,
  ...props
}: ButtonProps) {
  const scale = useSharedValue(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const handlePressIn = () => {
    scale.value = withSpring(0.97, { damping: 15, stiffness: 400 })
  }

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 400 })
  }

  const isDisabled = disabled || loading

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isDisabled}
      style={animatedStyle}
      className={ButtonStyles.base({
        variant,
        size,
        disabled: isDisabled,
        fullWidth,
      })}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={variant === 'primary' ? '#FFFFFF' : '#000000'}
          size="small"
        />
      ) : (
        <>
          {leftIcon}
          <Text className={ButtonStyles.text({ variant, size })}>{children}</Text>
          {rightIcon}
        </>
      )}
    </AnimatedPressable>
  )
}
```

## Styles

```tsx
// button.styles.ts
import { cva } from 'class-variance-authority'

export const ButtonStyles = {
  base: cva(
    'flex-row items-center justify-center rounded-lg active:opacity-80',
    {
      variants: {
        variant: {
          primary: 'bg-primary',
          secondary: 'bg-secondary',
          outline: 'border-2 border-primary bg-transparent',
          ghost: 'bg-transparent',
          destructive: 'bg-red-500',
        },
        size: {
          sm: 'h-9 px-3 gap-1.5',
          md: 'h-11 px-4 gap-2',
          lg: 'h-14 px-6 gap-2.5',
        },
        disabled: {
          true: 'opacity-50',
        },
        fullWidth: {
          true: 'w-full',
        },
      },
      defaultVariants: {
        variant: 'primary',
        size: 'md',
      },
    }
  ),

  text: cva('font-semibold', {
    variants: {
      variant: {
        primary: 'text-white',
        secondary: 'text-primary',
        outline: 'text-primary',
        ghost: 'text-primary',
        destructive: 'text-white',
      },
      size: {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }),
}
```

## Usage

```tsx
// Basic
<Button onPress={handleSubmit}>Submit</Button>

// Variants
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Delete</Button>

// Sizes
<Button size="sm">Small</Button>
<Button size="md">Medium</Button>
<Button size="lg">Large</Button>

// States
<Button loading>Loading...</Button>
<Button disabled>Disabled</Button>

// Full width
<Button fullWidth>Full Width</Button>

// With icons
<Button leftIcon={<PlusIcon />}>Add Item</Button>
<Button rightIcon={<ChevronRightIcon />}>Next</Button>
```

## Accessibility

```tsx
<Button
  onPress={handleSubmit}
  accessibilityLabel="Submit form"
  accessibilityHint="Submits the current form and navigates to confirmation"
>
  Submit
</Button>
```

- `accessibilityRole="button"` set automatically
- `accessibilityState` reflects disabled and loading
- Minimum touch target of 44px (h-11)
