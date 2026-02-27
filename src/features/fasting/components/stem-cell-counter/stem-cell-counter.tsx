/**
 * StemCellCounter component
 * Displays stem cell regeneration status based on fasting duration
 */

import { useMemo } from 'react'
import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import Animated, {
  useSharedValue,
  useAnimatedReaction,
  withTiming,
  useAnimatedProps,
  Easing,
} from 'react-native-reanimated'
import { Arc } from '@/ui/primitives/arc'
import { cn } from '@/lib/utils/cn'
import {
  StemCellCounterStyles as S,
  StemCellColors,
} from './stem-cell-counter.styles'
import type {
  StemCellCounterProps,
  StemCellData,
  StemCellState,
} from './stem-cell-counter.types'

/** Default counter size in pixels */
const DEFAULT_SIZE = 140

/** Stroke width for the arc */
const STROKE_WIDTH = 10

/**
 * Calculates stem cell regeneration data based on elapsed fasting hours
 *
 * Regeneration phases:
 * - 0-48h: Dormant - IGF-1 suppression begins, no regeneration yet
 * - 48-72h: Activating - IGF-1 low enough to trigger activation
 * - 72h+: Active - Full stem cell regeneration in progress
 *
 * @param hours - Elapsed fasting hours
 * @returns StemCellData with state, progress, IGF-1 level, and score
 */
function getStemCellData(hours: number): StemCellData {
  // Dormant phase: 0-48 hours
  if (hours < 48) {
    return {
      state: 'dormant',
      progress: hours / 48,
      igf1Level: 1 - (hours / 48) * 0.5, // IGF-1 starts dropping
      regenerationScore: 0,
    }
  }

  // Activating phase: 48-72 hours
  if (hours < 72) {
    return {
      state: 'activating',
      progress: (hours - 48) / 24,
      igf1Level: 0.5 - ((hours - 48) / 24) * 0.3, // IGF-1 continues to drop
      regenerationScore: Math.round(((hours - 48) / 24) * 50), // 0-50 score
    }
  }

  // Active phase: 72+ hours
  const extraHours = Math.min(hours - 72, 24) // Cap at 96 hours total
  return {
    state: 'active',
    progress: 1,
    igf1Level: Math.max(0.2 - (extraHours / 24) * 0.1, 0.1), // Minimum 10%
    regenerationScore: Math.round(50 + (extraHours / 24) * 50), // 50-100 score
  }
}

/**
 * Gets the arc color based on stem cell state
 */
function getStateColor(state: StemCellState): string {
  return StemCellColors[state]
}

/**
 * Gets the text color class based on stem cell state
 */
function getStateTextClass(state: StemCellState): string {
  return S.states[state].text
}

/**
 * StemCellCounter component
 *
 * Visualizes stem cell regeneration status during extended fasting:
 * - Arc progress shows progression through current state
 * - Center displays regeneration score (0-100)
 * - State label indicates current regeneration phase
 * - IGF-1 indicator shows suppression level (lower is better)
 *
 * @example
 * ```tsx
 * <StemCellCounter elapsedHours={60} />
 * ```
 */
export function StemCellCounter({
  elapsedHours,
  size = DEFAULT_SIZE,
  className,
  style,
}: StemCellCounterProps) {
  const { t } = useTranslation()

  // Calculate stem cell data
  const stemCellData = useMemo(
    () => getStemCellData(elapsedHours),
    [elapsedHours]
  )

  // Animated value for smooth score transitions
  const animatedScore = useSharedValue(0)

  useAnimatedReaction(
    () => stemCellData.regenerationScore,
    (score) => {
      animatedScore.value = withTiming(score, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    },
    [stemCellData.regenerationScore]
  )

  // Get state-specific styling
  const stateColor = getStateColor(stemCellData.state)
  const stateTextClass = getStateTextClass(stemCellData.state)

  // Build accessibility label
  const accessibilityLabel = t('fasting.stemCell.accessibilityLabel', {
    state: t(`fasting.stemCell.states.${stemCellData.state}`),
    score: stemCellData.regenerationScore,
    igf1: Math.round(stemCellData.igf1Level * 100),
  })

  // Create arc segment for colored progress
  const segments = useMemo(
    () => [
      {
        start: 0,
        end: stemCellData.progress,
        color: stateColor,
        label: t(`fasting.stemCell.states.${stemCellData.state}`),
      },
    ],
    [stemCellData.progress, stemCellData.state, stateColor, t]
  )

  return (
    <View className={cn(S.container, className)} style={style}>
      <Arc
        progress={stemCellData.progress}
        segments={segments}
        size={size}
        strokeWidth={STROKE_WIDTH}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={t('fasting.stemCell.accessibilityHint')}
      >
        <View className={S.centerContent}>
          {/* Regeneration score */}
          <Text className={cn(S.counter, stateTextClass)}>
            {stemCellData.regenerationScore}
          </Text>

          {/* Label */}
          <Text className={S.label}>
            {t('fasting.stemCell.regenerationScore')}
          </Text>

          {/* State indicator */}
          <Text className={cn(S.stateLabel, stateTextClass)}>
            {t(`fasting.stemCell.states.${stemCellData.state}`)}
          </Text>

          {/* IGF-1 suppression indicator */}
          <View className={S.igfContainer}>
            <Text className={S.igfLabel}>{t('fasting.stemCell.igf1')}</Text>
            <Text className={cn(S.igfValue, stateTextClass)}>
              {Math.round(stemCellData.igf1Level * 100)}%
            </Text>
          </View>
        </View>
      </Arc>
    </View>
  )
}
