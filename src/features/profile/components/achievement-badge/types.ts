/**
 * AchievementBadge types
 */

import type { AchievementStatus } from '../../hooks/use-achievements'

export interface AchievementBadgeProps {
  /** Achievement status data */
  status: AchievementStatus
}

export interface AchievementsListProps {
  /** List of achievement statuses */
  achievements: AchievementStatus[]
  /** Additional class names */
  className?: string
}
