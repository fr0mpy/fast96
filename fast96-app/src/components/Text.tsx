import React from 'react';
import { Text as RNText, TextStyle, TextProps as RNTextProps } from 'react-native';
import { useTheme } from '../theme';

type TextVariant = 'title' | 'subtitle' | 'body' | 'caption' | 'label';

interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: 'primary' | 'secondary' | 'tertiary' | 'error' | 'success';
  align?: 'left' | 'center' | 'right';
}

export default function Text({
  variant = 'body',
  color,
  align = 'left',
  style,
  children,
  ...props
}: TextProps) {
  const { theme } = useTheme();

  const getVariantStyle = (): TextStyle => {
    switch (variant) {
      case 'title':
        return {
          fontSize: theme.typography.sizes.xl,
          fontWeight: theme.typography.weights.semibold,
          lineHeight: theme.typography.sizes.xl * theme.typography.lineHeights.tight,
        };
      case 'subtitle':
        return {
          fontSize: theme.typography.sizes.lg,
          fontWeight: theme.typography.weights.medium,
          lineHeight: theme.typography.sizes.lg * theme.typography.lineHeights.normal,
        };
      case 'body':
        return {
          fontSize: theme.typography.sizes.base,
          fontWeight: theme.typography.weights.regular,
          lineHeight: theme.typography.sizes.base * theme.typography.lineHeights.normal,
        };
      case 'caption':
        return {
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.regular,
          lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.normal,
        };
      case 'label':
        return {
          fontSize: theme.typography.sizes.sm,
          fontWeight: theme.typography.weights.medium,
          lineHeight: theme.typography.sizes.sm * theme.typography.lineHeights.tight,
        };
    }
  };

  const getColorValue = (): string => {
    switch (color) {
      case 'primary':
        return theme.colors.text;
      case 'secondary':
        return theme.colors.textSecondary;
      case 'tertiary':
        return theme.colors.textTertiary;
      case 'error':
        return theme.colors.error;
      case 'success':
        return theme.colors.success;
      default:
        return theme.colors.text;
    }
  };

  return (
    <RNText
      style={[
        getVariantStyle(),
        { color: getColorValue(), textAlign: align },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
