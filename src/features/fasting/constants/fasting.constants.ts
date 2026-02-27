/**
 * Fasting feature constants
 * Central configuration for metabolic stages, curves, and visualization
 */

/**
 * Maximum fasting duration for 96-hour protocol
 */
export const MAX_FASTING_HOURS = 96

/**
 * Fasting metabolic stages
 * Each stage represents a distinct physiological state during extended fasting
 */
export const FASTING_STAGES = [
  {
    id: 'fed',
    startHour: 0,
    endHour: 4,
    labelKey: 'fasting.stages.fed',
    color: '#3B82F6',
  },
  {
    id: 'early',
    startHour: 4,
    endHour: 8,
    labelKey: 'fasting.stages.early',
    color: '#F59E0B',
  },
  {
    id: 'fatBurning',
    startHour: 8,
    endHour: 12,
    labelKey: 'fasting.stages.fatBurning',
    color: '#F97316',
  },
  {
    id: 'ketosis',
    startHour: 12,
    endHour: 18,
    labelKey: 'fasting.stages.ketosis',
    color: '#22C55E',
  },
  {
    id: 'deepKetosis',
    startHour: 18,
    endHour: 24,
    labelKey: 'fasting.stages.deepKetosis',
    color: '#14B8A6',
  },
  {
    id: 'autophagy',
    startHour: 24,
    endHour: 48,
    labelKey: 'fasting.stages.autophagy',
    color: '#8B5CF6',
  },
  {
    id: 'stemCell',
    startHour: 48,
    endHour: 72,
    labelKey: 'fasting.stages.stemCell',
    color: '#EAB308',
  },
  {
    id: 'deepAutophagy',
    startHour: 72,
    endHour: 96,
    labelKey: 'fasting.stages.deepAutophagy',
    color: '#EC4899',
  },
] as const

/**
 * Insulin curve data points
 * Normalized 0-1 where 1 = fed state insulin level
 * Based on typical metabolic response during extended fasting
 */
export const INSULIN_CURVE = [
  { hour: 0, value: 1.0 },
  { hour: 4, value: 0.8 },
  { hour: 8, value: 0.5 },
  { hour: 12, value: 0.3 },
  { hour: 18, value: 0.15 },
  { hour: 24, value: 0.1 },
  { hour: 48, value: 0.08 },
  { hour: 72, value: 0.05 },
] as const

/**
 * Ketone curve data points
 * Values in mmol/L (blood ketone estimates)
 * Reflects typical ketogenesis progression during fasting
 */
export const KETONE_CURVE = [
  { hour: 0, value: 0.1 },
  { hour: 8, value: 0.2 },
  { hour: 12, value: 0.5 },
  { hour: 18, value: 1.0 },
  { hour: 24, value: 2.0 },
  { hour: 48, value: 3.0 },
  { hour: 72, value: 4.0 },
] as const

/**
 * Organ activity levels by fasting stage
 * Values 0-1 representing relative metabolic activity
 * Used for CellularActivityMap visualization
 */
export const ORGAN_ACTIVITY = {
  liver: {
    fed: 0.3,
    ketosis: 0.9,
    autophagy: 0.8,
  },
  brain: {
    fed: 0.5,
    ketosis: 0.8,
    autophagy: 0.9,
  },
  adipose: {
    fed: 0.2,
    ketosis: 0.9,
    autophagy: 0.7,
  },
  muscle: {
    fed: 0.5,
    ketosis: 0.4,
    autophagy: 0.6,
  },
  gut: {
    fed: 0.8,
    ketosis: 0.2,
    autophagy: 0.3,
  },
  immune: {
    fed: 0.4,
    ketosis: 0.6,
    autophagy: 0.9,
  },
} as const

/**
 * Theme colors for fasting visualizations
 */
export const FASTING_COLORS = {
  /** Primary brand color */
  primary: '#00af66',

  /** Background colors by theme */
  background: {
    light: '#E8EDF2',
    dark: '#1a1a1a',
  },

  /** Insulin level indicator colors */
  insulin: {
    high: '#EF4444',
    low: '#22C55E',
  },

  /** Ketone level indicator colors */
  ketone: {
    low: '#6B7280',
    optimal: '#22C55E',
    high: '#14B8A6',
  },
} as const

/**
 * Animation timing constants
 */
export const FASTING_ANIMATION = {
  /** Duration for progress arc animation (ms) */
  arcDuration: 1000,
  /** Duration for stage transition animation (ms) */
  stageTransition: 500,
  /** Duration for marker pulse animation (ms) */
  markerPulse: 2000,
} as const

/**
 * Default fasting targets in hours
 */
export const FASTING_TARGETS = {
  /** Intermittent fasting (16:8) */
  intermittent: 16,
  /** One meal a day (OMAD) */
  omad: 24,
  /** Extended fast for autophagy */
  autophagy: 48,
  /** Stem cell regeneration target */
  stemCell: 72,
  /** Maximum protocol duration */
  extended: 96,
} as const
