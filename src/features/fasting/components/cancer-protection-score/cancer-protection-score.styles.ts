/**
 * CancerProtectionScore component styles
 * NativeWind classes for the cancer protection visualization
 */

/**
 * Gets the arc/text color based on overall protection score
 *
 * @param score - Protection score (0-1)
 * @returns Hex color string
 */
export function getScoreColor(score: number): string {
  if (score < 0.25) return '#6B7280' // Gray - Low
  if (score < 0.5) return '#F59E0B' // Amber - Medium
  if (score < 0.75) return '#22C55E' // Green - High
  return '#14B8A6' // Teal - Optimal
}

/**
 * Gets the text color class based on overall protection score
 *
 * @param score - Protection score (0-1)
 * @returns NativeWind color class
 */
export function getScoreColorClass(score: number): string {
  if (score < 0.25) return 'text-gray-500'
  if (score < 0.5) return 'text-amber-500'
  if (score < 0.75) return 'text-green-500'
  return 'text-teal-500'
}

export const CancerProtectionScoreStyles = {
  /** Container wrapper */
  container: 'items-center justify-center',

  /** Center content wrapper within arc */
  centerContent: 'items-center justify-center gap-0.5',

  /** Main score value text */
  scoreValue: 'text-3xl font-bold',

  /** Score label text */
  scoreLabel: 'text-xs font-medium text-foreground',

  /** Factor breakdown container */
  factorsContainer: 'mt-4 w-full gap-2',

  /** Individual factor row */
  factorRow: 'flex-row items-center gap-2',

  /** Factor label text */
  factorLabel: 'text-xs text-muted flex-1',

  /** Factor progress bar background */
  factorBarBg: 'flex-1 h-1.5 bg-muted/20 rounded-full overflow-hidden',

  /** Factor progress bar fill */
  factorBarFill: 'h-full rounded-full',

  /** Factor percentage value */
  factorValue: 'text-xs font-medium w-8 text-right',

  /** Score color class variants */
  scoreColors: {
    low: 'text-gray-500',
    medium: 'text-amber-500',
    high: 'text-green-500',
    optimal: 'text-teal-500',
  },
} as const
