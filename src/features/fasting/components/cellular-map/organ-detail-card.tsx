/**
 * OrganDetailCard component
 * Displays detailed information about a selected organ
 */

import { useMemo } from 'react'
import { View, Pressable, StyleSheet } from 'react-native'
import { useTranslation } from 'react-i18next'
import Animated, { FadeIn, FadeOut, SlideInDown } from 'react-native-reanimated'
import { Text } from '@/ui/components/primitives/text'
import { Card } from '@/ui/components/display/card'
import { cn } from '@/lib/utils/cn'
import {
  OrganDetailCardStyles as S,
  ActivityCategoryColors,
  CellularMapShadowStyles,
  getActivityLevelInfo,
} from './cellular-map.styles'
import type { OrganDetailCardProps } from './cellular-map.types'

/**
 * Close icon component
 */
function CloseIcon() {
  return (
    <View className="w-5 h-5 items-center justify-center">
      <View className="absolute w-4 h-0.5 bg-muted rotate-45" />
      <View className="absolute w-4 h-0.5 bg-muted -rotate-45" />
    </View>
  )
}

/**
 * Activity progress bar component
 */
function ActivityBar({
  level,
  color,
}: {
  level: number
  color: string
}) {
  const widthPercent = Math.round(level * 100)

  return (
    <View className={S.activityBarBg}>
      <Animated.View
        className={S.activityBarFill}
        style={[
          { width: `${widthPercent}%`, backgroundColor: color },
        ]}
      />
    </View>
  )
}

/**
 * OrganDetailCard component
 * Shows organ name, description, activity level, and current metabolic category
 *
 * @example
 * ```tsx
 * <OrganDetailCard
 *   organ="liver"
 *   activityLevel={0.85}
 *   activityCategory="ketosis"
 *   onClose={() => setSelectedOrgan(null)}
 * />
 * ```
 */
export function OrganDetailCard({
  organ,
  activityLevel,
  activityCategory,
  onClose,
  className,
}: OrganDetailCardProps) {
  const { t } = useTranslation()

  // Get activity level info (label and color)
  const activityInfo = useMemo(
    () => getActivityLevelInfo(activityLevel),
    [activityLevel]
  )

  // Get category colors
  const categoryColors = ActivityCategoryColors[activityCategory]

  // Format activity percentage
  const activityPercent = Math.round(activityLevel * 100)

  return (
    <Animated.View
      entering={SlideInDown.duration(300).springify()}
      exiting={FadeOut.duration(200)}
      className={cn(S.containerShadow, className)}
      style={CellularMapShadowStyles.card}
      accessibilityRole="dialog"
      accessibilityLabel={t('fasting.organDetailDialog', {
        organ: t(`fasting.organs.${organ}.name`),
      })}
    >
      {/* Header */}
      <View className={S.header}>
        <Text className={S.title}>
          {t(`fasting.organs.${organ}.name`)}
        </Text>
        <Pressable
          onPress={onClose}
          className={S.closeButton}
          accessibilityRole="button"
          accessibilityLabel={t('accessibility.close')}
          accessibilityHint={t('accessibility.closesOrganDetail')}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <CloseIcon />
        </Pressable>
      </View>

      {/* Content */}
      <View className={S.content}>
        {/* Description */}
        <Text className={S.description}>
          {t(`fasting.organs.${organ}.description`)}
        </Text>

        {/* Activity level */}
        <View className={S.activityContainer}>
          <ActivityBar level={activityLevel} color={categoryColors.fill} />
          <Text className={S.activityText}>
            {t('fasting.activityLevel', { level: activityPercent })}
          </Text>
        </View>

        {/* Activity level label */}
        <Text className={S.activityLabel}>
          {t(activityInfo.labelKey)}
        </Text>

        {/* Category badge */}
        <View className={cn(S.categoryBadge, categoryColors.background)}>
          <Text className={cn(S.categoryBadgeText, categoryColors.text)}>
            {t(`fasting.activityCategory.${activityCategory}`)}
          </Text>
        </View>
      </View>
    </Animated.View>
  )
}
