import React from 'react';
import { View, ViewStyle, ViewProps } from 'react-native';
import { useTheme } from '../theme';

interface CardProps extends ViewProps {
  elevated?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export default function Card({
  elevated = false,
  padding = 'md',
  style,
  children,
  ...props
}: CardProps) {
  const { theme } = useTheme();

  const getPadding = (): number => {
    switch (padding) {
      case 'none':
        return 0;
      case 'sm':
        return theme.spacing.sm;
      case 'md':
        return theme.spacing.md;
      case 'lg':
        return theme.spacing.lg;
    }
  };

  const cardStyles: ViewStyle = {
    backgroundColor: elevated ? theme.colors.surfaceElevated : theme.colors.surface,
    borderRadius: theme.radii.md,
    padding: getPadding(),
    ...(elevated ? theme.shadows.sm : {}),
  };

  return (
    <View style={[cardStyles, style]} {...props}>
      {children}
    </View>
  );
}
