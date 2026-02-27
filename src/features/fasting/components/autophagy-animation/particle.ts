/**
 * Particle generation and update logic for autophagy animation
 * Simulates cellular cleanup with debris, lysosomes, and recycled particles
 */

import type { Particle, ParticleType, IntensityInfo } from './autophagy-animation.types'

/**
 * Calculate autophagy intensity based on fasting hours
 * Autophagy begins around 16-24 hours and peaks around 48-72 hours
 *
 * @param hours - Hours elapsed since fast started
 * @returns Normalized intensity value (0-1)
 */
export function getIntensity(hours: number): number {
  if (hours < 16) {
    // Minimal autophagy before 16 hours
    return 0.05 + (hours / 16) * 0.15
  }
  if (hours < 24) {
    // Autophagy beginning to ramp up (16-24 hours)
    return 0.2 + ((hours - 16) / 8) * 0.2
  }
  if (hours < 48) {
    // Building intensity (24-48 hours)
    return 0.4 + ((hours - 24) / 24) * 0.4
  }
  if (hours < 72) {
    // Approaching peak (48-72 hours)
    return 0.8 + ((hours - 48) / 24) * 0.15
  }
  // Peak intensity (72+ hours)
  return Math.min(0.95 + ((hours - 72) / 24) * 0.05, 1.0)
}

/**
 * Get intensity information including level key for i18n
 *
 * @param hours - Hours elapsed since fast started
 * @returns Intensity information object
 */
export function getIntensityInfo(hours: number): IntensityInfo {
  const value = getIntensity(hours)
  const percentage = Math.round(value * 100)

  let levelKey: string
  if (value < 0.2) {
    levelKey = 'fasting.autophagy.levelMinimal'
  } else if (value < 0.4) {
    levelKey = 'fasting.autophagy.levelLow'
  } else if (value < 0.6) {
    levelKey = 'fasting.autophagy.levelModerate'
  } else if (value < 0.8) {
    levelKey = 'fasting.autophagy.levelHigh'
  } else {
    levelKey = 'fasting.autophagy.levelPeak'
  }

  return { value, percentage, levelKey }
}

/**
 * Get particle count based on intensity
 * More particles at higher intensity
 *
 * @param intensity - Normalized intensity (0-1)
 * @returns Number of particles to generate
 */
export function getParticleCount(intensity: number): number {
  return Math.floor(10 + intensity * 40) // 10-50 particles
}

/**
 * Generate a random position within 0-1 range
 */
function randomPosition(): number {
  return Math.random()
}

/**
 * Generate a random velocity
 *
 * @param speed - Base speed multiplier
 * @returns Velocity object with x and y components
 */
function randomVelocity(speed: number): { x: number; y: number } {
  const angle = Math.random() * Math.PI * 2
  const magnitude = speed * (0.5 + Math.random() * 0.5)
  return {
    x: Math.cos(angle) * magnitude,
    y: Math.sin(angle) * magnitude,
  }
}

/**
 * Determine particle type distribution based on intensity
 * Higher intensity = more lysosomes and recycled particles
 *
 * @param intensity - Normalized intensity (0-1)
 * @returns Particle type
 */
function getRandomParticleType(intensity: number): ParticleType {
  const rand = Math.random()

  // At low intensity: mostly debris
  // At high intensity: more lysosomes and recycled
  const debrisThreshold = 0.6 - intensity * 0.3 // 0.6 -> 0.3
  const lysosomeThreshold = debrisThreshold + 0.25 + intensity * 0.15 // 0.85 -> 0.7

  if (rand < debrisThreshold) {
    return 'debris'
  }
  if (rand < lysosomeThreshold) {
    return 'lysosome'
  }
  return 'recycled'
}

/**
 * Generate initial particle set
 *
 * @param count - Number of particles to generate
 * @param canvasSize - Size of the canvas in pixels
 * @param intensity - Current autophagy intensity
 * @returns Array of particles
 */
export function generateParticles(
  count: number,
  canvasSize: number,
  intensity: number
): Particle[] {
  const particles: Particle[] = []
  const baseSpeed = 0.001 + intensity * 0.002 // Speed scales with intensity

  for (let i = 0; i < count; i++) {
    const type = getRandomParticleType(intensity)

    // Size varies by type
    let baseRadius: number
    switch (type) {
      case 'debris':
        baseRadius = 3 + Math.random() * 4 // 3-7px
        break
      case 'lysosome':
        baseRadius = 5 + Math.random() * 5 // 5-10px
        break
      case 'recycled':
        baseRadius = 2 + Math.random() * 3 // 2-5px
        break
    }

    // Scale radius with canvas size
    const radius = baseRadius * (canvasSize / 200)

    particles.push({
      id: i,
      x: randomPosition(),
      y: randomPosition(),
      radius,
      opacity: 0.4 + Math.random() * 0.6,
      type,
      velocity: randomVelocity(baseSpeed),
      lifespan: 0.5 + Math.random() * 0.5, // 0.5-1.0
    })
  }

  return particles
}

/**
 * Update particle positions and states
 *
 * @param particles - Current particles array
 * @param deltaTime - Time since last update (normalized)
 * @param intensity - Current autophagy intensity
 * @returns Updated particles array
 */
export function updateParticles(
  particles: Particle[],
  deltaTime: number,
  intensity: number
): Particle[] {
  const speedMultiplier = 1 + intensity * 2 // Faster at higher intensity

  return particles.map((particle) => {
    // Update position
    let newX = particle.x + particle.velocity.x * deltaTime * speedMultiplier
    let newY = particle.y + particle.velocity.y * deltaTime * speedMultiplier

    // Bounce off edges
    let newVelocityX = particle.velocity.x
    let newVelocityY = particle.velocity.y

    if (newX < 0 || newX > 1) {
      newVelocityX = -newVelocityX
      newX = Math.max(0, Math.min(1, newX))
    }
    if (newY < 0 || newY > 1) {
      newVelocityY = -newVelocityY
      newY = Math.max(0, Math.min(1, newY))
    }

    // Decrease lifespan based on particle type
    let lifespanDecay: number
    switch (particle.type) {
      case 'debris':
        // Debris fades faster at higher intensity (being consumed)
        lifespanDecay = deltaTime * (0.05 + intensity * 0.1)
        break
      case 'lysosome':
        // Lysosomes are more persistent
        lifespanDecay = deltaTime * 0.02
        break
      case 'recycled':
        // Recycled particles fade as they're reabsorbed
        lifespanDecay = deltaTime * 0.08
        break
    }

    const newLifespan = Math.max(0, particle.lifespan - lifespanDecay)

    // Opacity decreases with lifespan
    const newOpacity = particle.opacity * (0.3 + newLifespan * 0.7)

    // Radius shrinks for debris as it's consumed
    let newRadius = particle.radius
    if (particle.type === 'debris') {
      newRadius = particle.radius * (0.5 + newLifespan * 0.5)
    }

    return {
      ...particle,
      x: newX,
      y: newY,
      velocity: { x: newVelocityX, y: newVelocityY },
      lifespan: newLifespan,
      opacity: newOpacity,
      radius: newRadius,
    }
  })
}

/**
 * Regenerate dead particles to maintain particle count
 *
 * @param particles - Current particles array
 * @param targetCount - Desired particle count
 * @param canvasSize - Size of the canvas in pixels
 * @param intensity - Current autophagy intensity
 * @returns Updated particles array with regenerated particles
 */
export function regenerateDeadParticles(
  particles: Particle[],
  targetCount: number,
  canvasSize: number,
  intensity: number
): Particle[] {
  // Filter out dead particles
  const aliveParticles = particles.filter((p) => p.lifespan > 0.05)

  // Calculate how many new particles we need
  const needed = targetCount - aliveParticles.length

  if (needed <= 0) {
    return aliveParticles
  }

  // Generate new particles
  const newParticles = generateParticles(needed, canvasSize, intensity)

  // Assign new IDs to avoid collisions
  const maxId = Math.max(...aliveParticles.map((p) => p.id), 0)
  newParticles.forEach((p, index) => {
    p.id = maxId + index + 1
  })

  return [...aliveParticles, ...newParticles]
}
