/**
 * Fasting feature type definitions
 * Core types for metabolic stages, sessions, and physiological states
 */

import type { FASTING_STAGES } from '../constants/fasting.constants'

/**
 * Fasting stage identifiers derived from constants
 */
export type FastingStageId = (typeof FASTING_STAGES)[number]['id']

/**
 * Represents a metabolic fasting stage
 */
export interface FastingStage {
  /** Unique stage identifier */
  id: FastingStageId
  /** Start hour of this stage */
  startHour: number
  /** End hour of this stage */
  endHour: number
  /** i18n translation key for the stage label */
  labelKey: string
  /** Display color for visualizations */
  color: string
}

/**
 * Data point for metabolic curves (insulin, ketones, etc.)
 */
export interface MetabolicDataPoint {
  /** Hour into the fast */
  hour: number
  /** Normalized or absolute value */
  value: number
}

/**
 * Represents a single fasting session
 */
export interface FastingSession {
  /** Unique session identifier */
  id: string
  /** When the fast started */
  startTime: Date
  /** When the fast ended (undefined if ongoing) */
  endTime?: Date
  /** Target duration in hours */
  targetHours: number
  /** User notes about this fast */
  notes?: string
}

/**
 * Current metabolic state during a fast
 */
export interface MetabolicState {
  /** Hours elapsed since fast started */
  elapsedHours: number
  /** Current fasting stage */
  currentStage: FastingStage
  /** Overall progress through the full fast (0-1) */
  progress: number
  /** Progress within current stage (0-1) */
  stageProgress: number
  /** Normalized insulin level (0-1, where 1 = fed state) */
  insulinLevel: number
  /** Estimated ketone level in mmol/L */
  ketoneLevel: number
}

/**
 * Body organ identifiers for activity visualization
 */
export type OrganId = 'liver' | 'brain' | 'adipose' | 'muscle' | 'gut' | 'immune'

/**
 * Organ highlight state for CellularActivityMap
 */
export interface OrganHighlight {
  /** Which organ to highlight */
  organ: OrganId
  /** Glow intensity (0-1) */
  glow: number
  /** Highlight color */
  color: string
}

/**
 * Organ activity levels by fasting stage
 */
export type OrganActivityMap = Record<
  OrganId,
  Record<'fed' | 'ketosis' | 'autophagy', number>
>
