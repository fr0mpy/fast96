/**
 * BodySilhouette primitive component
 * 3D body visualization with highlighted organs using Three.js
 */

import { useMemo, useRef, Suspense } from 'react'
import { View, StyleSheet, ActivityIndicator, Pressable } from 'react-native'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import type { OrganId, OrganHighlight } from '@/features/fasting/types/fasting.types'
import {
  BodySilhouetteStyles as S,
  BodySilhouetteConfig as Config,
} from './body-silhouette.styles'
import {
  ORGAN_CONFIGS,
  organPositionToWorld,
  organScaleToWorld,
} from './organs'
import type {
  BodySilhouetteProps,
  OrganMeshProps,
  BodyMeshProps,
} from './body-silhouette.types'

/**
 * Body outline mesh component
 * Renders a simple capsule shape for the body silhouette
 */
function BodyMesh({ opacity = Config.materials.bodyOpacity }: BodyMeshProps) {
  const bodyRef = useRef<THREE.Mesh>(null)
  const headRef = useRef<THREE.Mesh>(null)

  return (
    <group>
      {/* Body capsule */}
      <mesh ref={bodyRef} position={[0, 0, 0]}>
        <capsuleGeometry
          args={[
            Config.bodyDimensions.radius,
            Config.bodyDimensions.height - Config.bodyDimensions.radius * 2,
            8,
            16,
          ]}
        />
        <meshStandardMaterial
          color={Config.materials.bodyColor}
          transparent
          opacity={opacity}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Head sphere */}
      <mesh
        ref={headRef}
        position={[
          0,
          Config.bodyDimensions.height / 2 + Config.headDimensions.yOffset,
          0,
        ]}
      >
        <sphereGeometry args={[Config.headDimensions.radius, 16, 16]} />
        <meshStandardMaterial
          color={Config.materials.bodyColor}
          transparent
          opacity={opacity}
        />
      </mesh>
    </group>
  )
}

/**
 * Individual organ mesh with glow effect
 */
function OrganMesh({ organ, glow, color, onPress }: OrganMeshProps) {
  const meshRef = useRef<THREE.Mesh>(null)
  const organConfig = ORGAN_CONFIGS[organ]

  // Calculate world position
  const position = useMemo(
    () => organPositionToWorld(organConfig.position, Config.bodyDimensions.height),
    [organConfig.position]
  )

  // Calculate world scale
  const scale = useMemo(
    () => organScaleToWorld(organConfig.scale, Config.bodyScale),
    [organConfig.scale]
  )

  // Animate glow pulsing
  useFrame((state) => {
    if (meshRef.current && glow > 0) {
      const material = meshRef.current.material as THREE.MeshStandardMaterial
      const pulse = Math.sin(state.clock.elapsedTime * Config.glow.pulseSpeed * Math.PI) * 0.3 + 0.7
      const intensity =
        Config.glow.minIntensity +
        (Config.glow.maxIntensity - Config.glow.minIntensity) * glow * pulse

      material.emissiveIntensity = intensity
    }
  })

  // Determine the color to use
  const displayColor = glow > 0 ? color : organConfig.baseColor
  const emissiveColor = glow > 0 ? color : '#000000'

  return (
    <mesh
      ref={meshRef}
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation()
        onPress?.()
      }}
    >
      <sphereGeometry args={[1, 16, 16]} />
      <meshStandardMaterial
        color={displayColor}
        emissive={emissiveColor}
        emissiveIntensity={glow > 0 ? glow * Config.glow.maxIntensity * 0.5 : 0}
        roughness={Config.materials.organRoughness}
        metalness={Config.materials.organMetalness}
        transparent
        opacity={0.85}
      />
    </mesh>
  )
}

/**
 * Scene lighting setup
 */
function SceneLighting() {
  return (
    <>
      <ambientLight intensity={Config.lighting.ambient.intensity} />
      <pointLight
        position={Config.lighting.point.position}
        intensity={Config.lighting.point.intensity}
      />
      <pointLight
        position={Config.lighting.fill.position}
        intensity={Config.lighting.fill.intensity}
      />
    </>
  )
}

/**
 * 3D scene content
 */
function Scene({
  highlights,
  onOrganPress,
}: {
  highlights: OrganHighlight[]
  onOrganPress?: (organ: OrganId) => void
}) {
  // Create a lookup map for highlights
  const highlightMap = useMemo(() => {
    const map = new Map<OrganId, OrganHighlight>()
    for (const highlight of highlights) {
      map.set(highlight.organ, highlight)
    }
    return map
  }, [highlights])

  // Get all organs to render
  const organs = useMemo(() => {
    return Object.values(ORGAN_CONFIGS).map((config) => {
      const highlight = highlightMap.get(config.id)
      return {
        id: config.id,
        glow: highlight?.glow ?? 0,
        color: highlight?.color ?? config.baseColor,
      }
    })
  }, [highlightMap])

  return (
    <>
      <SceneLighting />
      <BodyMesh />
      {organs.map((organ) => (
        <OrganMesh
          key={organ.id}
          organ={organ.id}
          glow={organ.glow}
          color={organ.color}
          onPress={() => onOrganPress?.(organ.id)}
        />
      ))}
    </>
  )
}

/**
 * Loading fallback for 3D canvas
 */
function LoadingFallback() {
  const { t } = useTranslation()

  return (
    <View className={S.loading} style={StyleSheet.absoluteFill}>
      <ActivityIndicator
        size="large"
        color="#00af66"
        accessibilityLabel={t('accessibility.loading')}
      />
    </View>
  )
}

/**
 * BodySilhouette component
 * Renders a 3D body outline with highlighted organs
 *
 * @example
 * ```tsx
 * <BodySilhouette
 *   highlights={[
 *     { organ: 'liver', glow: 0.8, color: '#22C55E' },
 *     { organ: 'brain', glow: 0.6, color: '#8B5CF6' },
 *   ]}
 *   onOrganPress={(organ) => setSelectedOrgan(organ)}
 *   accessibilityLabel={t('fasting.bodyVisualization')}
 * />
 * ```
 */
export function BodySilhouette({
  highlights,
  onOrganPress,
  size = Config.defaultSize,
  className,
  accessibilityLabel,
  style,
  ...props
}: BodySilhouetteProps) {
  const { t } = useTranslation()

  // Build accessibility description from highlighted organs
  const accessibilityValue = useMemo(() => {
    const activeOrgans = highlights
      .filter((h) => h.glow > 0)
      .map((h) => t(`fasting.organs.${h.organ}.name`))
      .join(', ')

    return activeOrgans || t('fasting.noActiveOrgans')
  }, [highlights, t])

  const containerClasses = cn(S.container, className)

  return (
    <View
      className={containerClasses}
      style={[{ width: size.width, height: size.height }, style]}
      accessibilityRole="image"
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={t('accessibility.tapOrganForDetails')}
      accessibilityValue={{ text: accessibilityValue }}
      {...props}
    >
      <Canvas
        camera={{
          position: Config.camera.position,
          fov: Config.camera.fov,
          near: Config.camera.near,
          far: Config.camera.far,
        }}
        style={styles.canvas}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          <Scene highlights={highlights} onOrganPress={onOrganPress} />
        </Suspense>
      </Canvas>
    </View>
  )
}

const styles = StyleSheet.create({
  canvas: {
    flex: 1,
  },
})
