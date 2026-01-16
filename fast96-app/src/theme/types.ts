export type ThemeMode = 'night' | 'day';

export interface Theme {
  mode: ThemeMode;
  colors: {
    // Surface colors - nighttime focused
    background: string;
    surface: string;
    surfaceElevated: string;

    // Text colors - surgical precision
    text: string;
    textSecondary: string;
    textTertiary: string;

    // Interaction colors - minimal yet clear
    primary: string;
    primarySubtle: string;

    // Feedback colors - understated
    success: string;
    warning: string;
    error: string;

    // Borders and dividers - barely there
    border: string;
    divider: string;
  };

  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
    xxl: number;
  };

  typography: {
    // Surgical precision in type scale
    sizes: {
      xs: number;
      sm: number;
      base: number;
      lg: number;
      xl: number;
      xxl: number;
    };
    weights: {
      regular: '400';
      medium: '500';
      semibold: '600';
    };
    lineHeights: {
      tight: number;
      normal: number;
      relaxed: number;
    };
  };

  radii: {
    none: number;
    sm: number;
    md: number;
    lg: number;
    full: number;
  };

  shadows: {
    // Subtle depth, not heavy
    none: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    sm: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
    md: {
      shadowColor: string;
      shadowOffset: { width: number; height: number };
      shadowOpacity: number;
      shadowRadius: number;
      elevation: number;
    };
  };
}
