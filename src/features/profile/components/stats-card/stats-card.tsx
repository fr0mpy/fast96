/**
 * StatsCard component
 * Displays fasting statistics in a card layout
 */

import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Card } from '@/ui/components/display/card'
import { cn } from '@/lib/utils/cn'
import { StatsCardStyles as S } from './stats-card.styles'
import type { StatsCardProps } from './types'

/**
 * Individual stat display
 */
function StatItem({
  value,
  label,
  suffix,
}: {
  value: number | string
  label: string
  suffix?: string
}) {
  return (
    <View className={S.statItem} accessibilityLabel={`${label}: ${value}${suffix ?? ''}`}>
      <Text className={S.statValue}>
        {value}
        {suffix && <Text className="text-lg text-muted">{suffix}</Text>}
      </Text>
      <Text className={S.statLabel}>{label}</Text>
    </View>
  )
}

/**
 * StatsCard component
 *
 * Displays fasting statistics in a grid layout within a neumorphic card.
 *
 * @example
 * ```tsx
 * const stats = useFastingStats()
 * <StatsCard stats={stats} />
 * ```
 */
export function StatsCard({ stats, className }: StatsCardProps) {
  const { t } = useTranslation()

  if (stats.totalFasts === 0) {
    return (
      <Card variant="neu-raised" className={cn(S.container, className)}>
        <Card.Header>
          <Card.Title>{t('profile.stats.title')}</Card.Title>
        </Card.Header>
        <Card.Content>
          <View className={S.emptyState}>
            <Text className={S.emptyText}>{t('profile.stats.noFastsYet')}</Text>
          </View>
        </Card.Content>
      </Card>
    )
  }

  return (
    <Card
      variant="neu-raised"
      className={cn(S.container, className)}
      accessibilityRole="summary"
      accessibilityLabel={t('profile.stats.title')}
    >
      <Card.Header>
        <Card.Title>{t('profile.stats.title')}</Card.Title>
      </Card.Header>
      <Card.Content>
        <View className={S.grid}>
          <StatItem
            value={stats.totalFasts}
            label={t('profile.stats.totalFasts')}
          />
          <StatItem
            value={stats.longestFastHours}
            label={t('profile.stats.longestFast')}
            suffix={t('profile.stats.hours')}
          />
          <StatItem
            value={stats.currentStreak}
            label={t('profile.stats.currentStreak')}
            suffix={` ${t('profile.stats.days')}`}
          />
          <StatItem
            value={Math.round(stats.totalHours)}
            label={t('profile.stats.totalHours')}
            suffix={t('profile.stats.hours')}
          />
        </View>
      </Card.Content>
    </Card>
  )
}
