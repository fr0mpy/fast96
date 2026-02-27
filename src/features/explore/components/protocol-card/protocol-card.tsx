/**
 * ProtocolCard component
 * Displays a single fasting protocol in a card
 */

import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'
import { Card } from '@/ui/components/display/card'
import { cn } from '@/lib/utils/cn'
import { ProtocolCardStyles as S } from './protocol-card.styles'
import type { ProtocolCardProps } from './types'

/**
 * ProtocolCard component
 *
 * Displays a fasting protocol with icon, title, duration, and difficulty.
 *
 * @example
 * ```tsx
 * <ProtocolCard
 *   protocol={FASTING_PROTOCOLS[0]}
 *   onPress={(p) => startFast(p.targetHours)}
 * />
 * ```
 */
export function ProtocolCard({ protocol, onPress }: ProtocolCardProps) {
  const { t } = useTranslation()

  const difficultyClass = {
    beginner: S.difficultyBeginner,
    intermediate: S.difficultyIntermediate,
    advanced: S.difficultyAdvanced,
  }[protocol.difficulty]

  return (
    <View className={S.container}>
      <Pressable
        onPress={() => onPress(protocol)}
        accessibilityRole="button"
        accessibilityLabel={`${t(protocol.titleKey)}, ${protocol.targetHours} ${t('profile.stats.hours')}, ${t(`explore.protocols.difficulty.${protocol.difficulty}`)}`}
      >
        <Card variant="neu-flat" className={S.card}>
          <View
            className={S.iconContainer}
            style={{ backgroundColor: `${protocol.color}20` }}
          >
            <Ionicons
              name={protocol.icon as keyof typeof Ionicons.glyphMap}
              size={24}
              color={protocol.color}
            />
          </View>
          <Text className={S.title} numberOfLines={2}>
            {t(protocol.titleKey)}
          </Text>
          <Text className={S.hours}>{protocol.targetHours}h</Text>
          <Text className={cn(S.difficulty, difficultyClass)}>
            {t(`explore.protocols.difficulty.${protocol.difficulty}`)}
          </Text>
        </Card>
      </Pressable>
    </View>
  )
}
