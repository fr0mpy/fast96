/**
 * ProtocolGrid types
 */

import type { FastingProtocol } from '../../constants/protocols.constants'

export interface ProtocolGridProps {
  /** Protocols to display */
  protocols: FastingProtocol[]
  /** Press handler for each protocol */
  onProtocolPress: (protocol: FastingProtocol) => void
  /** Additional class names */
  className?: string
}
