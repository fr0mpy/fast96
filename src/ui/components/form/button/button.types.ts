import type { PressableProps } from 'react-native'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'neu-raised'   // Neumorphic raised
  | 'neu-flat'     // Neumorphic flat

export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  /** Button content */
  children: React.ReactNode
  /** Visual variant */
  variant?: ButtonVariant
  /** Size preset */
  size?: ButtonSize
  /** Loading state */
  loading?: boolean
  /** Disabled state */
  disabled?: boolean
  /** Icon to display before text */
  leftIcon?: React.ReactNode
  /** Icon to display after text */
  rightIcon?: React.ReactNode
  /** Full width button */
  fullWidth?: boolean
  /** Additional className */
  className?: string
}
