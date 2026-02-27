/**
 * useOrganActivity hook
 * Converts elapsed fasting hours to organ highlight states
 */

import { useState, useMemo, useCallback } from 'react'
import {
  FASTING_STAGES,
  ORGAN_ACTIVITY,
  FASTING_COLORS,
} from '../constants/fasting.constants'
import type {
  OrganId,
  OrganHighlight,
  FastingStageId,
} from '../types/fasting.types'

/**
 * Maps fasting stage IDs to organ activity categories
 */
const STAGE_TO_ACTIVITY_KEY: Record<FastingStageId, 'fed' | 'ketosis' | 'autophagy'> = {
  fed: 'fed',
  early: 'fed',
  fatBurning: 'fed',
  ketosis: 'ketosis',
  deepKetosis: 'ketosis',
  autophagy: 'autophagy',
  stemCell: 'autophagy',
  deepAutophagy: 'autophagy',
}

/**
 * Stage colors for organ highlights
 */
const STAGE_COLORS: Record<'fed' | 'ketosis' | 'autophagy', string> = {
  fed: '#3B82F6',      // Blue
  ketosis: '#22C55E',  // Green
  autophagy: '#8B5CF6', // Purple
}

/**
 * All organ IDs
 */
const ALL_ORGANS: OrganId[] = ['liver', 'brain', 'adipose', 'muscle', 'gut', 'immune']

/**
 * Finds the current stage for given elapsed hours
 */
function findCurrentStage(elapsedHours: number): FastingStageId {
  for (const stage of FASTING_STAGES) {
    if (elapsedHours >= stage.startHour && elapsedHours < stage.endHour) {
      return stage.id
    }
  }
  // Return last stage if beyond max
  return FASTING_STAGES[FASTING_STAGES.length - 1].id
}

/**
 * Interpolates activity level between stages for smooth transitions
 */
function interpolateActivity(
  organ: OrganId,
  elapsedHours: number
): { level: number; activityKey: 'fed' | 'ketosis' | 'autophagy' } {
  const currentStage = findCurrentStage(elapsedHours)
  const activityKey = STAGE_TO_ACTIVITY_KEY[currentStage]
  const baseLevel = ORGAN_ACTIVITY[organ][activityKey]

  // Find the stage index for progress calculation
  const stageIndex = FASTING_STAGES.findIndex((s) => s.id === currentStage)
  const currentStageData = FASTING_STAGES[stageIndex]

  // Calculate progress within current stage
  const stageDuration = currentStageData.endHour - currentStageData.startHour
  const hoursIntoStage = elapsedHours - currentStageData.startHour
  const stageProgress = Math.min(Math.max(hoursIntoStage / stageDuration, 0), 1)

  // If we have a next stage with different activity category, interpolate
  if (stageIndex < FASTING_STAGES.length - 1) {
    const nextStage = FASTING_STAGES[stageIndex + 1]
    const nextActivityKey = STAGE_TO_ACTIVITY_KEY[nextStage.id]

    if (nextActivityKey !== activityKey) {
      // Interpolate between current and next activity level
      const nextLevel = ORGAN_ACTIVITY[organ][nextActivityKey]
      // Use eased transition in last 20% of current stage
      const transitionThreshold = 0.8
      if (stageProgress > transitionThreshold) {
        const transitionProgress = (stageProgress - transitionThreshold) / (1 - transitionThreshold)
        const interpolatedLevel = baseLevel + (nextLevel - baseLevel) * transitionProgress * 0.3
        return { level: interpolatedLevel, activityKey }
      }
    }
  }

  return { level: baseLevel, activityKey }
}

/**
 * Return type for useOrganActivity hook
 */
export interface UseOrganActivityResult {
  /** Array of organ highlights with glow intensity and color */
  highlights: OrganHighlight[]
  /** Currently selected organ (for detail view) */
  selectedOrgan: OrganId | null
  /** Set the selected organ */
  setSelectedOrgan: (organ: OrganId | null) => void
  /** Get activity level for a specific organ */
  getOrganActivity: (organ: OrganId) => number
  /** Current activity category */
  activityCategory: 'fed' | 'ketosis' | 'autophagy'
}

/**
 * Hook that converts elapsed fasting hours to organ highlights
 *
 * @param elapsedHours - Hours elapsed since fast started
 * @returns Object containing highlights array and selection state
 *
 * @example
 * ```tsx
 * function CellularMap({ elapsedHours }) {
 *   const {
 *     highlights,
 *     selectedOrgan,
 *     setSelectedOrgan,
 *   } = useOrganActivity(elapsedHours)
 *
 *   return (
 *     <BodySilhouette
 *       highlights={highlights}
 *       onOrganPress={setSelectedOrgan}
 *     />
 *   )
 * }
 * ```
 */
export function useOrganActivity(elapsedHours: number): UseOrganActivityResult {
  const [selectedOrgan, setSelectedOrgan] = useState<OrganId | null>(null)

  // Calculate highlights for all organs
  const { highlights, activityCategory } = useMemo(() => {
    const currentStage = findCurrentStage(elapsedHours)
    const category = STAGE_TO_ACTIVITY_KEY[currentStage]

    const organHighlights: OrganHighlight[] = ALL_ORGANS.map((organ) => {
      const { level, activityKey } = interpolateActivity(organ, elapsedHours)

      return {
        organ,
        glow: level,
        color: STAGE_COLORS[activityKey],
      }
    })

    return {
      highlights: organHighlights,
      activityCategory: category,
    }
  }, [elapsedHours])

  // Function to get activity level for a specific organ
  const getOrganActivity = useCallback(
    (organ: OrganId): number => {
      const { level } = interpolateActivity(organ, elapsedHours)
      return level
    },
    [elapsedHours]
  )

  // Memoized setter to prevent unnecessary re-renders
  const handleSetSelectedOrgan = useCallback((organ: OrganId | null) => {
    setSelectedOrgan(organ)
  }, [])

  return {
    highlights,
    selectedOrgan,
    setSelectedOrgan: handleSetSelectedOrgan,
    getOrganActivity,
    activityCategory,
  }
}
