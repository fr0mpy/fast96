import type { ViewProps } from 'react-native'

export type CardVariant = 'default' | 'outline' | 'neu-raised' | 'neu-flat' | 'neu-pressed'

export interface CardProps extends ViewProps {
  /** Visual variant */
  variant?: CardVariant
  /** Additional className */
  className?: string
  /** Children */
  children?: React.ReactNode
}

export interface CardHeaderProps extends ViewProps {
  /** Additional className */
  className?: string
  /** Children */
  children?: React.ReactNode
}

export interface CardTitleProps {
  /** Additional className */
  className?: string
  /** Children */
  children: React.ReactNode
}

export interface CardDescriptionProps {
  /** Additional className */
  className?: string
  /** Children */
  children: React.ReactNode
}

export interface CardContentProps extends ViewProps {
  /** Additional className */
  className?: string
  /** Children */
  children?: React.ReactNode
}

export interface CardFooterProps extends ViewProps {
  /** Additional className */
  className?: string
  /** Children */
  children?: React.ReactNode
}
