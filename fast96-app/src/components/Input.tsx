import React, { useState } from 'react';
import { View, TextInput, TextStyle, ViewStyle, TextInputProps } from 'react-native';
import { useTheme } from '../theme';
import Text from './Text';

interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export default function Input({
  label,
  error,
  containerStyle,
  inputStyle,
  ...props
}: InputProps) {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const containerStyles: ViewStyle = {
    marginBottom: theme.spacing.md,
  };

  const labelStyles: TextStyle = {
    marginBottom: theme.spacing.xs,
  };

  const inputContainerStyles: ViewStyle = {
    borderWidth: 1,
    borderColor: error
      ? theme.colors.error
      : isFocused
        ? theme.colors.primary
        : theme.colors.border,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.surface,
  };

  const textInputStyles: TextStyle = {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.regular,
    color: theme.colors.text,
  };

  const errorStyles: TextStyle = {
    marginTop: theme.spacing.xs,
  };

  return (
    <View style={[containerStyles, containerStyle]}>
      {label && (
        <Text variant="label" color="secondary" style={labelStyles}>
          {label}
        </Text>
      )}
      <View style={inputContainerStyles}>
        <TextInput
          style={[textInputStyles, inputStyle]}
          placeholderTextColor={theme.colors.textTertiary}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />
      </View>
      {error && (
        <Text variant="caption" color="error" style={errorStyles}>
          {error}
        </Text>
      )}
    </View>
  );
}
