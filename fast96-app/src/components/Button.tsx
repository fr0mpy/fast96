import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../theme';

type ButtonVariant = 'primary' | 'subtle';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  style,
  textStyle,
  disabled = false,
}: ButtonProps) {
  const { theme } = useTheme();

  const getButtonStyle = (pressed: boolean): ViewStyle => {
    const baseStyle: ViewStyle = {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      alignItems: 'center',
    };

    if (disabled) {
      return {
        ...baseStyle,
        opacity: 0.4,
      };
    }

    if (variant === 'primary') {
      return {
        ...baseStyle,
        opacity: pressed ? 0.7 : 1,
      };
    }

    // subtle variant
    return {
      ...baseStyle,
      opacity: pressed ? 0.5 : 0.7,
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: theme.typography.sizes.base,
      fontWeight: theme.typography.weights.medium,
      color: theme.colors.text,
    };

    if (variant === 'subtle') {
      return {
        ...baseStyle,
        color: theme.colors.textSecondary,
      };
    }

    return baseStyle;
  };

  return (
    <Pressable
      style={({ pressed }) => [
        getButtonStyle(pressed),
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={[getTextStyle(), textStyle]}>
        {title}
      </Text>
    </Pressable>
  );
}
