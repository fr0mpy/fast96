/**
 * AutophagyAnimation component
 * Skia-based particle animation visualizing cellular cleanup during fasting
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View, Text } from 'react-native'
import {
  Canvas,
  Circle,
  Group,
  useClockValue,
  useComputedValue,
  useValue,
} from '@shopify/react-native-skia'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import {
  AutophagyAnimationStyles as S,
  AutophagyNeuShadowStyles,
  AutophagyLayoutStyles,
  ParticleColors,
  CanvasBackgroundColor,
} from './autophagy-animation.styles'
import {
  generateParticles,
  updateParticles,
  regenerateDeadParticles,
  getIntensity,
  getIntensityInfo,
  getParticleCount,
} from './particle'
import type { AutophagyAnimationProps, Particle } from './autophagy-animation.types'

/** Default canvas size in pixels */
const DEFAULT_SIZE = 200

/** Frame update interval in milliseconds */
const FRAME_INTERVAL = 50

/**
 * AutophagyAnimation component
 *
 * Displays an animated visualization of cellular autophagy (cleanup process)
 * that occurs during extended fasting. Particles represent:
 * - Gray (debris): Damaged organelles being cleaned up
 * - Purple (lysosome): Cellular cleanup machinery
 * - Green (recycled): Recycled material returning to the cell
 *
 * Animation intensity scales with fasting duration, reflecting the
 * biological reality that autophagy increases significantly after 24+ hours.
 *
 * @example
 * ```tsx
 * <AutophagyAnimation
 *   elapsedHours={36}
 *   size={200}
 * />
 * ```
 */
export function AutophagyAnimation({
  elapsedHours,
  size = DEFAULT_SIZE,
  className,
  style,
}: AutophagyAnimationProps) {
  const { t } = useTranslation()

  // Calculate current intensity based on fasting duration
  const intensityInfo = useMemo(
    () => getIntensityInfo(elapsedHours),
    [elapsedHours]
  )

  // Target particle count based on intensity
  const targetParticleCount = useMemo(
    () => getParticleCount(intensityInfo.value),
    [intensityInfo.value]
  )

  // Particle state
  const [particles, setParticles] = useState<Particle[]>(() =>
    generateParticles(targetParticleCount, size, intensityInfo.value)
  )

  // Track last update time for delta calculation
  const lastUpdateRef = useRef<number>(Date.now())

  // Animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      const deltaTime = (now - lastUpdateRef.current) / 1000 // Convert to seconds
      lastUpdateRef.current = now

      setParticles((prevParticles) => {
        // Update existing particles
        let updated = updateParticles(prevParticles, deltaTime, intensityInfo.value)

        // Regenerate dead particles to maintain count
        updated = regenerateDeadParticles(
          updated,
          targetParticleCount,
          size,
          intensityInfo.value
        )

        return updated
      })
    }, FRAME_INTERVAL)

    return () => clearInterval(interval)
  }, [intensityInfo.value, targetParticleCount, size])

  // Regenerate particles when intensity changes significantly
  useEffect(() => {
    setParticles(generateParticles(targetParticleCount, size, intensityInfo.value))
  }, [targetParticleCount, size])

  // Get particle color based on type
  const getParticleColor = useCallback((type: Particle['type']): string => {
    return ParticleColors[type]
  }, [])

  // Build accessibility label
  const accessibilityLabel = t('fasting.autophagy.accessibilityLabel', {
    percentage: intensityInfo.percentage,
  })

  // Container styles
  const containerStyles = [
    { width: size, height: size, backgroundColor: CanvasBackgroundColor },
    AutophagyNeuShadowStyles.raised,
    style,
  ]

  return (
    <View
      className={cn(S.container, className)}
      style={containerStyles}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
    >
      <Canvas style={AutophagyLayoutStyles.canvas}>
        <Group>
          {particles.map((particle) => (
            <Circle
              key={particle.id}
              cx={particle.x * size}
              cy={particle.y * size}
              r={particle.radius}
              color={getParticleColor(particle.type)}
              opacity={particle.opacity}
            />
          ))}
        </Group>
      </Canvas>

      {/* Label overlay */}
      <View
        style={AutophagyLayoutStyles.labelContainer}
        accessibilityElementsHidden
      >
        <Text className={S.title}>{t('fasting.autophagy.title')}</Text>
        <Text className={S.intensity}>
          {t('fasting.autophagy.intensity', {
            percentage: intensityInfo.percentage,
          })}
        </Text>
      </View>
    </View>
  )
}
