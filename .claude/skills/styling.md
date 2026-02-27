# Styling System (React Native)

## Overview

This project uses **NativeWind v4** (Tailwind CSS for React Native) for styling. Components follow a **zero-inline-styles** pattern.

## Core Principles

1. **No inline styles** - All styles in `*.styles.ts` files
2. **No hardcoded colors** - Use theme tokens
3. **Text in Text** - All text must be wrapped in `<Text>`
4. **Pressable for touch** - Use `Pressable`, not TouchableOpacity

## Component Structure

```
components/ui/button/
├── button.tsx          # Component logic
├── button.styles.ts    # Style definitions
├── types.ts            # TypeScript interfaces
└── index.ts            # Exports
```

## Style File Pattern

```tsx
// button.styles.ts
export const ButtonStyles = {
  base: 'flex-row items-center justify-center rounded-xl',

  variants: {
    primary: 'bg-primary active:bg-primary/90',
    secondary: 'bg-secondary active:bg-secondary/90',
    ghost: 'bg-transparent active:bg-muted/10',
    destructive: 'bg-destructive active:bg-destructive/90',
  },

  sizes: {
    sm: 'h-10 px-3 gap-1.5',
    md: 'h-12 px-4 gap-2',     // 48px - WCAG touch target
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

## Component Usage

```tsx
// button.tsx
import { Pressable, Text, ActivityIndicator } from 'react-native'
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
  accessibilityLabel,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      className={cn(
        S.base,
        S.variants[variant],
        S.sizes[size],
        (disabled || loading) && S.disabled,
        className
      )}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: disabled || loading }}
      {...props}
    >
      {loading && <ActivityIndicator size="small" color="currentColor" />}
      <Text className={S.text[variant]}>{children}</Text>
    </Pressable>
  )
}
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

## Text Component

**Never use raw text strings outside `<Text>`.**

```tsx
// NEVER - causes crash
<View>Hello World</View>

// ALWAYS - wrap in Text
<View>
  <Text>Hello World</Text>
</View>
```

### Text Variants

```tsx
// text.styles.ts
export const TextStyles = {
  variants: {
    h1: 'text-4xl font-bold text-foreground',
    h2: 'text-3xl font-bold text-foreground',
    h3: 'text-2xl font-semibold text-foreground',
    h4: 'text-xl font-semibold text-foreground',
    body1: 'text-base text-foreground',
    body2: 'text-sm text-foreground',
    caption: 'text-xs text-muted',
    label: 'text-sm font-medium text-foreground',
  },
} as const

// Usage
<Text className={TextStyles.variants.h1}>Title</Text>
<Text className={TextStyles.variants.body2}>Description</Text>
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

// Usage
<View className={cn(CardStyles.base, CardStyles.shadow)}>
```

## Responsive Patterns

```tsx
import { useWindowDimensions } from 'react-native'

function ResponsiveGrid({ children }) {
  const { width } = useWindowDimensions()
  const isTablet = width >= 768

  return (
    <View className={cn(
      'flex-row flex-wrap',
      isTablet ? 'gap-4' : 'gap-2'
    )}>
      {children}
    </View>
  )
}
```

## Press States

```tsx
// NativeWind active: prefix
<Pressable className="bg-primary active:bg-primary/80">

// Or style function
<Pressable
  className={S.base}
  style={({ pressed }) => [
    pressed && { opacity: 0.7 }
  ]}
>
```

## Common Patterns

### Cards
```tsx
<View className="bg-background rounded-xl p-4 shadow-md">
```

### List Items
```tsx
<Pressable className="flex-row items-center p-4 border-b border-border active:bg-muted/10">
```

### Inputs
```tsx
<TextInput className="h-12 px-4 bg-muted/10 rounded-lg text-foreground placeholder:text-muted" />
```

### Badges
```tsx
<View className="px-2 py-1 rounded-full bg-primary">
  <Text className="text-xs font-medium text-primary-foreground">New</Text>
</View>
```

## What NOT to Do

```tsx
// NEVER - inline style objects
<View style={{ padding: 16, marginTop: 24 }}>

// NEVER - inline className strings
<Pressable className="flex-row items-center px-4 py-3 bg-primary rounded-lg">

// NEVER - hardcoded colors
<View style={{ backgroundColor: '#00af66' }}>

// NEVER - TouchableOpacity (deprecated pattern)
<TouchableOpacity>

// NEVER - text outside Text
<View>Some text</View>
```

## Do

```tsx
// ALWAYS - import styles
import { CardStyles as S } from './card.styles'
<View className={cn(S.base, S.shadow)}>

// ALWAYS - use Pressable
<Pressable className={S.base}>

// ALWAYS - wrap text
<Text className={S.title}>{title}</Text>

// ALWAYS - use theme tokens
<View className="bg-primary">
```
