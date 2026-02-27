import { Pressable, ActivityIndicator, View, StyleSheet, Platform } from 'react-native'
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated'
import { Text } from '../../primitives/text'
import { ButtonStyles as S, NeuShadowStyles } from './button.styles'
import type { ButtonProps } from './button.types'
import { SPRING } from '@/ui/config'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

/**
 * Button component with multiple variants including neumorphic styles
 *
 * @example
 * ```tsx
 * <Button variant="primary" onPress={handlePress}>Primary</Button>
 * <Button variant="neu-raised" onPress={handlePress}>Neumorphic</Button>
 * <Button variant="outline" loading>Loading</Button>
 * ```
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = '',
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading
  const isNeu = variant.startsWith('neu-')
  const scale = useSharedValue(1)

  // Animated scale for press feedback
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  const handlePressIn = () => {
    scale.value = withSpring(0.95, SPRING.snappy)
  }

  const handlePressOut = () => {
    scale.value = withSpring(1, SPRING.snappy)
  }

  // Build class string
  const classes = [
    S.base,
    S.variants[variant],
    S.sizes[size],
    fullWidth && S.fullWidth,
    isDisabled && S.disabled,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  // Combine styles for neumorphic shadows (iOS)
  const combinedStyle = [
    isNeu && Platform.OS === 'ios' && styles.neuRaised,
    style,
  ]

  const textClass = [S.text[variant], S.textSizes[size]].join(' ')

  return (
    <AnimatedPressable
      className={classes}
      style={[animatedStyle, combinedStyle]}
      disabled={isDisabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      {...props}
    >
      {loading ? (
        <ActivityIndicator
          color={S.spinnerColors[variant]}
          size={size === 'sm' ? 'small' : 'small'}
        />
      ) : (
        <>
          {leftIcon && (
            <View className={S.icon[size]} accessibilityElementsHidden>
              {leftIcon}
            </View>
          )}
          {typeof children === 'string' ? (
            <Text className={textClass}>{children}</Text>
          ) : (
            children
          )}
          {rightIcon && (
            <View className={S.icon[size]} accessibilityElementsHidden>
              {rightIcon}
            </View>
          )}
        </>
      )}
    </AnimatedPressable>
  )
}

// StyleSheet for platform-specific shadows
const styles = StyleSheet.create({
  neuRaised: {
    ...NeuShadowStyles.raised,
  },
  neuPressed: {
    ...NeuShadowStyles.pressed,
  },
})
