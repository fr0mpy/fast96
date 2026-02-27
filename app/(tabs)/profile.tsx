/**
 * Profile tab screen
 * Displays user info, fasting stats, achievements, and settings
 */

import { ScrollView, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useTranslation } from 'react-i18next'
import { useUserProfileStore } from '@/stores/user-profile-store'
import { useTheme } from '@/ui/theming'
import {
  ProfileHeader,
  StatsCard,
  AchievementsList,
  SettingsRow,
  SettingsSection,
  useFastingStats,
  useAchievements,
} from '@/features/profile'

/**
 * Profile screen with user info, stats, achievements, and settings
 */
export default function ProfileScreen() {
  const { t } = useTranslation()
  const { mode, setMode } = useTheme()
  const stats = useFastingStats()
  const achievements = useAchievements()

  const { profile, updatePreferences, signOut } = useUserProfileStore()

  const handleThemePress = () => {
    // Cycle through themes: light -> dark -> system
    const nextMode = mode === 'light' ? 'dark' : mode === 'dark' ? 'system' : 'light'
    setMode(nextMode)
  }

  const handleNotificationsToggle = (enabled: boolean) => {
    updatePreferences({ notificationsEnabled: enabled })
  }

  const handleSignOut = () => {
    Alert.alert(
      t('profile.settings.signOut'),
      t('profile.settings.signOutConfirm'),
      [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('profile.settings.signOut'), style: 'destructive', onPress: signOut },
      ]
    )
  }

  const getThemeLabel = () => {
    switch (mode) {
      case 'light':
        return t('profile.settings.themeLight')
      case 'dark':
        return t('profile.settings.themeDark')
      default:
        return t('profile.settings.themeSystem')
    }
  }

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <ProfileHeader
          displayName={profile.displayName}
          avatarUrl={profile.avatarUrl}
        />

        <StatsCard stats={stats} />

        <AchievementsList achievements={achievements} />

        <SettingsSection title={t('profile.settings.title')}>
          <SettingsRow
            label={t('profile.settings.theme')}
            value={getThemeLabel()}
            onPress={handleThemePress}
          />
          <SettingsRow
            label={t('profile.settings.notifications')}
            description={t('profile.settings.notificationsDesc')}
            isToggle
            toggleValue={profile.preferences.notificationsEnabled}
            onToggle={handleNotificationsToggle}
          />
          <SettingsRow
            label={t('profile.settings.defaultTarget')}
            description={t('profile.settings.defaultTargetDesc')}
            value={`${profile.preferences.defaultTargetHours}h`}
            onPress={() => {
              // TODO: Open target picker
            }}
          />
          <SettingsRow
            label={t('profile.settings.units')}
            value={
              profile.preferences.units === 'metric'
                ? t('profile.settings.unitsMetric')
                : t('profile.settings.unitsImperial')
            }
            onPress={() => {
              // TODO: Open units picker
            }}
            isLast
          />
        </SettingsSection>

        <SettingsSection title="">
          <SettingsRow
            label={t('profile.settings.signOut')}
            onPress={handleSignOut}
            isDestructive
            isLast
          />
        </SettingsSection>
      </ScrollView>
    </SafeAreaView>
  )
}
