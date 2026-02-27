/**
 * Hook for determining which achievements are unlocked
 */

import { useMemo } from 'react'
import { useFastingTimerStore, type FastingSession } from '@/stores/fasting-timer-store'
import { ACHIEVEMENTS, type Achievement } from '../constants/achievements.constants'

export interface AchievementStatus {
  /** The achievement definition */
  achievement: Achievement
  /** Whether this achievement is unlocked */
  unlocked: boolean
  /** The session that unlocked it (if unlocked) */
  unlockedBySession?: FastingSession
  /** Date when it was unlocked */
  unlockedAt?: Date
}

/**
 * Calculates the actual fasting duration in hours for a session
 */
function getSessionDurationHours(session: FastingSession): number {
  if (!session.endTime) return 0

  const totalMs = session.endTime - session.startTime - session.totalPausedMs
  return totalMs / (1000 * 60 * 60)
}

/**
 * Hook for determining which achievements are unlocked
 *
 * @returns Array of achievement statuses
 *
 * @example
 * ```tsx
 * const achievements = useAchievements()
 * const unlockedCount = achievements.filter(a => a.unlocked).length
 * ```
 */
export function useAchievements(): AchievementStatus[] {
  const history = useFastingTimerStore((state) => state.history)

  return useMemo(() => {
    return ACHIEVEMENTS.map((achievement) => {
      // Find first session that meets the requirement
      const unlockedBySession = history.find((session) => {
        const hours = getSessionDurationHours(session)
        return hours >= achievement.requiredHours
      })

      return {
        achievement,
        unlocked: !!unlockedBySession,
        unlockedBySession,
        unlockedAt: unlockedBySession?.endTime
          ? new Date(unlockedBySession.endTime)
          : undefined,
      }
    })
  }, [history])
}
