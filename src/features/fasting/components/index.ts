/**
 * Fasting feature components barrel export
 */

export { FastingTimeline } from './fasting-timeline'
export type { FastingTimelineProps } from './fasting-timeline'

export { MetabolicGauge } from './metabolic-gauge'
export type { MetabolicGaugeProps, MetabolicGaugeType } from './metabolic-gauge'

export {
  CellularMap,
  OrganDetailCard,
  CellularMapStyles,
  OrganDetailCardStyles,
  ActivityLevelColors,
  ActivityCategoryColors,
  CellularMapShadowStyles,
  ACTIVITY_THRESHOLDS,
  getActivityLevelInfo,
} from './cellular-map'
export type {
  CellularMapProps,
  OrganDetailCardProps,
  ActivityThreshold,
} from './cellular-map'

export {
  AutophagyAnimation,
  AutophagyAnimationStyles,
  AutophagyNeuShadowStyles,
  ParticleColors,
  getIntensity,
  getIntensityInfo,
  getParticleCount,
  generateParticles,
  updateParticles,
  regenerateDeadParticles,
} from './autophagy-animation'
export type {
  AutophagyAnimationProps,
  Particle,
  ParticleType,
  IntensityInfo,
} from './autophagy-animation'

export { StemCellCounter } from './stem-cell-counter'
export type {
  StemCellCounterProps,
  StemCellState,
  StemCellData,
} from './stem-cell-counter'

export {
  CancerProtectionScore,
  calculateProtectionFactors,
  calculateOverallScore,
  PROTECTION_FACTORS,
} from './cancer-protection-score'
export type {
  CancerProtectionScoreProps,
  ProtectionFactor,
} from './cancer-protection-score'
