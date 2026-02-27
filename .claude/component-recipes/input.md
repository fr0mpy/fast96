# Input / TextInput

Text input with label, error states, and accessibility.

## Implementation

```tsx
// input.tsx
import { forwardRef, useState } from 'react'
import {
  View,
  TextInput as RNTextInput,
  TextInputProps as RNTextInputProps,
  Pressable,
} from 'react-native'
import { Text } from '@/components/text'
import { InputStyles as S } from './input.styles'

type InputProps = RNTextInputProps & {
  label?: string
  error?: string
  hint?: string
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  onRightIconPress?: () => void
}

export const Input = forwardRef<RNTextInput, InputProps>(function Input(
  {
    label,
    error,
    hint,
    leftIcon,
    rightIcon,
    onRightIconPress,
    editable = true,
    ...props
  },
  ref
) {
  const [isFocused, setIsFocused] = useState(false)

  const hasError = Boolean(error)

  return (
    <View className={S.container}>
      {label && (
        <Text className={S.label} accessibilityRole="text">
          {label}
        </Text>
      )}

      <View
        className={S.inputWrapper({
          focused: isFocused,
          error: hasError,
          disabled: !editable,
        })}
      >
        {leftIcon && <View className={S.leftIcon}>{leftIcon}</View>}

        <RNTextInput
          ref={ref}
          className={S.input({ hasLeftIcon: Boolean(leftIcon) })}
          placeholderTextColor="#9CA3AF"
          editable={editable}
          onFocus={(e) => {
            setIsFocused(true)
            props.onFocus?.(e)
          }}
          onBlur={(e) => {
            setIsFocused(false)
            props.onBlur?.(e)
          }}
          accessibilityLabel={label}
          accessibilityState={{
            disabled: !editable,
          }}
          accessibilityHint={hint}
          {...props}
        />

        {rightIcon && (
          <Pressable
            onPress={onRightIconPress}
            className={S.rightIcon}
            accessibilityRole={onRightIconPress ? 'button' : undefined}
          >
            {rightIcon}
          </Pressable>
        )}
      </View>

      {(error || hint) && (
        <Text
          className={S.helperText({ error: hasError })}
          accessibilityLiveRegion={hasError ? 'assertive' : 'polite'}
        >
          {error || hint}
        </Text>
      )}
    </View>
  )
})
```

## Styles

```tsx
// input.styles.ts
import { cva } from 'class-variance-authority'

export const InputStyles = {
  container: 'gap-1.5',

  label: 'text-sm font-medium text-foreground',

  inputWrapper: cva(
    'flex-row items-center h-11 px-3 rounded-lg border bg-white',
    {
      variants: {
        focused: {
          true: 'border-primary',
          false: 'border-gray-300',
        },
        error: {
          true: 'border-red-500',
        },
        disabled: {
          true: 'bg-gray-100 opacity-60',
        },
      },
      defaultVariants: {
        focused: false,
        error: false,
        disabled: false,
      },
    }
  ),

  input: cva('flex-1 text-base text-foreground', {
    variants: {
      hasLeftIcon: {
        true: 'pl-2',
      },
    },
  }),

  leftIcon: 'mr-2',
  rightIcon: 'ml-2 p-1',

  helperText: cva('text-sm', {
    variants: {
      error: {
        true: 'text-red-500',
        false: 'text-gray-500',
      },
    },
  }),
} as const
```

## Usage

```tsx
// Basic
<Input
  label="Email"
  placeholder="Enter your email"
  keyboardType="email-address"
  autoCapitalize="none"
/>

// With error
<Input
  label="Password"
  placeholder="Enter password"
  secureTextEntry
  error="Password must be at least 8 characters"
/>

// With hint
<Input
  label="Username"
  placeholder="Choose a username"
  hint="3-20 characters, letters and numbers only"
/>

// With icons
<Input
  label="Search"
  placeholder="Search..."
  leftIcon={<SearchIcon />}
  rightIcon={<XIcon />}
  onRightIconPress={clearSearch}
/>

// Password with toggle
function PasswordInput() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <Input
      label="Password"
      placeholder="Enter password"
      secureTextEntry={!showPassword}
      rightIcon={showPassword ? <EyeOffIcon /> : <EyeIcon />}
      onRightIconPress={() => setShowPassword(!showPassword)}
    />
  )
}
```

## Keyboard Types

| Type | Use For |
|------|---------|
| `default` | General text |
| `email-address` | Email input |
| `numeric` | Numbers only |
| `phone-pad` | Phone numbers |
| `decimal-pad` | Decimal numbers |
| `url` | URLs |

## Accessibility

- Label associates with input via `accessibilityLabel`
- Error announced via `accessibilityLiveRegion="assertive"`
- Disabled state communicated via `accessibilityState`
- Hint provided via `accessibilityHint`
