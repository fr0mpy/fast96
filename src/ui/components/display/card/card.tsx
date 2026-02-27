import { View, StyleSheet, Platform } from 'react-native'
import { Text } from '../../primitives/text'
import { CardStyles as S, CardNeuShadowStyles } from './card.styles'
import type {
  CardProps,
  CardHeaderProps,
  CardTitleProps,
  CardDescriptionProps,
  CardContentProps,
  CardFooterProps,
} from './card.types'

/**
 * Card root component
 */
function CardRoot({
  variant = 'default',
  className = '',
  style,
  children,
  ...props
}: CardProps) {
  const isNeu = variant.startsWith('neu-')

  const classes = [S.container, S.variants[variant], className]
    .filter(Boolean)
    .join(' ')

  // Apply platform-specific shadows for neumorphic variants
  const combinedStyle = [
    isNeu && Platform.OS === 'ios' && styles[variant === 'neu-pressed' ? 'neuPressed' : 'neuRaised'],
    style,
  ]

  return (
    <View className={classes} style={combinedStyle} {...props}>
      {children}
    </View>
  )
}

/**
 * Card header section
 */
function CardHeader({ className = '', children, ...props }: CardHeaderProps) {
  const classes = [S.header, className].filter(Boolean).join(' ')
  return (
    <View className={classes} {...props}>
      {children}
    </View>
  )
}

/**
 * Card title text
 */
function CardTitle({ className = '', children }: CardTitleProps) {
  const classes = [S.title, className].filter(Boolean).join(' ')
  return <Text className={classes}>{children}</Text>
}

/**
 * Card description text
 */
function CardDescription({ className = '', children }: CardDescriptionProps) {
  const classes = [S.description, className].filter(Boolean).join(' ')
  return <Text className={classes}>{children}</Text>
}

/**
 * Card content section
 */
function CardContent({ className = '', children, ...props }: CardContentProps) {
  const classes = [S.content, className].filter(Boolean).join(' ')
  return (
    <View className={classes} {...props}>
      {children}
    </View>
  )
}

/**
 * Card footer section
 */
function CardFooter({ className = '', children, ...props }: CardFooterProps) {
  const classes = [S.footer, className].filter(Boolean).join(' ')
  return (
    <View className={classes} {...props}>
      {children}
    </View>
  )
}

// Platform-specific styles
const styles = StyleSheet.create({
  neuRaised: CardNeuShadowStyles.raised,
  neuPressed: CardNeuShadowStyles.pressed,
})

/**
 * Compound Card component with subcomponents
 *
 * @example
 * ```tsx
 * <Card variant="neu-raised">
 *   <Card.Header>
 *     <Card.Title>Card Title</Card.Title>
 *     <Card.Description>Card description</Card.Description>
 *   </Card.Header>
 *   <Card.Content>
 *     <Text>Card content goes here</Text>
 *   </Card.Content>
 *   <Card.Footer>
 *     <Button>Action</Button>
 *   </Card.Footer>
 * </Card>
 * ```
 */
export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Content: CardContent,
  Footer: CardFooter,
})

// Named exports for direct imports
export { CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
