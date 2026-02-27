/**
 * TabIcon component types
 */

import type { TabName } from '../../constants/tabs.constants'

export interface TabIconProps {
  /** Which tab this icon represents */
  name: TabName
  /** Whether the tab is currently focused */
  focused: boolean
  /** The tint color from the tab bar */
  color: string
  /** Optional size override */
  size?: number
}
