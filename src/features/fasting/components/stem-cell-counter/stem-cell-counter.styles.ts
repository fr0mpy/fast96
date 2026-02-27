/**
 * StemCellCounter component styles
 * NativeWind classes for the stem cell regeneration visualization
 */

/**
 * State-specific colors for arc and text
 */
export const StemCellColors = {
  /** Dormant state - cells not yet activating */
  dormant: '#6B7280',
  /** Activating state - IGF-1 suppression in progress */
  activating: '#F59E0B',
  /** Active state - full regeneration mode */
  active: '#22C55E',
} as const

export const StemCellCounterStyles = {
  /** Container wrapper */
  container: 'items-center justify-center',

  /** Center content wrapper */
  centerContent: 'items-center justify-center gap-0.5',

  /** State-specific style variants */
  states: {
    dormant: {
      arc: 'opacity-50',
      text: 'text-muted',
    },
    activating: {
      arc: '',
      text: 'text-amber-500',
    },
    active: {
      arc: '',
      text: 'text-green-500',
    },
  },

  /** Regeneration score counter */
  counter: 'text-2xl font-bold',

  /** Label text */
  label: 'text-xs font-medium text-foreground',

  /** State indicator label */
  stateLabel: 'text-xs font-medium mt-1',

  /** IGF-1 indicator container */
  igfContainer: 'flex-row items-center gap-1 mt-2',

  /** IGF-1 label text */
  igfLabel: 'text-xs text-muted',

  /** IGF-1 value text */
  igfValue: 'text-xs font-medium',
} as const
