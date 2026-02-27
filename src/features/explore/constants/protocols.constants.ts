/**
 * Fasting protocol definitions
 */

export type ProtocolDifficulty = 'beginner' | 'intermediate' | 'advanced'

export interface FastingProtocol {
  /** Unique protocol ID */
  id: string
  /** Translation key for title */
  titleKey: string
  /** Translation key for description */
  descriptionKey: string
  /** Target duration in hours */
  targetHours: number
  /** Protocol difficulty level */
  difficulty: ProtocolDifficulty
  /** Brand color for the protocol */
  color: string
  /** Icon name from Ionicons */
  icon: string
}

/**
 * All available fasting protocols
 */
export const FASTING_PROTOCOLS: FastingProtocol[] = [
  {
    id: 'intermittent-16-8',
    titleKey: 'explore.protocols.168.title',
    descriptionKey: 'explore.protocols.168.description',
    targetHours: 16,
    difficulty: 'beginner',
    color: '#3B82F6', // blue
    icon: 'time-outline',
  },
  {
    id: 'omad',
    titleKey: 'explore.protocols.omad.title',
    descriptionKey: 'explore.protocols.omad.description',
    targetHours: 24,
    difficulty: 'beginner',
    color: '#22C55E', // green
    icon: 'restaurant-outline',
  },
  {
    id: '36h-fast',
    titleKey: 'explore.protocols.36h.title',
    descriptionKey: 'explore.protocols.36h.description',
    targetHours: 36,
    difficulty: 'intermediate',
    color: '#EAB308', // yellow
    icon: 'flash-outline',
  },
  {
    id: '48h-fast',
    titleKey: 'explore.protocols.48h.title',
    descriptionKey: 'explore.protocols.48h.description',
    targetHours: 48,
    difficulty: 'intermediate',
    color: '#F97316', // orange
    icon: 'leaf-outline',
  },
  {
    id: '72h-fast',
    titleKey: 'explore.protocols.72h.title',
    descriptionKey: 'explore.protocols.72h.description',
    targetHours: 72,
    difficulty: 'advanced',
    color: '#A855F7', // purple
    icon: 'sparkles-outline',
  },
  {
    id: '96h-protocol',
    titleKey: 'explore.protocols.96h.title',
    descriptionKey: 'explore.protocols.96h.description',
    targetHours: 96,
    difficulty: 'advanced',
    color: '#EF4444', // red
    icon: 'trophy-outline',
  },
] as const

/**
 * Default featured protocol (16:8 for beginners)
 */
export const FEATURED_PROTOCOL = FASTING_PROTOCOLS[0]
