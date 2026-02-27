/**
 * MetabolicGauge component
 * Displays insulin or ketone levels as a compact gauge
 */

import { useMemo } from 'react'
import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Arc } from '@/ui/primitives/arc'
import { cn } from '@/lib/utils/cn'
import { useMetabolicState } from '../../hooks/useMetabolicState'
import { FASTING_COLORS } from '../../constants/fasting.constants'
import { MetabolicGaugeStyles as S } from './metabolic-gauge.styles'
import type { MetabolicGaugeProps, MetabolicGaugeType } from './metabolic-gauge.types'

/** Default gauge size in pixels */
const DEFAULT_SIZE = 120

/** Stroke width for the gauge arc */
const STROKE_WIDTH = 8

/**
 * Gets the display color for insulin gauge based on level
 * High insulin = red, low insulin = green
 */
function getInsulinColor(level: number): string {
  if (level > 0.6) return FASTING_COLORS.insulin.high
  if (level > 0.3) return '#F59E0B' // Amber
  return FASTING_COLORS.insulin.low
}

/**
 * Gets the display color for ketone gauge based on level
 * Low ketones = gray, optimal = green, high = teal
 */
function getKetoneColor(level: number): string {
  if (level < 0.5) return FASTING_COLORS.ketone.low
  if (level < 2.0) return FASTING_COLORS.ketone.optimal
  return FASTING_COLORS.ketone.high
}

/**
 * Gets the value color class based on type and level
 */
function getValueColorClass(type: MetabolicGaugeType, level: number): string {
  if (type === 'insulin') {
    if (level > 0.6) return S.valueColors.insulin.high
    if (level > 0.3) return S.valueColors.insulin.medium
    return S.valueColors.insulin.low
  }
  // Ketone
  if (level < 0.5) return S.valueColors.ketone.low
  if (level < 2.0) return S.valueColors.ketone.medium
  return S.valueColors.ketone.high
}

/**
 * MetabolicGauge component
 *
 * Compact gauge displaying either insulin or ketone levels:
 * - Insulin: Shows 100% when fed, decreasing over time (red to green)
 * - Ketone: Shows 0 when fed, increasing over time (gray to teal)
 *
 * @example
 * ```tsx
 * <View className="flex-row gap-4">
 *   <MetabolicGauge type="insulin" elapsedHours={16} />
 *   <MetabolicGauge type="ketone" elapsedHours={16} />
 * </View>
 * ```
 */
export function MetabolicGauge({
  type,
  elapsedHours,
  size = DEFAULT_SIZE,
  className,
  style,
}: MetabolicGaugeProps) {
  const { t } = useTranslation()
  const metabolicState = useMetabolicState(elapsedHours)

  // Get the appropriate value and formatting based on type
  const gaugeData = useMemo(() => {
    if (type === 'insulin') {
      const level = metabolicState.insulinLevel
      return {
        progress: level, // 1.0 at start, decreases
        color: getInsulinColor(level),
        displayValue: Math.round(level * 100),
        unit: '%',
        label: t('fasting.metabolic.insulin'),
        colorClass: getValueColorClass(type, level),
      }
    }

    // Ketone type
    const level = metabolicState.ketoneLevel
    // Normalize ketone level to 0-1 for progress (max ~4 mmol/L)
    const normalizedProgress = Math.min(level / 4.0, 1)
    return {
      progress: normalizedProgress,
      color: getKetoneColor(level),
      displayValue: level.toFixed(1),
      unit: t('fasting.metabolic.mmolL'),
      label: t('fasting.metabolic.ketones'),
      colorClass: getValueColorClass(type, level),
    }
  }, [type, metabolicState, t])

  // Build accessibility label
  const accessibilityLabel =
    type === 'insulin'
      ? t('fasting.metabolic.insulinAccessibility', {
          level: gaugeData.displayValue,
        })
      : t('fasting.metabolic.ketoneAccessibility', {
          level: gaugeData.displayValue,
        })

  return (
    <View className={cn(S.container, className)} style={style}>
      <Arc
        progress={gaugeData.progress}
        size={size}
        strokeWidth={STROKE_WIDTH}
        accessibilityLabel={accessibilityLabel}
      >
        <View className={S.centerContent}>
          {/* Value display */}
          <Text className={cn(S.value, gaugeData.colorClass)}>
            {gaugeData.displayValue}
          </Text>

          {/* Unit */}
          <Text className={S.unit}>{gaugeData.unit}</Text>

          {/* Label */}
          <Text className={S.label}>{gaugeData.label}</Text>
        </View>
      </Arc>
    </View>
  )
}
