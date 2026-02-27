/**
 * Achievement definitions
 * Milestones users can unlock through fasting
 */

export interface Achievement {
  /** Unique achievement ID */
  id: string
  /** Translation key for title */
  titleKey: string
  /** Translation key for description */
  descriptionKey: string
  /** Minimum hours required to unlock */
  requiredHours: number
  /** Icon name from Ionicons */
  icon: string
  /** Achievement color */
  color: string
}

/**
 * All available achievements
 */
export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-16h',
    titleKey: 'profile.achievements.first16h',
    descriptionKey: 'profile.achievements.first16hDesc',
    requiredHours: 16,
    icon: 'timer-outline',
    color: '#3B82F6', // blue
  },
  {
    id: 'first-24h',
    titleKey: 'profile.achievements.first24h',
    descriptionKey: 'profile.achievements.first24hDesc',
    requiredHours: 24,
    icon: 'sunny-outline',
    color: '#22C55E', // green
  },
  {
    id: 'first-48h',
    titleKey: 'profile.achievements.first48h',
    descriptionKey: 'profile.achievements.first48hDesc',
    requiredHours: 48,
    icon: 'leaf-outline',
    color: '#EAB308', // yellow
  },
  {
    id: 'first-72h',
    titleKey: 'profile.achievements.first72h',
    descriptionKey: 'profile.achievements.first72hDesc',
    requiredHours: 72,
    icon: 'sparkles-outline',
    color: '#A855F7', // purple
  },
  {
    id: 'first-96h',
    titleKey: 'profile.achievements.first96h',
    descriptionKey: 'profile.achievements.first96hDesc',
    requiredHours: 96,
    icon: 'trophy-outline',
    color: '#F97316', // orange
  },
] as const
