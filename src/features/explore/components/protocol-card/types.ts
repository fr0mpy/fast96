/**
 * ProtocolCard types
 */

import type { FastingProtocol } from '../../constants/protocols.constants'

export interface ProtocolCardProps {
  /** The protocol to display */
  protocol: FastingProtocol
  /** Press handler */
  onPress: (protocol: FastingProtocol) => void
}
