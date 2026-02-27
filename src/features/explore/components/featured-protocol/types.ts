/**
 * FeaturedProtocol types
 */

import type { FastingProtocol } from '../../constants/protocols.constants'

export interface FeaturedProtocolProps {
  /** The featured protocol to display */
  protocol: FastingProtocol
  /** Handler when "Start" is pressed */
  onStart: (protocol: FastingProtocol) => void
}
