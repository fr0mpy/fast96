/**
 * StatsCard types
 */

import type { FastingStats } from '../../hooks/use-fasting-stats'

export interface StatsCardProps {
  /** Fasting statistics to display */
  stats: FastingStats
  /** Additional class names */
  className?: string
}
