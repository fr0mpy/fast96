/**
 * SettingsRow component
 * Individual settings row with optional toggle
 */

import { View, Text, Pressable, Switch } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Card } from '@/ui/components/display/card'
import { useTheme } from '@/ui/theming'
import { cn } from '@/lib/utils/cn'
import { SettingsRowStyles as S } from './settings-row.styles'
import type { SettingsRowProps, SettingsSectionProps } from './types'

/**
 * Individual settings row
 */
export function SettingsRow({
  label,
  description,
  value,
  isToggle,
  toggleValue,
  onToggle,
  onPress,
  isLast,
  isDestructive,
}: SettingsRowProps) {
  const { colors } = useTheme()

  const content = (
    <View className={cn(S.row, isLast && S.rowLast)}>
      <View className={S.labelContainer}>
        <Text className={cn(S.label, isDestructive && S.destructiveLabel)}>
          {label}
        </Text>
        {description && <Text className={S.description}>{description}</Text>}
      </View>

      {isToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: colors.border, true: colors.primary }}
          thumbColor="#FFFFFF"
          accessibilityLabel={label}
          accessibilityState={{ checked: toggleValue }}
        />
      ) : (
        <>
          {value && <Text className={S.value}>{value}</Text>}
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.muted}
            style={{ marginLeft: 8 }}
          />
        </>
      )}
    </View>
  )

  if (isToggle) {
    return content
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${label}${value ? `, ${value}` : ''}`}
    >
      {content}
    </Pressable>
  )
}

/**
 * Settings section with title and card container
 */
export function SettingsSection({ title, children, className }: SettingsSectionProps) {
  return (
    <View className={cn(S.container, className)}>
      <Text className={S.sectionTitle}>{title}</Text>
      <Card variant="neu-flat">{children}</Card>
    </View>
  )
}
