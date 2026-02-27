/**
 * Explore tab screen
 * Discover fasting protocols and learn more about fasting
 */

import { ScrollView, View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { useTranslation } from 'react-i18next'
import { useFastingTimerStore } from '@/stores/fasting-timer-store'
import {
  FeaturedProtocol,
  ProtocolGrid,
  LearnMoreSection,
  FASTING_PROTOCOLS,
  FEATURED_PROTOCOL,
  type FastingProtocol,
} from '@/features/explore'

/**
 * Explore screen with fasting protocols and educational content
 */
export default function ExploreScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const startFast = useFastingTimerStore((state) => state.startFast)

  const handleStartProtocol = (protocol: FastingProtocol) => {
    // Start a fast with the selected protocol's target hours
    startFast(protocol.targetHours)
    // Navigate back to home to see the timer
    router.push('/')
  }

  const handleProtocolPress = (protocol: FastingProtocol) => {
    // TODO: Navigate to protocol detail screen
    // For now, just start the fast
    handleStartProtocol(protocol)
  }

  const handleLearnMorePress = (id: string) => {
    // TODO: Navigate to educational content
    console.log('Learn more:', id)
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-4 py-6">
          <Text className="text-2xl font-bold text-foreground">
            {t('explore.title')}
          </Text>
          <Text className="text-base text-muted mt-1">
            {t('explore.subtitle')}
          </Text>
        </View>

        {/* Featured Protocol */}
        <FeaturedProtocol
          protocol={FEATURED_PROTOCOL}
          onStart={handleStartProtocol}
        />

        {/* All Protocols Grid */}
        <ProtocolGrid
          protocols={FASTING_PROTOCOLS}
          onProtocolPress={handleProtocolPress}
        />

        {/* Learn More Section */}
        <LearnMoreSection onItemPress={handleLearnMorePress} />
      </ScrollView>
    </SafeAreaView>
  )
}
