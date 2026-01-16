// App configuration constants

export const APP_CONFIG = {
  NAME: 'Fast96',
  VERSION: '1.0.0',

  // Fasting configuration
  FASTING: {
    TARGET_HOURS: 96,
    MILESTONE_HOURS: [24, 48, 72, 96] as const,
    DAYS_IN_FAST: 4,
    MAX_HISTORY_ITEMS: 50,
  },

  // Timer update intervals (ms)
  TIMERS: {
    TIMER_UPDATE_INTERVAL: 1000,
    CHAT_POLL_INTERVAL: 5000,
  },

  // Storage keys
  STORAGE: {
    AUTH_TOKEN: 'fast96_auth_token',
    ONBOARDING_COMPLETE: 'fast96_onboarding_complete',
    SETTINGS: 'fast96_settings',
    JOURNAL_ENTRIES: 'fast96_journal_entries',
    REFEED_MEALS: 'fast96_refeed_meals',
  },
} as const;

export type AppConfig = typeof APP_CONFIG;
