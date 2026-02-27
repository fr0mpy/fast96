# Component Architecture (React Native)

## Directory Structure

Components use a co-located pattern:

```
src/components/
└── ui/
    └── button/
        ├── button.tsx        # Component logic
        ├── button.styles.ts  # NativeWind/StyleSheet styles
        ├── types.ts          # TypeScript interfaces
        └── index.ts          # Barrel exports
```

## Styling with NativeWind

**Components MUST NOT contain inline style objects or hardcoded Tailwind strings.**

```tsx
// NEVER - inline styles
<Pressable style={{ flex: 1, padding: 16 }}>

// NEVER - inline className strings in component
<Pressable className="flex-1 p-4 bg-primary rounded-lg">

// ALWAYS - import from styles.ts
import { ButtonStyles } from './button.styles'
<Pressable className={ButtonStyles.base}>
```

## Style File Pattern

```tsx
// button.styles.ts
export const ButtonStyles = {
  base: 'flex-row items-center justify-center rounded-xl',
  variants: {
    primary: 'bg-primary active:bg-primary/90',
    secondary: 'bg-secondary active:bg-secondary/90',
    ghost: 'bg-transparent active:bg-muted/20',
    destructive: 'bg-destructive active:bg-destructive/90',
  },
  sizes: {
    sm: 'h-10 px-3 gap-1.5',
    md: 'h-12 px-4 gap-2',    // 48px - touch target compliant
    lg: 'h-14 px-6 gap-2.5',
  },
  text: {
    primary: 'text-primary-foreground font-medium',
    secondary: 'text-secondary-foreground font-medium',
    ghost: 'text-foreground font-medium',
    destructive: 'text-destructive-foreground font-medium',
  },
  disabled: 'opacity-50',
} as const
```

## Component Implementation

```tsx
// button.tsx
import { Pressable, Text, ActivityIndicator } from 'react-native'
import { useTranslation } from 'react-i18next'
import { cn } from '@/utils/cn'
import { ButtonStyles as S } from './button.styles'
import type { ButtonProps } from './types'

export function Button({
  variant = 'primary',
  size = 'md',
  disabled,
  loading,
  children,
  className,
  textClassName,
  accessibilityLabel,
  ...props
}: ButtonProps) {
  const { t } = useTranslation()

  return (
    <Pressable
      className={cn(
        S.base,
        S.variants[variant],
        S.sizes[size],
        disabled && S.disabled,
        className
      )}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: disabled || loading }}
      {...props}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color="currentColor"
          accessibilityLabel={t('accessibility.loading')}
        />
      )}
      <Text className={cn(S.text[variant], textClassName)}>
        {children}
      </Text>
    </Pressable>
  )
}
```

## Types File

```tsx
// types.ts
import type { PressableProps } from 'react-native'

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
  className?: string
  textClassName?: string
  accessibilityLabel: string // Required!
}
```

## React Native Primitives

| Use | Instead of (Web) |
|-----|------------------|
| `View` | `div` |
| `Text` | `span`, `p`, `h1`-`h6` |
| `Pressable` | `button` |
| `TextInput` | `input`, `textarea` |
| `Image` | `img` |
| `FlatList` | `ul` with `map()` |
| `ScrollView` | Scrollable `div` |

## Text Component Rule

**All text MUST be wrapped in Text component.**

```tsx
// NEVER - text outside Text
<View>Hello World</View>

// ALWAYS - wrapped in Text
<View>
  <Text>Hello World</Text>
</View>
```

## Press State Feedback

```tsx
// Use Pressable's style function for press states
<Pressable
  className={S.base}
  style={({ pressed }) => [
    pressed && { opacity: 0.7 }
  ]}
>

// Or use NativeWind active: prefix
<Pressable className="bg-primary active:bg-primary/80">
```

## Platform-Specific Styling

```tsx
import { Platform } from 'react-native'

// In styles.ts
export const CardStyles = {
  base: 'bg-background rounded-xl p-4',
  shadow: Platform.select({
    ios: 'shadow-md',
    android: 'elevation-4',
  }),
} as const

// Or conditional in component
<View className={cn(
  S.base,
  Platform.OS === 'ios' && 'shadow-md',
  Platform.OS === 'android' && 'elevation-4'
)}>
```

## Safe Area Handling

```tsx
import { SafeAreaView } from 'react-native-safe-area-context'

// Screen wrapper pattern
export function ScreenWrapper({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      {children}
    </SafeAreaView>
  )
}
```

## Compound Components

```tsx
// Card with compound pattern
export const Card = Object.assign(CardRoot, {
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
</Card>
```

## cn() Utility

```tsx
// utils/cn.ts
import { twMerge } from 'tailwind-merge'
import { clsx, type ClassValue } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## Testing Components

```tsx
// button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react-native'
import { Button } from './button'

describe('Button', () => {
  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    render(
      <Button onPress={onPress} accessibilityLabel="Submit">
        Submit
      </Button>
    )

    fireEvent.press(screen.getByRole('button'))
    expect(onPress).toHaveBeenCalled()
  })

  it('is accessible', () => {
    render(
      <Button accessibilityLabel="Submit form">Submit</Button>
    )

    expect(screen.getByLabelText('Submit form')).toBeTruthy()
  })
})
```
