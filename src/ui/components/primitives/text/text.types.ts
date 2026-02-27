import type { TextProps as RNTextProps } from 'react-native'

export type TextVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'body'
  | 'body-sm'
  | 'body-lg'
  | 'caption'
  | 'label'
  | 'overline'

export type TextWeight = 'normal' | 'medium' | 'semibold' | 'bold'

export type TextColor =
  | 'default'
  | 'muted'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'

export type TextAlign = 'left' | 'center' | 'right'

export interface TextProps extends RNTextProps {
  /** Typography variant */
  variant?: TextVariant
  /** Font weight override */
  weight?: TextWeight
  /** Text color */
  color?: TextColor
  /** Text alignment */
  align?: TextAlign
  /** Additional className */
  className?: string
  /** Children */
  children: React.ReactNode
}

export interface HeadingProps extends Omit<TextProps, 'variant'> {
  /** Heading level (1-6) */
  level?: 1 | 2 | 3 | 4 | 5 | 6
}
