import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { FASTING_TARGETS } from '@/features/fasting/constants/fasting.constants'

/**
 * Represents a fasting session
 */
export interface FastingSession {
  /** Unique session identifier */
  id: string
  /** Unix timestamp when fast started */
  startTime: number
  /** Target duration in hours */
  targetHours: number
  /** Whether the session is currently paused */
  isPaused: boolean
  /** Unix timestamp when paused (if paused) */
  pausedAt?: number
  /** Total accumulated pause time in milliseconds */
  totalPausedMs: number
  /** Unix timestamp when fast ended (for completed sessions) */
  endTime?: number
}

interface FastingTimerState {
  // State
  currentSession: FastingSession | null
  history: FastingSession[]

  // Actions
  startFast: (targetHours?: number) => void
  stopFast: () => void
  pauseFast: () => void
  resumeFast: () => void
  setTarget: (targetHours: number) => void
  clearHistory: () => void
}

/**
 * Generates a unique session ID
 */
function generateSessionId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

/**
 * Fasting timer store with persistence
 * Manages fasting session state including start/stop, pause/resume, and history
 */
export const useFastingTimerStore = create<FastingTimerState>()(
  persist(
    (set, get) => ({
      currentSession: null,
      history: [],

      startFast: (targetHours = FASTING_TARGETS.intermittent) => {
        const { currentSession } = get()

        // Don't start if already fasting
        if (currentSession) {
          return
        }

        const newSession: FastingSession = {
          id: generateSessionId(),
          startTime: Date.now(),
          targetHours,
          isPaused: false,
          totalPausedMs: 0,
        }

        set({ currentSession: newSession })
      },

      stopFast: () => {
        const { currentSession, history } = get()

        if (!currentSession) {
          return
        }

        // Calculate final pause time if currently paused
        let finalPausedMs = currentSession.totalPausedMs
        if (currentSession.isPaused && currentSession.pausedAt) {
          finalPausedMs += Date.now() - currentSession.pausedAt
        }

        // Add completed session to history
        const completedSession: FastingSession = {
          ...currentSession,
          isPaused: false,
          pausedAt: undefined,
          totalPausedMs: finalPausedMs,
          endTime: Date.now(),
        }

        set({
          currentSession: null,
          history: [completedSession, ...history],
        })
      },

      pauseFast: () => {
        const { currentSession } = get()

        if (!currentSession || currentSession.isPaused) {
          return
        }

        set({
          currentSession: {
            ...currentSession,
            isPaused: true,
            pausedAt: Date.now(),
          },
        })
      },

      resumeFast: () => {
        const { currentSession } = get()

        if (!currentSession || !currentSession.isPaused || !currentSession.pausedAt) {
          return
        }

        const pauseDuration = Date.now() - currentSession.pausedAt

        set({
          currentSession: {
            ...currentSession,
            isPaused: false,
            pausedAt: undefined,
            totalPausedMs: currentSession.totalPausedMs + pauseDuration,
          },
        })
      },

      setTarget: (targetHours: number) => {
        const { currentSession } = get()

        if (!currentSession) {
          return
        }

        set({
          currentSession: {
            ...currentSession,
            targetHours,
          },
        })
      },

      clearHistory: () => {
        set({ history: [] })
      },
    }),
    {
      name: 'fasting-timer-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)
