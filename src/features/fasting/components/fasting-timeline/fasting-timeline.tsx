/**
 * FastingTimeline component
 * Hero visualization showing 96-hour fasting journey progress
 */

import { useMemo } from 'react'
import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { Arc } from '@/ui/primitives/arc'
import type { ArcSegment } from '@/ui/primitives/arc'
import { cn } from '@/lib/utils/cn'
import { useMetabolicState } from '../../hooks/useMetabolicState'
import { FASTING_STAGES, MAX_FASTING_HOURS } from '../../constants/fasting.constants'
import { FastingTimelineStyles as S } from './fasting-timeline.styles'
import type { FastingTimelineProps } from './fasting-timeline.types'

/** Default arc size in pixels */
const DEFAULT_SIZE = 280

/** Default stroke width for the arc */
const STROKE_WIDTH = 14

/**
 * Formats elapsed hours into a readable time string
 */
function formatElapsedTime(hours: number): { value: string; unit: string } {
  if (hours < 1) {
    const minutes = Math.floor(hours * 60)
    return { value: String(minutes), unit: 'min' }
  }
  return { value: hours.toFixed(1), unit: 'h' }
}

/**
 * Calculates hours until the next fasting stage
 */
function getHoursToNextStage(
  elapsedHours: number,
  currentStageEndHour: number
): number {
  return Math.max(0, currentStageEndHour - elapsedHours)
}

/**
 * FastingTimeline component
 *
 * Hero visualization showing the 96-hour fasting journey with:
 * - Colored segments for each metabolic stage
 * - Progress marker showing current position
 * - Center content with current stage info
 * - Neumorphic styling
 *
 * @example
 * ```tsx
 * <FastingTimeline
 *   elapsedHours={16.5}
 *   targetHours={96}
 * />
 * ```
 */
export function FastingTimeline({
  elapsedHours,
  targetHours = MAX_FASTING_HOURS,
  size = DEFAULT_SIZE,
  className,
  style,
}: FastingTimelineProps) {
  const { t } = useTranslation()
  const metabolicState = useMetabolicState(elapsedHours)

  // Convert fasting stages to Arc segments
  const segments: ArcSegment[] = useMemo(() => {
    return FASTING_STAGES.map((stage) => ({
      start: stage.startHour / targetHours,
      end: stage.endHour / targetHours,
      color: stage.color,
      label: t(stage.labelKey),
    }))
  }, [targetHours, t])

  // Calculate progress (0-1)
  const progress = Math.min(elapsedHours / targetHours, 1)

  // Format elapsed time for display
  const formattedTime = formatElapsedTime(elapsedHours)

  // Calculate time to next stage
  const hoursToNext = getHoursToNextStage(
    elapsedHours,
    metabolicState.currentStage.endHour
  )

  // Find next stage (if not at end)
  const currentStageIndex = FASTING_STAGES.findIndex(
    (s) => s.id === metabolicState.currentStage.id
  )
  const nextStage =
    currentStageIndex < FASTING_STAGES.length - 1
      ? FASTING_STAGES[currentStageIndex + 1]
      : null

  // Build accessibility label
  const accessibilityLabel = t('fasting.timeline.accessibilityLabel', {
    stage: t(metabolicState.currentStage.labelKey),
    progress: Math.round(progress * 100),
    hours: elapsedHours.toFixed(1),
  })

  return (
    <View className={cn(S.container, className)} style={style}>
      <Arc
        progress={progress}
        segments={segments}
        size={size}
        strokeWidth={STROKE_WIDTH}
        showMarker
        neumorphic
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={t('fasting.timeline.accessibilityHint')}
      >
        <View className={S.centerContent}>
          {/* Current stage name */}
          <Text className={S.stageLabel}>
            {t(metabolicState.currentStage.labelKey)}
          </Text>

          {/* Elapsed time display */}
          <View className="flex-row items-baseline">
            <Text className={S.elapsedTime}>{formattedTime.value}</Text>
            <Text className={S.timeUnit}>{formattedTime.unit}</Text>
          </View>

          {/* Next stage info */}
          {nextStage && hoursToNext > 0 && (
            <Text className={S.nextStageText}>
              {t('fasting.timeline.nextStageIn', {
                hours: hoursToNext.toFixed(1),
              })}{' '}
              <Text className={S.nextStageHighlight}>
                {t(nextStage.labelKey)}
              </Text>
            </Text>
          )}

          {/* Completed state */}
          {progress >= 1 && (
            <Text className={S.nextStageText}>
              {t('fasting.timeline.completed')}
            </Text>
          )}
        </View>
      </Arc>
    </View>
  )
}
