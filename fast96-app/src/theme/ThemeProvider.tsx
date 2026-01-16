import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Theme, ThemeMode } from './types';
import { nightTheme, dayTheme } from './themes';

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialMode?: ThemeMode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialMode = 'night', // Default to night mode
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const theme = mode === 'night' ? nightTheme : dayTheme;

  const toggleTheme = () => {
    setMode((prev) => (prev === 'night' ? 'day' : 'night'));
  };

  const setTheme = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  return (
    <ThemeContext.Provider value={{ theme, mode, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
