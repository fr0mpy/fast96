/**
 * LearnMoreSection types
 */

export interface LearnMoreItem {
  /** Unique ID */
  id: string
  /** Translation key for title */
  titleKey: string
  /** Translation key for description */
  descriptionKey: string
  /** Icon name from Ionicons */
  icon: string
}

export interface LearnMoreSectionProps {
  /** Press handler */
  onItemPress: (id: string) => void
  /** Additional class names */
  className?: string
}
