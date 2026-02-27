/**
 * Hook for calculating fasting statistics from history
 */

import { useMemo } from 'react'
import { useFastingTimerStore, type FastingSession } from '@/stores/fasting-timer-store'

export interface FastingStats {
  /** Total number of completed fasts */
  totalFasts: number
  /** Longest fast in hours */
  longestFastHours: number
  /** Total hours spent fasting */
  totalHours: number
  /** Current streak in days (consecutive days with at least one fast) */
  currentStreak: number
}

/**
 * Calculates the actual fasting duration in hours for a completed session
 */
function getSessionDurationHours(session: FastingSession): number {
  if (!session.endTime) return 0

  const totalMs = session.endTime - session.startTime - session.totalPausedMs
  return totalMs / (1000 * 60 * 60)
}

/**
 * Calculates current streak of consecutive fasting days
 */
function calculateStreak(history: FastingSession[]): number {
  if (history.length === 0) return 0

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  // Group sessions by date
  const sessionDates = new Set<string>()
  for (const session of history) {
    if (session.endTime) {
      const date = new Date(session.endTime)
      date.setHours(0, 0, 0, 0)
      sessionDates.add(date.toISOString())
    }
  }

  // Count consecutive days going backwards from today
  let streak = 0
  const currentDate = new Date(today)

  // Check if there's a fast today or yesterday (allow one day grace)
  const todayStr = currentDate.toISOString()
  currentDate.setDate(currentDate.getDate() - 1)
  const yesterdayStr = currentDate.toISOString()

  if (!sessionDates.has(todayStr) && !sessionDates.has(yesterdayStr)) {
    return 0
  }

  // Start from the most recent day with a fast
  if (sessionDates.has(todayStr)) {
    currentDate.setDate(currentDate.getDate() + 1) // Reset to today
  }

  while (sessionDates.has(currentDate.toISOString())) {
    streak++
    currentDate.setDate(currentDate.getDate() - 1)
  }

  return streak
}

/**
 * Hook for calculating fasting statistics from history
 *
 * @returns Calculated stats derived from fasting history
 *
 * @example
 * ```tsx
 * const { totalFasts, longestFastHours, currentStreak } = useFastingStats()
 * ```
 */
export function useFastingStats(): FastingStats {
  const history = useFastingTimerStore((state) => state.history)

  return useMemo(() => {
    if (history.length === 0) {
      return {
        totalFasts: 0,
        longestFastHours: 0,
        totalHours: 0,
        currentStreak: 0,
      }
    }

    let longestFastHours = 0
    let totalHours = 0

    for (const session of history) {
      const duration = getSessionDurationHours(session)
      totalHours += duration
      if (duration > longestFastHours) {
        longestFastHours = duration
      }
    }

    return {
      totalFasts: history.length,
      longestFastHours: Math.round(longestFastHours * 10) / 10,
      totalHours: Math.round(totalHours * 10) / 10,
      currentStreak: calculateStreak(history),
    }
  }, [history])
}
