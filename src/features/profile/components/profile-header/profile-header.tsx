/**
 * ProfileHeader component
 * Displays user avatar and name
 */

import { View, Text } from 'react-native'
import { Image } from 'expo-image'
import { useTranslation } from 'react-i18next'
import { cn } from '@/lib/utils/cn'
import { ProfileHeaderStyles as S } from './profile-header.styles'
import type { ProfileHeaderProps } from './types'

/**
 * Gets initials from a display name
 */
function getInitials(name: string): string {
  const parts = name.trim().split(' ')
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase()
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

/**
 * ProfileHeader component
 *
 * Displays the user's avatar (or initials) and display name.
 *
 * @example
 * ```tsx
 * <ProfileHeader
 *   displayName="John Doe"
 *   avatarUrl="https://example.com/avatar.jpg"
 * />
 * ```
 */
export function ProfileHeader({
  displayName,
  avatarUrl,
  className,
}: ProfileHeaderProps) {
  const { t } = useTranslation()
  const initials = getInitials(displayName)

  return (
    <View
      className={cn(S.container, className)}
      accessibilityRole="header"
      accessibilityLabel={displayName}
    >
      {avatarUrl ? (
        <Image
          source={{ uri: avatarUrl }}
          className={S.avatarImage}
          contentFit="cover"
          accessibilityLabel={t('profile.header.editProfile')}
        />
      ) : (
        <View
          className={S.avatar}
          accessibilityLabel={t('profile.header.editProfile')}
        >
          <Text className={S.avatarInitials}>{initials}</Text>
        </View>
      )}
      <Text className={S.name}>{displayName}</Text>
      <Text className={S.subtitle}>{t('profile.subtitle')}</Text>
    </View>
  )
}
