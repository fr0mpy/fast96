/**
 * FastingTimeline component styles
 * NativeWind classes for the fasting progress visualization
 */

export const FastingTimelineStyles = {
  /** Container wrapper */
  container: 'items-center justify-center',

  /** Center content wrapper */
  centerContent: 'items-center justify-center gap-1',

  /** Current stage label */
  stageLabel: 'text-lg font-semibold text-foreground text-center',

  /** Elapsed time display */
  elapsedTime: 'text-3xl font-bold text-primary',

  /** Time unit suffix */
  timeUnit: 'text-sm font-medium text-muted',

  /** Next stage info text */
  nextStageText: 'text-xs text-muted text-center',

  /** Next stage highlight */
  nextStageHighlight: 'text-xs font-medium text-foreground',
} as const
