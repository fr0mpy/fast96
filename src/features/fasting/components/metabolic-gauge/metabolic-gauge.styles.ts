/**
 * MetabolicGauge component styles
 * NativeWind classes for the metabolic marker gauge visualization
 */

export const MetabolicGaugeStyles = {
  /** Container wrapper */
  container: 'items-center justify-center',

  /** Center content wrapper */
  centerContent: 'items-center justify-center gap-0.5',

  /** Value display text */
  value: 'text-lg font-bold',

  /** Value colors by type */
  valueColors: {
    insulin: {
      high: 'text-red-500',
      medium: 'text-amber-500',
      low: 'text-green-500',
    },
    ketone: {
      low: 'text-gray-500',
      medium: 'text-green-500',
      high: 'text-teal-500',
    },
  },

  /** Unit text */
  unit: 'text-xs text-muted',

  /** Label text */
  label: 'text-xs font-medium text-foreground',
} as const
