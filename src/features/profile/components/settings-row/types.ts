/**
 * SettingsRow types
 */

export interface SettingsRowProps {
  /** Label text */
  label: string
  /** Optional description text */
  description?: string
  /** Current value to display */
  value?: string
  /** Whether this is a toggle row */
  isToggle?: boolean
  /** Toggle state (if isToggle) */
  toggleValue?: boolean
  /** Toggle change handler */
  onToggle?: (value: boolean) => void
  /** Press handler (for non-toggle rows) */
  onPress?: () => void
  /** Whether this is the last row (no border) */
  isLast?: boolean
  /** Whether this is a destructive action */
  isDestructive?: boolean
}

export interface SettingsSectionProps {
  /** Section title */
  title: string
  /** Child rows */
  children: React.ReactNode
  /** Additional class names */
  className?: string
}
