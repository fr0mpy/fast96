import { useEffect, useState, useCallback } from 'react'
import { useFastingTimerStore, type FastingSession } from '@/stores/fasting-timer-store'

const MS_PER_HOUR = 1000 * 60 * 60
const UPDATE_INTERVAL_MS = 1000

/**
 * Result type for useFastingTimer hook
 */
export interface UseFastingTimerResult {
  // From store
  /** Current active fasting session, if any */
  currentSession: FastingSession | null
  /** History of completed fasting sessions */
  history: FastingSession[]

  // Computed (updates every second)
  /** Elapsed time in hours (accounts for pauses) */
  elapsedHours: number
  /** Whether there is an active session that is not paused */
  isActive: boolean
  /** Whether the current session is paused */
  isPaused: boolean
  /** Remaining hours to reach target (can be negative if exceeded) */
  remainingHours: number
  /** Progress towards target as 0-1 value (capped at 1) */
  progress: number

  // Actions
  /** Start a new fasting session with optional target hours */
  startFast: (targetHours?: number) => void
  /** Stop the current fasting session and save to history */
  stopFast: () => void
  /** Pause the current fasting session */
  pauseFast: () => void
  /** Resume a paused fasting session */
  resumeFast: () => void
  /** Update the target hours for the current session */
  setTarget: (targetHours: number) => void
}

/**
 * Calculates elapsed hours for a fasting session, accounting for pauses
 */
function calculateElapsedHours(session: FastingSession | null): number {
  if (!session) {
    return 0
  }

  const now = Date.now()
  let elapsedMs = now - session.startTime

  // Subtract total paused time
  elapsedMs -= session.totalPausedMs

  // If currently paused, also subtract the current pause duration
  if (session.isPaused && session.pausedAt) {
    elapsedMs -= now - session.pausedAt
  }

  // Ensure non-negative
  return Math.max(0, elapsedMs / MS_PER_HOUR)
}

/**
 * Hook that provides fasting timer functionality with live elapsed time updates
 *
 * Combines Zustand store state with computed values that update every second.
 * Use this hook in components that need to display fasting progress.
 *
 * @example
 * ```tsx
 * function FastingTimer() {
 *   const { elapsedHours, progress, isActive, startFast, stopFast } = useFastingTimer()
 *
 *   return (
 *     <View>
 *       <Text>{elapsedHours.toFixed(1)} hours</Text>
 *       <ProgressBar progress={progress} />
 *       {isActive ? (
 *         <Button onPress={stopFast}>Stop</Button>
 *       ) : (
 *         <Button onPress={() => startFast(16)}>Start 16h Fast</Button>
 *       )}
 *     </View>
 *   )
 * }
 * ```
 */
export function useFastingTimer(): UseFastingTimerResult {
  const {
    currentSession,
    history,
    startFast,
    stopFast,
    pauseFast,
    resumeFast,
    setTarget,
  } = useFastingTimerStore()

  const [elapsedHours, setElapsedHours] = useState(() =>
    calculateElapsedHours(currentSession)
  )

  // Update elapsed time every second when session is active
  useEffect(() => {
    // Initial calculation
    setElapsedHours(calculateElapsedHours(currentSession))

    // Only set up interval if there's an active, non-paused session
    if (!currentSession || currentSession.isPaused) {
      return
    }

    const intervalId = setInterval(() => {
      setElapsedHours(calculateElapsedHours(currentSession))
    }, UPDATE_INTERVAL_MS)

    return () => clearInterval(intervalId)
  }, [currentSession])

  // Computed values
  const isActive = currentSession !== null && !currentSession.isPaused
  const isPaused = currentSession?.isPaused ?? false
  const targetHours = currentSession?.targetHours ?? 0
  const remainingHours = targetHours - elapsedHours
  const progress = targetHours > 0 ? Math.min(1, elapsedHours / targetHours) : 0

  // Memoize actions to maintain stable references
  const memoizedStartFast = useCallback(
    (targetHours?: number) => startFast(targetHours),
    [startFast]
  )

  const memoizedStopFast = useCallback(() => stopFast(), [stopFast])

  const memoizedPauseFast = useCallback(() => pauseFast(), [pauseFast])

  const memoizedResumeFast = useCallback(() => resumeFast(), [resumeFast])

  const memoizedSetTarget = useCallback(
    (targetHours: number) => setTarget(targetHours),
    [setTarget]
  )

  return {
    // From store
    currentSession,
    history,

    // Computed
    elapsedHours,
    isActive,
    isPaused,
    remainingHours,
    progress,

    // Actions
    startFast: memoizedStartFast,
    stopFast: memoizedStopFast,
    pauseFast: memoizedPauseFast,
    resumeFast: memoizedResumeFast,
    setTarget: memoizedSetTarget,
  }
}
