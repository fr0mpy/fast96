# Text

Typography component with variants and semantic HTML mapping.

## Implementation

```tsx
// text.tsx
import { Text as RNText, TextProps as RNTextProps } from 'react-native'
import { TextStyles as S } from './text.styles'

type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'body'
  | 'body-sm'
  | 'caption'
  | 'label'
  | 'overline'

type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold'

type TextProps = RNTextProps & {
  variant?: TextVariant
  weight?: TextWeight
  color?: 'default' | 'muted' | 'primary' | 'error' | 'success'
  align?: 'left' | 'center' | 'right'
  className?: string
  children: React.ReactNode
}

export function Text({
  variant = 'body',
  weight,
  color = 'default',
  align,
  className = '',
  children,
  ...props
}: TextProps) {
  // Map variants to appropriate accessibility roles
  const accessibilityRole = variant.startsWith('h') ? 'header' : 'text'

  return (
    <RNText
      className={`${S.base} ${S.variants[variant]} ${S.colors[color]} ${
        weight ? S.weights[weight] : ''
      } ${align ? S.alignments[align] : ''} ${className}`}
      accessibilityRole={accessibilityRole}
      {...props}
    >
      {children}
    </RNText>
  )
}

// Shorthand components
export function Heading({
  level = 1,
  children,
  ...props
}: Omit<TextProps, 'variant'> & { level?: 1 | 2 | 3 | 4 }) {
  const variant = `h${level}` as TextVariant
  return (
    <Text variant={variant} {...props}>
      {children}
    </Text>
  )
}

export function Paragraph({ children, ...props }: Omit<TextProps, 'variant'>) {
  return (
    <Text variant="body" {...props}>
      {children}
    </Text>
  )
}

export function Caption({ children, ...props }: Omit<TextProps, 'variant'>) {
  return (
    <Text variant="caption" color="muted" {...props}>
      {children}
    </Text>
  )
}

export function Label({ children, ...props }: Omit<TextProps, 'variant'>) {
  return (
    <Text variant="label" weight="medium" {...props}>
      {children}
    </Text>
  )
}
```

## Styles

```tsx
// text.styles.ts
export const TextStyles = {
  base: 'text-foreground',

  variants: {
    h1: 'text-4xl font-bold leading-tight',
    h2: 'text-3xl font-bold leading-tight',
    h3: 'text-2xl font-semibold leading-snug',
    h4: 'text-xl font-semibold leading-snug',
    body: 'text-base leading-relaxed',
    'body-sm': 'text-sm leading-relaxed',
    caption: 'text-xs leading-normal',
    label: 'text-sm leading-normal',
    overline: 'text-xs uppercase tracking-wider',
  },

  colors: {
    default: 'text-foreground',
    muted: 'text-gray-500',
    primary: 'text-primary',
    error: 'text-red-500',
    success: 'text-green-500',
  },

  weights: {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  },

  alignments: {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  },
} as const
```

## Usage

```tsx
// Headings
<Text variant="h1">Page Title</Text>
<Text variant="h2">Section Title</Text>
<Text variant="h3">Subsection</Text>
<Text variant="h4">Card Title</Text>

// Shorthand heading component
<Heading level={1}>Page Title</Heading>
<Heading level={2}>Section Title</Heading>

// Body text
<Text>Regular body text with default styling.</Text>
<Text variant="body-sm">Smaller body text for secondary content.</Text>

// Paragraph component
<Paragraph>
  This is a paragraph of text. It uses the body variant
  and has appropriate line height for readability.
</Paragraph>

// Captions and labels
<Caption>Posted 2 hours ago</Caption>
<Label>Email Address</Label>

// Colors
<Text color="muted">Secondary text</Text>
<Text color="primary">Primary colored text</Text>
<Text color="error">Error message</Text>
<Text color="success">Success message</Text>

// Weights
<Text weight="normal">Normal weight</Text>
<Text weight="medium">Medium weight</Text>
<Text weight="semibold">Semibold weight</Text>
<Text weight="bold">Bold weight</Text>

// Alignment
<Text align="center">Centered text</Text>
<Text align="right">Right aligned</Text>

// Combinations
<Text variant="h2" align="center">
  Centered Heading
</Text>

<Text variant="body" color="muted" weight="medium">
  Medium weight muted text
</Text>

// Overline (category labels)
<Text variant="overline" color="primary">
  Featured Article
</Text>

// With numberOfLines
<Text variant="body" numberOfLines={2}>
  This is a long piece of text that will be truncated
  after two lines with an ellipsis at the end.
</Text>
```

## Font Setup

```tsx
// App.tsx or app/_layout.tsx
import { useFonts } from 'expo-font'

export default function App() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-Medium': require('./assets/fonts/Inter-Medium.ttf'),
    'Inter-SemiBold': require('./assets/fonts/Inter-SemiBold.ttf'),
    'Inter-Bold': require('./assets/fonts/Inter-Bold.ttf'),
  })

  if (!fontsLoaded) return null

  return <App />
}
```

## Accessibility

- Headings use `accessibilityRole="header"`
- Body text uses `accessibilityRole="text"`
- Text scales with system accessibility settings
- Sufficient color contrast maintained
