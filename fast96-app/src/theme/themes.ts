import { Theme } from './types';

// Night mode - primary focus, surgical precision
export const nightTheme: Theme = {
  mode: 'night',
  colors: {
    // Deep, restful backgrounds
    background: '#0A0A0B',
    surface: '#121214',
    surfaceElevated: '#1A1A1D',

    // Crisp, legible text on dark
    text: '#F5F5F7',
    textSecondary: '#A0A0A8',
    textTertiary: '#68686F',

    // Minimal accent - just enough presence
    primary: '#4A90E2',
    primarySubtle: '#2A4A6B',

    // Understated feedback
    success: '#4CAF50',
    warning: '#FFA726',
    error: '#EF5350',

    // Barely-there separators
    border: '#2A2A2D',
    divider: '#1E1E21',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  radii: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },

  shadows: {
    none: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.18,
      shadowRadius: 1.5,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3,
      elevation: 2,
    },
  },
};

// Day mode - for rare occasions when needed
export const dayTheme: Theme = {
  mode: 'day',
  colors: {
    background: '#FFFFFF',
    surface: '#F8F8F9',
    surfaceElevated: '#FFFFFF',

    text: '#1A1A1D',
    textSecondary: '#68686F',
    textTertiary: '#A0A0A8',

    primary: '#4A90E2',
    primarySubtle: '#E3F2FD',

    success: '#4CAF50',
    warning: '#FFA726',
    error: '#EF5350',

    border: '#E5E5E7',
    divider: '#F0F0F2',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  typography: {
    sizes: {
      xs: 12,
      sm: 14,
      base: 16,
      lg: 18,
      xl: 24,
      xxl: 32,
    },
    weights: {
      regular: '400',
      medium: '500',
      semibold: '600',
    },
    lineHeights: {
      tight: 1.2,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  radii: {
    none: 0,
    sm: 4,
    md: 8,
    lg: 12,
    full: 9999,
  },

  shadows: {
    none: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 0,
    },
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 1.5,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 3,
      elevation: 2,
    },
  },
};
