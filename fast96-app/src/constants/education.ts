// Day-by-day education content for 96-hour fast

export interface DayInfo {
  day: number;
  title: string;
  hourRange: string;
  summary: string;
  whatsHappening: string[];
  whatToExpect: string[];
  tips: string[];
}

export const FAST_DAYS: DayInfo[] = [
  {
    day: 1,
    title: 'The Beginning',
    hourRange: '0-24 hours',
    summary: 'Your body transitions from fed to fasted state as glycogen stores deplete.',
    whatsHappening: [
      'Glycogen stores (stored glucose in liver and muscles) begin depleting',
      'Blood sugar and insulin levels start to drop',
      'Body begins shifting from glucose to fat burning',
      'Glucagon hormone increases to release stored glucose',
      'Growth hormone begins to rise',
    ],
    whatToExpect: [
      'Hunger peaks around usual meal times, then subsides',
      'Possible irritability or difficulty concentrating',
      'Energy dips as body adjusts',
      'Possible headaches if caffeine-dependent',
      'Sleep may be lighter than usual',
    ],
    tips: [
      'Stay hydrated - aim for at least 2-3 liters of water',
      'Keep busy to distract from hunger',
      'Light activity is fine, avoid intense exercise',
      'Consider electrolytes (sodium, potassium, magnesium)',
      'This is often the hardest day - it gets easier',
    ],
  },
  {
    day: 2,
    title: 'The Transition',
    hourRange: '24-48 hours',
    summary: 'Ketosis begins as your body switches to burning fat for fuel.',
    whatsHappening: [
      'Liver glycogen is nearly depleted',
      'Ketone production increases significantly',
      'Brain begins using ketones for energy',
      'Autophagy (cellular cleanup) starts accelerating',
      'Insulin reaches its lowest baseline levels',
    ],
    whatToExpect: [
      'Hunger often decreases compared to Day 1',
      '"Keto flu" symptoms possible: fatigue, headache, brain fog',
      'Breath may have slight acetone smell (ketones)',
      'Increased urination as body releases water',
      'Energy may fluctuate throughout the day',
    ],
    tips: [
      'Electrolytes become more important - replenish',
      'Rest if feeling fatigued',
      'Mental clarity often improves toward end of day',
      'Light walking can help with energy',
      'Journal how you feel - you\'re adapting',
    ],
  },
  {
    day: 3,
    title: 'Deep Ketosis',
    hourRange: '48-72 hours',
    summary: 'Full ketosis achieved. Autophagy intensifies and mental clarity often peaks.',
    whatsHappening: [
      'Deep ketosis - ketones are primary brain fuel',
      'Autophagy reaches significant levels',
      'Growth hormone continues rising (up to 5x baseline)',
      'Stem cell regeneration processes begin',
      'Inflammation markers typically decrease',
    ],
    whatToExpect: [
      'Hunger is often minimal or absent',
      'Mental clarity and focus may feel enhanced',
      'Steady, calm energy (no spikes or crashes)',
      'Possible feelings of euphoria or well-being',
      'Sleep may be shorter but more restful',
    ],
    tips: [
      'Many find this the easiest day mentally',
      'Great time for reflection, meditation, journaling',
      'Continue electrolytes consistently',
      'Avoid intense physical activity',
      'Start thinking about your refeed plan',
    ],
  },
  {
    day: 4,
    title: 'The Homestretch',
    hourRange: '72-96 hours',
    summary: 'Maximum autophagy and cellular renewal. You\'re approaching the finish line.',
    whatsHappening: [
      'Autophagy at peak levels',
      'Significant cellular cleanup and renewal',
      'Immune system regeneration processes active',
      'Stem cells continue regenerating',
      'Body is fully fat-adapted',
    ],
    whatToExpect: [
      'Continued mental clarity',
      'Physical energy may be lower',
      'Possible sense of accomplishment building',
      'Anticipation for breaking the fast',
      'Body feels "clean" or "light"',
    ],
    tips: [
      'Plan your refeed carefully - this is crucial',
      'Start with small, gentle foods (bone broth, soft foods)',
      'Avoid binge eating when you break',
      'Celebrate your accomplishment',
      'Document how you feel for future fasts',
    ],
  },
];

// Get day info by current hour
export function getDayInfo(currentHour: number): DayInfo {
  if (currentHour < 24) return FAST_DAYS[0];
  if (currentHour < 48) return FAST_DAYS[1];
  if (currentHour < 72) return FAST_DAYS[2];
  return FAST_DAYS[3];
}

// Get day number by current hour
export function getDayNumber(currentHour: number): number {
  return Math.min(Math.floor(currentHour / 24) + 1, 4);
}
