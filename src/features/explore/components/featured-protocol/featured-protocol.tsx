/**
 * FeaturedProtocol component
 * Hero card for the featured fasting protocol
 */

import { View, Text } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'
import { Card } from '@/ui/components/display/card'
import { Button } from '@/ui/components/form/button'
import { FeaturedProtocolStyles as S } from './featured-protocol.styles'
import type { FeaturedProtocolProps } from './types'

/**
 * FeaturedProtocol component
 *
 * Displays a highlighted fasting protocol with a call-to-action button.
 *
 * @example
 * ```tsx
 * <FeaturedProtocol
 *   protocol={FEATURED_PROTOCOL}
 *   onStart={(p) => startFast(p.targetHours)}
 * />
 * ```
 */
export function FeaturedProtocol({ protocol, onStart }: FeaturedProtocolProps) {
  const { t } = useTranslation()

  return (
    <View className={S.container}>
      <Text className={S.sectionTitle}>{t('explore.featured.title')}</Text>
      <Card variant="neu-raised" className={S.card}>
        <View className={S.content}>
          <View
            className={S.iconContainer}
            style={{ backgroundColor: `${protocol.color}20` }}
          >
            <Ionicons
              name={protocol.icon as keyof typeof Ionicons.glyphMap}
              size={32}
              color={protocol.color}
            />
          </View>
          <View className={S.textContainer}>
            <Text className={S.title}>{t(protocol.titleKey)}</Text>
            <Text className={S.description} numberOfLines={2}>
              {t(protocol.descriptionKey)}
            </Text>
            <Text className={S.hours}>
              {protocol.targetHours} {t('profile.stats.hours')}
            </Text>
          </View>
        </View>
        <Button
          variant="primary"
          className={S.button}
          onPress={() => onStart(protocol)}
          accessibilityLabel={t('explore.featured.startButton')}
        >
          {t('explore.featured.startButton')}
        </Button>
      </Card>
    </View>
  )
}
