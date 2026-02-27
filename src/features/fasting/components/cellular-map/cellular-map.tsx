/**
 * CellularMap component
 * Wrapper around BodySilhouette with organ activity visualization and detail cards
 */

import { useCallback, useEffect } from 'react'
import { View } from 'react-native'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import { BodySilhouette, BodySilhouetteConfig } from '@/ui/primitives/body-silhouette'
import { useOrganActivity } from '../../hooks/useOrganActivity'
import { OrganDetailCard } from './organ-detail-card'
import { CellularMapStyles as S } from './cellular-map.styles'
import type { CellularMapProps } from './cellular-map.types'
import type { OrganId } from '../../types/fasting.types'

/**
 * Default size for the body silhouette
 */
const DEFAULT_SIZE = BodySilhouetteConfig.defaultSize

/**
 * CellularMap component
 * Displays a 3D body visualization with organ activity highlights
 * based on the current fasting duration
 *
 * @example
 * ```tsx
 * function FastingScreen() {
 *   const { elapsedHours } = useFastingTimer()
 *
 *   return (
 *     <View>
 *       <CellularMap
 *         elapsedHours={elapsedHours}
 *         showDetailCard
 *       />
 *     </View>
 *   )
 * }
 * ```
 */
export function CellularMap({
  elapsedHours,
  className,
  onOrganSelect,
  showDetailCard = true,
  size = DEFAULT_SIZE,
  style,
  ...props
}: CellularMapProps) {
  const { t } = useTranslation()

  // Get organ highlights and selection state from hook
  const {
    highlights,
    selectedOrgan,
    setSelectedOrgan,
    getOrganActivity,
    activityCategory,
  } = useOrganActivity(elapsedHours)

  // Notify parent when organ selection changes
  useEffect(() => {
    onOrganSelect?.(selectedOrgan)
  }, [selectedOrgan, onOrganSelect])

  // Handle organ press
  const handleOrganPress = useCallback(
    (organ: OrganId) => {
      // Toggle selection if same organ, otherwise select new organ
      setSelectedOrgan(selectedOrgan === organ ? null : organ)
    },
    [selectedOrgan, setSelectedOrgan]
  )

  // Handle detail card close
  const handleCloseDetail = useCallback(() => {
    setSelectedOrgan(null)
  }, [setSelectedOrgan])

  // Calculate container height including space for detail card
  const containerHeight = showDetailCard && selectedOrgan
    ? size.height + 160 // Extra space for detail card
    : size.height

  return (
    <View
      className={cn(S.container, className)}
      style={[{ width: size.width, minHeight: containerHeight }, style]}
      {...props}
    >
      {/* Body silhouette wrapper */}
      <View className={S.silhouetteWrapper}>
        <BodySilhouette
          highlights={highlights}
          onOrganPress={handleOrganPress}
          size={size}
          accessibilityLabel={t('fasting.bodyVisualization', {
            hours: Math.round(elapsedHours),
          })}
        />
      </View>

      {/* Organ detail card */}
      {showDetailCard && selectedOrgan && (
        <View className={S.detailOverlay}>
          <OrganDetailCard
            organ={selectedOrgan}
            activityLevel={getOrganActivity(selectedOrgan)}
            activityCategory={activityCategory}
            onClose={handleCloseDetail}
          />
        </View>
      )}
    </View>
  )
}
