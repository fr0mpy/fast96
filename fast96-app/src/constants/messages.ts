// UI messages and strings

export const MESSAGES = {
  // Auth
  auth: {
    signUpTitle: 'Create Account',
    signInTitle: 'Welcome Back',
    emailPlaceholder: 'Email address',
    passwordPlaceholder: 'Password',
    displayNamePlaceholder: 'Display name',
    signUpButton: 'Create Account',
    signInButton: 'Sign In',
    signOutButton: 'Sign Out',
    haveAccount: 'Already have an account?',
    noAccount: "Don't have an account?",
  },

  // Fast
  fast: {
    startTitle: 'Start Your Fast',
    activeTitle: 'Your Fast',
    motivationLabel: 'Why are you fasting?',
    motivationPlaceholder: 'Write your motivation...',
    publicToggle: 'Share with community',
    startButton: 'Begin Fast',
    breakButton: 'Break Fast',
    dayPrefix: 'Day',
    hoursSuffix: 'hours',
    completedTitle: 'Fast Complete',
    completedMessage: 'Congratulations on completing your 96-hour fast!',
  },

  // Tracking
  tracking: {
    waterTitle: 'Water & Electrolytes',
    waterLabel: 'Water',
    electrolyteLabel: 'Electrolytes',
    journalTitle: 'Journal',
    journalPlaceholder: 'Write about your experience...',
    addEntry: 'Add Entry',
  },

  // Chat
  chat: {
    title: 'Community',
    placeholder: 'Share with the community...',
    sendButton: 'Send',
    noMessages: 'No messages yet. Start the conversation!',
  },

  // Refeed
  refeed: {
    title: 'Refeed Plan',
    addMeal: 'Add Meal',
    foodsLabel: 'Foods',
    timingLabel: 'When to eat',
    notesLabel: 'Notes',
    publicToggle: 'Share plan publicly',
  },

  // Settings
  settings: {
    title: 'Settings',
    accountTitle: 'Account',
    notificationsTitle: 'Notifications',
    privacyTitle: 'Privacy',
    aboutTitle: 'About',
    milestoneAlerts: 'Milestone alerts',
    encouragementMessages: 'Encouragement messages',
    refeedReminders: 'Refeed reminders',
    defaultPrivacy: 'Default to private',
  },

  // Errors
  errors: {
    genericError: 'Something went wrong. Please try again.',
    networkError: 'Unable to connect. Check your internet connection.',
    invalidEmail: 'Please enter a valid email address.',
    passwordTooShort: 'Password must be at least 6 characters.',
    requiredField: 'This field is required.',
  },

  // Success
  success: {
    copied: 'Copied to clipboard',
    saved: 'Saved successfully',
    fastStarted: 'Your fast has begun',
    fastEnded: 'Your fast has ended',
  },
} as const;

export type Messages = typeof MESSAGES;
