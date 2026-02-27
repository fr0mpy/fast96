/**
 * Arc primitive component
 * Skia-based circular progress visualization with segments and neumorphic support
 */

import { useMemo } from 'react'
import { View, StyleSheet } from 'react-native'
import { Canvas, Path, Circle, Skia, StrokeCap } from '@shopify/react-native-skia'
import Animated, {
  useSharedValue,
  useAnimatedReaction,
  withTiming,
  Easing,
} from 'react-native-reanimated'
import { cn } from '@/lib/utils/cn'
import {
  ArcStyles as S,
  ArcNeuShadowStyles,
  ArcDrawingConfig as Config,
} from './arc.styles'
import type { ArcProps, ArcSegment, ComputedArcSegment } from './arc.types'

/**
 * Convert progress (0-1) to angle in radians
 */
function progressToAngle(progress: number): number {
  return Config.startAngleOffset + progress * Config.fullCircle
}

/**
 * Compute segment angles from normalized positions
 */
function computeSegmentAngles(segments: ArcSegment[]): ComputedArcSegment[] {
  return segments.map((segment) => ({
    ...segment,
    startAngle: Config.startAngleOffset + segment.start * Config.fullCircle,
    endAngle: Config.startAngleOffset + segment.end * Config.fullCircle,
  }))
}

/**
 * Create arc path for a given angle range
 */
function createArcPath(
  centerX: number,
  centerY: number,
  radius: number,
  startAngle: number,
  endAngle: number
): ReturnType<typeof Skia.Path.Make> {
  const path = Skia.Path.Make()

  // Calculate start point
  const startX = centerX + radius * Math.cos(startAngle)
  const startY = centerY + radius * Math.sin(startAngle)

  path.moveTo(startX, startY)

  // Add arc
  const sweepAngle = endAngle - startAngle
  const largeArc = Math.abs(sweepAngle) > Math.PI

  const endX = centerX + radius * Math.cos(endAngle)
  const endY = centerY + radius * Math.sin(endAngle)

  // Use arcTo for smooth arc
  path.arcToOval(
    Skia.XYWHRect(
      centerX - radius,
      centerY - radius,
      radius * 2,
      radius * 2
    ),
    (startAngle * 180) / Math.PI,
    (sweepAngle * 180) / Math.PI,
    false
  )

  return path
}

/**
 * Arc component for circular progress visualization
 *
 * @example
 * ```tsx
 * <Arc
 *   progress={0.75}
 *   segments={[
 *     { start: 0, end: 0.25, color: '#22C55E' },
 *     { start: 0.25, end: 0.5, color: '#F59E0B' },
 *   ]}
 *   showMarker
 *   neumorphic
 *   accessibilityLabel={t('fasting.progress')}
 * >
 *   <Text>75%</Text>
 * </Arc>
 * ```
 */
export function Arc({
  progress,
  segments,
  strokeWidth = Config.defaultStrokeWidth,
  size = Config.defaultSize,
  showMarker = false,
  neumorphic = false,
  children,
  className,
  accessibilityLabel,
  accessibilityHint,
  style,
  ...props
}: ArcProps) {
  // Animated progress value
  const animatedProgress = useSharedValue(0)

  // Animate progress changes
  useAnimatedReaction(
    () => progress,
    (currentProgress) => {
      animatedProgress.value = withTiming(currentProgress, {
        duration: 500,
        easing: Easing.out(Easing.cubic),
      })
    },
    [progress]
  )

  // Compute dimensions
  const center = size / 2
  const radius = (size - strokeWidth) / 2

  // Compute segment angles if provided
  const computedSegments = useMemo(
    () => (segments ? computeSegmentAngles(segments) : []),
    [segments]
  )

  // Create background track path (full circle)
  const trackPath = useMemo(
    () =>
      createArcPath(
        center,
        center,
        radius,
        Config.startAngleOffset,
        Config.startAngleOffset + Config.fullCircle - 0.001
      ),
    [center, radius]
  )

  // Create progress path
  const progressPath = useMemo(() => {
    if (progress <= 0) return null
    const endAngle = progressToAngle(Math.min(progress, 1))
    return createArcPath(center, center, radius, Config.startAngleOffset, endAngle)
  }, [center, radius, progress])

  // Calculate marker position
  const markerPosition = useMemo(() => {
    if (!showMarker) return null
    const angle = progressToAngle(Math.min(progress, 1))
    return {
      x: center + radius * Math.cos(angle),
      y: center + radius * Math.sin(angle),
    }
  }, [showMarker, progress, center, radius])

  // Container styles
  const containerClasses = cn(
    neumorphic ? S.containerNeumorphic : S.container,
    className
  )

  const containerStyles = [
    { width: size, height: size },
    neumorphic && ArcNeuShadowStyles.raised,
    style,
  ]

  // Build accessibility description from segments
  const segmentDescription = useMemo(() => {
    if (!segments) return ''
    return segments
      .filter((seg) => seg.label)
      .map((seg) => seg.label)
      .join(', ')
  }, [segments])

  return (
    <View
      className={containerClasses}
      style={containerStyles}
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(progress * 100),
        text: segmentDescription || `${Math.round(progress * 100)}%`,
      }}
      {...props}
    >
      <Canvas style={styles.canvas}>
        {/* Background track */}
        <Path
          path={trackPath}
          style="stroke"
          strokeWidth={strokeWidth}
          strokeCap={Config.strokeCap as StrokeCap}
          color="rgba(128, 128, 128, 0.15)"
        />

        {/* Segment arcs (if provided) */}
        {computedSegments.map((segment, index) => {
          const segmentPath = createArcPath(
            center,
            center,
            radius,
            segment.startAngle,
            segment.endAngle
          )
          return (
            <Path
              key={`segment-${index}`}
              path={segmentPath}
              style="stroke"
              strokeWidth={strokeWidth}
              strokeCap={Config.strokeCap as StrokeCap}
              color={segment.color}
              opacity={progress >= segment.start ? 1 : 0.3}
            />
          )
        })}

        {/* Progress arc (when no segments) */}
        {!segments && progressPath && (
          <Path
            path={progressPath}
            style="stroke"
            strokeWidth={strokeWidth}
            strokeCap={Config.strokeCap as StrokeCap}
            color="#00af66"
          />
        )}

        {/* Progress marker */}
        {showMarker && markerPosition && (
          <Circle
            cx={markerPosition.x}
            cy={markerPosition.y}
            r={strokeWidth * Config.markerRadiusMultiplier}
            color="#FFFFFF"
          />
        )}
      </Canvas>

      {/* Center content */}
      {children && (
        <View
          className={S.centerContent}
          style={styles.centerContent}
          accessibilityElementsHidden
        >
          {children}
        </View>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
  },
  centerContent: {
    ...StyleSheet.absoluteFillObject,
  },
})
