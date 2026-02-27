/**
 * AutophagyAnimation component barrel export
 */

export { AutophagyAnimation } from './autophagy-animation'
export type {
  AutophagyAnimationProps,
  Particle,
  ParticleType,
  IntensityInfo,
} from './autophagy-animation.types'
export {
  AutophagyAnimationStyles,
  AutophagyNeuShadowStyles,
  ParticleColors,
} from './autophagy-animation.styles'
export {
  getIntensity,
  getIntensityInfo,
  getParticleCount,
  generateParticles,
  updateParticles,
  regenerateDeadParticles,
} from './particle'
