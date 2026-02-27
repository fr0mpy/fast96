/**
 * useMetabolicState hook
 * Calculates the current metabolic state from elapsed fasting hours
 */

import { useMemo } from 'react'
import {
  FASTING_STAGES,
  INSULIN_CURVE,
  KETONE_CURVE,
  MAX_FASTING_HOURS,
} from '../constants/fasting.constants'
import type { MetabolicState, MetabolicDataPoint, FastingStage } from '../types/fasting.types'

/**
 * Linearly interpolates a value from a metabolic curve at a given hour
 *
 * @param curve - Array of data points with hour and value
 * @param hours - Current elapsed hours
 * @returns Interpolated value
 */
function interpolateCurve(
  curve: readonly MetabolicDataPoint[],
  hours: number
): number {
  // Handle edge cases
  if (hours <= curve[0].hour) {
    return curve[0].value
  }

  const lastPoint = curve[curve.length - 1]
  if (hours >= lastPoint.hour) {
    return lastPoint.value
  }

  // Find the two points to interpolate between
  for (let i = 0; i < curve.length - 1; i++) {
    const current = curve[i]
    const next = curve[i + 1]

    if (hours >= current.hour && hours < next.hour) {
      // Linear interpolation
      const t = (hours - current.hour) / (next.hour - current.hour)
      return current.value + t * (next.value - current.value)
    }
  }

  return lastPoint.value
}

/**
 * Finds the current fasting stage for a given elapsed hours
 *
 * @param hours - Elapsed fasting hours
 * @returns Current fasting stage
 */
function findCurrentStage(hours: number): FastingStage {
  const clampedHours = Math.max(0, Math.min(hours, MAX_FASTING_HOURS))

  for (const stage of FASTING_STAGES) {
    if (clampedHours >= stage.startHour && clampedHours < stage.endHour) {
      return stage as FastingStage
    }
  }

  // Return last stage if hours exceed max
  return FASTING_STAGES[FASTING_STAGES.length - 1] as FastingStage
}

/**
 * Calculates the current metabolic state from elapsed fasting hours
 *
 * @param elapsedHours - Hours elapsed since fast started
 * @returns MetabolicState object with stage, progress, and metabolic markers
 *
 * @example
 * ```tsx
 * function FastingDisplay({ hours }: { hours: number }) {
 *   const state = useMetabolicState(hours)
 *
 *   return (
 *     <View>
 *       <Text>{state.currentStage.labelKey}</Text>
 *       <Text>Progress: {Math.round(state.progress * 100)}%</Text>
 *       <Text>Insulin: {Math.round(state.insulinLevel * 100)}%</Text>
 *       <Text>Ketones: {state.ketoneLevel.toFixed(1)} mmol/L</Text>
 *     </View>
 *   )
 * }
 * ```
 */
export function useMetabolicState(elapsedHours: number): MetabolicState {
  return useMemo(() => {
    const clampedHours = Math.max(0, elapsedHours)
    const currentStage = findCurrentStage(clampedHours)

    // Calculate overall progress (0-1 for full 96-hour fast)
    const progress = Math.min(clampedHours / MAX_FASTING_HOURS, 1)

    // Calculate progress within current stage (0-1)
    const stageDuration = currentStage.endHour - currentStage.startHour
    const hoursIntoStage = clampedHours - currentStage.startHour
    const stageProgress = Math.min(Math.max(hoursIntoStage / stageDuration, 0), 1)

    // Interpolate insulin level (0-1, where 1 = fed state)
    const insulinLevel = interpolateCurve(INSULIN_CURVE, clampedHours)

    // Interpolate ketone level (mmol/L)
    const ketoneLevel = interpolateCurve(KETONE_CURVE, clampedHours)

    return {
      elapsedHours: clampedHours,
      currentStage,
      progress,
      stageProgress,
      insulinLevel,
      ketoneLevel,
    }
  }, [elapsedHours])
}

export { interpolateCurve, findCurrentStage }
