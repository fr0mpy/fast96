import { Text as RNText } from 'react-native'
import { TextStyles as S } from './text.styles'
import type { TextProps, HeadingProps } from './text.types'

/**
 * Text component with typography variants
 *
 * @example
 * ```tsx
 * <Text variant="h1">Heading</Text>
 * <Text variant="body" color="muted">Body text</Text>
 * <Text variant="caption" align="center">Caption</Text>
 * ```
 */
export function Text({
  variant = 'body',
  weight,
  color = 'default',
  align,
  className = '',
  children,
  ...props
}: TextProps) {
  // Map heading variants to appropriate accessibility role
  const accessibilityRole = variant.startsWith('h') ? 'header' : 'text'

  const classes = [
    S.base,
    S.variants[variant],
    S.colors[color],
    weight ? S.weights[weight] : '',
    align ? S.alignments[align] : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <RNText className={classes} accessibilityRole={accessibilityRole} {...props}>
      {children}
    </RNText>
  )
}

/**
 * Heading shorthand component
 *
 * @example
 * ```tsx
 * <Heading level={1}>Page Title</Heading>
 * <Heading level={2}>Section Title</Heading>
 * ```
 */
export function Heading({ level = 1, children, ...props }: HeadingProps) {
  const variant = `h${level}` as TextProps['variant']
  return (
    <Text variant={variant} {...props}>
      {children}
    </Text>
  )
}

/**
 * Paragraph shorthand component
 */
export function Paragraph({
  children,
  ...props
}: Omit<TextProps, 'variant'>) {
  return (
    <Text variant="body" {...props}>
      {children}
    </Text>
  )
}

/**
 * Caption shorthand component
 */
export function Caption({
  children,
  ...props
}: Omit<TextProps, 'variant' | 'color'>) {
  return (
    <Text variant="caption" color="muted" {...props}>
      {children}
    </Text>
  )
}

/**
 * Label shorthand component
 */
export function Label({
  children,
  ...props
}: Omit<TextProps, 'variant' | 'weight'>) {
  return (
    <Text variant="label" weight="medium" {...props}>
      {children}
    </Text>
  )
}
