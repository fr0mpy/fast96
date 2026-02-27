/**
 * Text and accessibility constants
 * ARIA labels, screen reader text, and common UI labels
 */

// Accessibility labels for common actions
export const ARIA = {
  // Navigation
  back: 'Go back',
  close: 'Close',
  menu: 'Open menu',
  search: 'Search',
  filter: 'Filter',

  // Actions
  submit: 'Submit',
  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  edit: 'Edit',
  refresh: 'Refresh',
  retry: 'Retry',

  // States
  loading: 'Loading',
  error: 'Error',
  success: 'Success',
  selected: 'Selected',
  expanded: 'Expanded',
  collapsed: 'Collapsed',

  // Form
  required: 'Required field',
  optional: 'Optional',
  showPassword: 'Show password',
  hidePassword: 'Hide password',
  clearInput: 'Clear input',

  // Media
  playVideo: 'Play video',
  pauseVideo: 'Pause video',
  muteAudio: 'Mute audio',
  unmuteAudio: 'Unmute audio',
} as const

// UI labels (visible text)
export const LABEL = {
  // Navigation
  back: 'Back',
  done: 'Done',
  next: 'Next',
  previous: 'Previous',

  // Actions
  save: 'Save',
  cancel: 'Cancel',
  delete: 'Delete',
  edit: 'Edit',
  submit: 'Submit',
  confirm: 'Confirm',
  retry: 'Try Again',

  // States
  loading: 'Loading...',
  noResults: 'No results found',
  error: 'Something went wrong',

  // Auth
  login: 'Log In',
  logout: 'Log Out',
  signup: 'Sign Up',
  forgotPassword: 'Forgot Password?',
} as const

// Screen reader only text
export const SR_ONLY = {
  loading: 'Content is loading',
  menuOpen: 'Menu is now open',
  menuClosed: 'Menu is now closed',
  newNotification: 'New notification received',
  formError: 'Form has errors',
  formSuccess: 'Form submitted successfully',
  itemSelected: 'Item selected',
  itemDeselected: 'Item deselected',
} as const

// Placeholder text
export const PLACEHOLDER = {
  search: 'Search...',
  email: 'Enter your email',
  password: 'Enter your password',
  name: 'Enter your name',
  phone: 'Enter your phone number',
  message: 'Type your message...',
} as const
