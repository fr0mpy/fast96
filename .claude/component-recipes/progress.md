# Progress

Linear and circular progress indicators.

## Implementation

```tsx
// progress.tsx
import { View } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated'
import Svg, { Circle } from 'react-native-svg'
import { Text } from '@/components/text'
import { ProgressStyles as S } from './progress.styles'

type ProgressProps = {
  value: number // 0-100
  max?: number
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
  label?: string
  color?: string
}

// Linear progress bar
export function Progress({
  value,
  max = 100,
  size = 'md',
  showLabel = false,
  label,
  color = '#007AFF',
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
  const width = useSharedValue(0)

  React.useEffect(() => {
    width.value = withTiming(percentage, { duration: 300 })
  }, [percentage, width])

  const fillStyle = useAnimatedStyle(() => ({
    width: `${width.value}%`,
    backgroundColor: color,
  }))

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max, now: value }}
      accessibilityLabel={label}
    >
      {(showLabel || label) && (
        <View className={S.labelContainer}>
          {label && <Text className={S.label}>{label}</Text>}
          {showLabel && <Text className={S.percentage}>{Math.round(percentage)}%</Text>}
        </View>
      )}
      <View className={S.track({ size })}>
        <Animated.View className={S.fill({ size })} style={fillStyle} />
      </View>
    </View>
  )
}

// Circular progress
const AnimatedCircle = Animated.createAnimatedComponent(Circle)

export function CircularProgress({
  value,
  max = 100,
  size = 64,
  strokeWidth = 6,
  showLabel = true,
  color = '#007AFF',
}: {
  value: number
  max?: number
  size?: number
  strokeWidth?: number
  showLabel?: boolean
  color?: string
}) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = useSharedValue(circumference)

  React.useEffect(() => {
    const offset = circumference - (percentage / 100) * circumference
    strokeDashoffset.value = withTiming(offset, { duration: 500 })
  }, [percentage, circumference, strokeDashoffset])

  const animatedProps = useAnimatedStyle(() => ({
    strokeDashoffset: strokeDashoffset.value,
  }))

  return (
    <View
      className="items-center justify-center"
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max, now: value }}
    >
      <Svg width={size} height={size}>
        {/* Background circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E5E7EB"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={animatedProps}
          rotation={-90}
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>
      {showLabel && (
        <View className="absolute">
          <Text className="text-lg font-bold text-foreground">
            {Math.round(percentage)}%
          </Text>
        </View>
      )}
    </View>
  )
}

// Step progress
export function StepProgress({
  steps,
  currentStep,
}: {
  steps: string[]
  currentStep: number
}) {
  return (
    <View className={S.stepContainer}>
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          <View className={S.step({ completed: index < currentStep, current: index === currentStep })}>
            <View className={S.stepCircle({ completed: index <= currentStep })}>
              <Text className={S.stepNumber({ completed: index <= currentStep })}>
                {index + 1}
              </Text>
            </View>
            <Text className={S.stepLabel({ current: index === currentStep })}>
              {step}
            </Text>
          </View>
          {index < steps.length - 1 && (
            <View className={S.stepLine({ completed: index < currentStep })} />
          )}
        </React.Fragment>
      ))}
    </View>
  )
}
```

## Styles

```tsx
// progress.styles.ts
import { cva } from 'class-variance-authority'

export const ProgressStyles = {
  labelContainer: 'flex-row justify-between mb-1',
  label: 'text-sm font-medium text-foreground',
  percentage: 'text-sm text-gray-500',

  track: cva('bg-gray-200 rounded-full overflow-hidden', {
    variants: {
      size: {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
      },
    },
  }),

  fill: cva('rounded-full', {
    variants: {
      size: {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-3',
      },
    },
  }),

  // Step progress
  stepContainer: 'flex-row items-center justify-between',

  step: cva('items-center', {
    variants: {
      completed: { true: '', false: '' },
      current: { true: '', false: '' },
    },
  }),

  stepCircle: cva('w-8 h-8 rounded-full items-center justify-center', {
    variants: {
      completed: {
        true: 'bg-primary',
        false: 'bg-gray-200',
      },
    },
  }),

  stepNumber: cva('text-sm font-semibold', {
    variants: {
      completed: {
        true: 'text-white',
        false: 'text-gray-500',
      },
    },
  }),

  stepLabel: cva('text-xs mt-1', {
    variants: {
      current: {
        true: 'text-primary font-medium',
        false: 'text-gray-500',
      },
    },
  }),

  stepLine: cva('flex-1 h-0.5 mx-2', {
    variants: {
      completed: {
        true: 'bg-primary',
        false: 'bg-gray-200',
      },
    },
  }),
} as const
```

## Usage

```tsx
// Basic progress bar
<Progress value={75} />

// With label
<Progress value={45} label="Upload progress" showLabel />

// Sizes
<Progress value={60} size="sm" />
<Progress value={60} size="md" />
<Progress value={60} size="lg" />

// Custom color
<Progress value={80} color="#10B981" />

// Circular progress
<CircularProgress value={75} />

// Circular sizes
<CircularProgress value={50} size={48} strokeWidth={4} />
<CircularProgress value={75} size={80} strokeWidth={8} />

// Without label
<CircularProgress value={60} showLabel={false} />

// Step progress
<StepProgress
  steps={['Cart', 'Shipping', 'Payment', 'Confirm']}
  currentStep={2}
/>

// Download progress
function DownloadProgress({ downloaded, total }: { downloaded: number; total: number }) {
  const percentage = (downloaded / total) * 100

  return (
    <View className="gap-1">
      <Progress value={percentage} />
      <Text className="text-xs text-gray-500">
        {formatBytes(downloaded)} / {formatBytes(total)}
      </Text>
    </View>
  )
}
```

## Accessibility

- `accessibilityRole="progressbar"` for semantic meaning
- `accessibilityValue` provides min, max, and current values
- Screen readers announce progress updates
- Labels provide context for what's progressing
