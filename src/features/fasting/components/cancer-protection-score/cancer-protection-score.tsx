/**
 * CancerProtectionScore component
 * Displays overall cancer protection score based on fasting-induced mechanisms
 */

import { useMemo } from 'react'
import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Arc } from '@/ui/primitives/arc'
import { cn } from '@/lib/utils/cn'
import {
  calculateProtectionFactors,
  calculateOverallScore,
} from './protection-factors'
import {
  CancerProtectionScoreStyles as S,
  getScoreColor,
  getScoreColorClass,
} from './cancer-protection-score.styles'
import type { CancerProtectionScoreProps } from './cancer-protection-score.types'

/** Default score visualization size in pixels */
const DEFAULT_SIZE = 160

/** Stroke width for the arc */
const STROKE_WIDTH = 12

/**
 * CancerProtectionScore component
 *
 * Visualizes cancer protection mechanisms activated during fasting:
 * - Main arc shows overall protection score (0-100%)
 * - Optional factor breakdown displays individual mechanisms
 * - Color coding indicates protection level (low to optimal)
 *
 * Protection factors include:
 * - IGF-1 suppression (reduces cell proliferation)
 * - Autophagy (removes damaged cells)
 * - Oxidative stress reduction
 * - Enhanced cellular cleanup
 *
 * @example
 * ```tsx
 * <CancerProtectionScore elapsedHours={48} showFactors />
 * ```
 */
export function CancerProtectionScore({
  elapsedHours,
  size = DEFAULT_SIZE,
  showFactors = true,
  className,
  style,
}: CancerProtectionScoreProps) {
  const { t } = useTranslation()

  // Calculate overall score and individual factors
  const overallScore = useMemo(
    () => calculateOverallScore(elapsedHours),
    [elapsedHours]
  )

  const factors = useMemo(
    () => calculateProtectionFactors(elapsedHours),
    [elapsedHours]
  )

  // Get score-based styling
  const scoreColor = getScoreColor(overallScore)
  const scoreColorClass = getScoreColorClass(overallScore)
  const scorePercent = Math.round(overallScore * 100)

  // Build accessibility label
  const accessibilityLabel = t('fasting.protection.accessibilityLabel', {
    score: scorePercent,
  })

  // Create arc segment with score color
  const segments = useMemo(
    () => [
      {
        start: 0,
        end: overallScore,
        color: scoreColor,
        label: t('fasting.protection.overallScore'),
      },
    ],
    [overallScore, scoreColor, t]
  )

  return (
    <View className={cn(S.container, className)} style={style}>
      <Arc
        progress={overallScore}
        segments={segments}
        size={size}
        strokeWidth={STROKE_WIDTH}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={t('fasting.protection.accessibilityHint')}
      >
        <View className={S.centerContent}>
          {/* Overall score percentage */}
          <Text className={cn(S.scoreValue, scoreColorClass)}>
            {scorePercent}%
          </Text>

          {/* Label */}
          <Text className={S.scoreLabel}>
            {t('fasting.protection.protectionScore')}
          </Text>
        </View>
      </Arc>

      {/* Factor breakdown */}
      {showFactors && (
        <View
          className={S.factorsContainer}
          accessibilityRole="list"
          accessibilityLabel={t('fasting.protection.factorListLabel')}
        >
          {factors.map((factor) => (
            <View
              key={factor.id}
              className={S.factorRow}
              accessibilityRole="listitem"
              accessibilityLabel={t('fasting.protection.factorAccessibility', {
                name: t(factor.labelKey),
                value: Math.round(factor.value * 100),
              })}
            >
              {/* Factor label */}
              <Text className={S.factorLabel}>{t(factor.labelKey)}</Text>

              {/* Progress bar */}
              <View className={S.factorBarBg}>
                <View
                  className={S.factorBarFill}
                  style={{
                    width: `${Math.round(factor.value * 100)}%`,
                    backgroundColor: factor.color,
                  }}
                />
              </View>

              {/* Factor percentage */}
              <Text className={S.factorValue}>
                {Math.round(factor.value * 100)}%
              </Text>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}
