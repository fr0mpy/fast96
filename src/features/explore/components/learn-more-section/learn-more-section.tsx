/**
 * LearnMoreSection component
 * Educational content links
 */

import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTranslation } from 'react-i18next'
import { Card } from '@/ui/components/display/card'
import { useTheme } from '@/ui/theming'
import { cn } from '@/lib/utils/cn'
import { LearnMoreSectionStyles as S } from './learn-more-section.styles'
import type { LearnMoreItem, LearnMoreSectionProps } from './types'

/**
 * Educational content items
 */
const LEARN_MORE_ITEMS: LearnMoreItem[] = [
  {
    id: 'stages',
    titleKey: 'explore.learnMore.stages',
    descriptionKey: 'explore.learnMore.stagesDesc',
    icon: 'analytics-outline',
  },
  {
    id: 'benefits',
    titleKey: 'explore.learnMore.benefits',
    descriptionKey: 'explore.learnMore.benefitsDesc',
    icon: 'heart-outline',
  },
  {
    id: 'break-fast',
    titleKey: 'explore.learnMore.breakFast',
    descriptionKey: 'explore.learnMore.breakFastDesc',
    icon: 'nutrition-outline',
  },
]

/**
 * LearnMoreSection component
 *
 * Displays educational content links.
 */
export function LearnMoreSection({ onItemPress, className }: LearnMoreSectionProps) {
  const { t } = useTranslation()
  const { colors } = useTheme()

  return (
    <View className={cn(S.container, className)}>
      <Text className={S.sectionTitle}>{t('explore.learnMore.title')}</Text>
      <Card variant="neu-flat">
        {LEARN_MORE_ITEMS.map((item, index) => (
          <Pressable
            key={item.id}
            onPress={() => onItemPress(item.id)}
            accessibilityRole="button"
            accessibilityLabel={t(item.titleKey)}
          >
            <View
              className={cn(
                S.row,
                index === LEARN_MORE_ITEMS.length - 1 && S.rowLast
              )}
            >
              <View className={S.iconContainer}>
                <Ionicons
                  name={item.icon as keyof typeof Ionicons.glyphMap}
                  size={20}
                  color={colors.primary}
                />
              </View>
              <View className={S.textContainer}>
                <Text className={S.title}>{t(item.titleKey)}</Text>
                <Text className={S.description}>{t(item.descriptionKey)}</Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={colors.muted}
              />
            </View>
          </Pressable>
        ))}
      </Card>
    </View>
  )
}
