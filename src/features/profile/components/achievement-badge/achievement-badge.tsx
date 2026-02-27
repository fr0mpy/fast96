/**
 * AchievementBadge component
 * Displays a single achievement badge
 */

import { View, Text, ScrollView } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import { useTheme } from '@/ui/theming'
import { AchievementBadgeStyles as S } from './achievement-badge.styles'
import type { AchievementBadgeProps, AchievementsListProps } from './types'

/**
 * Single achievement badge
 */
export function AchievementBadge({ status }: AchievementBadgeProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()
  const { achievement, unlocked } = status

  const backgroundColor = unlocked ? achievement.color : undefined
  const iconColor = unlocked ? '#FFFFFF' : colors.muted

  return (
    <View
      className={S.container}
      accessibilityLabel={`${t(achievement.titleKey)}, ${unlocked ? t('profile.achievements.unlocked') : t('profile.achievements.locked')}`}
      accessibilityRole="image"
    >
      <View
        className={cn(S.iconContainer, !unlocked && S.iconContainerLocked)}
        style={unlocked ? { backgroundColor } : undefined}
      >
        <Ionicons
          name={achievement.icon as keyof typeof Ionicons.glyphMap}
          size={24}
          color={iconColor}
        />
      </View>
      <Text
        className={cn(S.title, !unlocked && S.titleLocked)}
        numberOfLines={2}
      >
        {t(achievement.titleKey)}
      </Text>
    </View>
  )
}

/**
 * Horizontal list of achievements
 */
export function AchievementsList({ achievements, className }: AchievementsListProps) {
  const { t } = useTranslation()

  return (
    <View className={cn(S.listContainer, className)}>
      <Text className={S.sectionTitle}>{t('profile.achievements.title')}</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
        accessibilityRole="list"
        accessibilityLabel={t('profile.achievements.title')}
      >
        {achievements.map((status) => (
          <AchievementBadge key={status.achievement.id} status={status} />
        ))}
      </ScrollView>
    </View>
  )
}
