/**
 * ProtocolGrid component
 * Grid layout of protocol cards
 */

import { View, Text } from 'react-native'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import { ProtocolCard } from '../protocol-card'
import { ProtocolGridStyles as S } from './protocol-grid.styles'
import type { ProtocolGridProps } from './types'

/**
 * ProtocolGrid component
 *
 * Displays a grid of fasting protocol cards.
 *
 * @example
 * ```tsx
 * <ProtocolGrid
 *   protocols={FASTING_PROTOCOLS}
 *   onProtocolPress={(p) => handleSelect(p)}
 * />
 * ```
 */
export function ProtocolGrid({
  protocols,
  onProtocolPress,
  className,
}: ProtocolGridProps) {
  const { t } = useTranslation()

  return (
    <View className={cn(S.container, className)}>
      <Text className={S.sectionTitle}>{t('explore.protocols.title')}</Text>
      <View
        className={S.grid}
        accessibilityRole="list"
        accessibilityLabel={t('explore.protocols.title')}
      >
        {protocols.map((protocol) => (
          <ProtocolCard
            key={protocol.id}
            protocol={protocol}
            onPress={onProtocolPress}
          />
        ))}
      </View>
    </View>
  )
}
