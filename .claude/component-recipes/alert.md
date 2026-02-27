# Alert

Informational banners for status messages.

## Implementation

```tsx
// alert.tsx
import { View, Pressable } from 'react-native'
import { Text } from '@/components/text'
import {
  InfoIcon,
  CheckCircleIcon,
  AlertTriangleIcon,
  XCircleIcon,
  XIcon,
} from '@/components/icons'
import { AlertStyles as S } from './alert.styles'

type AlertVariant = 'info' | 'success' | 'warning' | 'error'

type AlertProps = {
  variant?: AlertVariant
  title?: string
  children: React.ReactNode
  onClose?: () => void
  action?: {
    label: string
    onPress: () => void
  }
  className?: string
}

const icons: Record<AlertVariant, React.FC<{ className?: string }>> = {
  info: InfoIcon,
  success: CheckCircleIcon,
  warning: AlertTriangleIcon,
  error: XCircleIcon,
}

export function Alert({
  variant = 'info',
  title,
  children,
  onClose,
  action,
  className = '',
}: AlertProps) {
  const Icon = icons[variant]

  return (
    <View
      className={`${S.container({ variant })} ${className}`}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Icon className={S.icon({ variant })} />

      <View className={S.content}>
        {title && <Text className={S.title({ variant })}>{title}</Text>}
        <Text className={S.description({ variant })}>{children}</Text>

        {action && (
          <Pressable
            onPress={action.onPress}
            className={S.action}
            accessibilityRole="button"
          >
            <Text className={S.actionText({ variant })}>{action.label}</Text>
          </Pressable>
        )}
      </View>

      {onClose && (
        <Pressable
          onPress={onClose}
          className={S.closeButton}
          accessibilityRole="button"
          accessibilityLabel="Dismiss alert"
        >
          <XIcon className={S.closeIcon({ variant })} />
        </Pressable>
      )}
    </View>
  )
}

// Inline alert for forms
export function InlineAlert({
  variant = 'error',
  children,
}: {
  variant?: 'error' | 'warning' | 'info'
  children: React.ReactNode
}) {
  return (
    <View
      className={S.inline({ variant })}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      <AlertTriangleIcon className={S.inlineIcon({ variant })} />
      <Text className={S.inlineText({ variant })}>{children}</Text>
    </View>
  )
}
```

## Styles

```tsx
// alert.styles.ts
import { cva } from 'class-variance-authority'

export const AlertStyles = {
  container: cva('flex-row p-4 rounded-xl', {
    variants: {
      variant: {
        info: 'bg-blue-50 border border-blue-200',
        success: 'bg-green-50 border border-green-200',
        warning: 'bg-yellow-50 border border-yellow-200',
        error: 'bg-red-50 border border-red-200',
      },
    },
  }),

  icon: cva('w-5 h-5 mt-0.5', {
    variants: {
      variant: {
        info: 'text-blue-500',
        success: 'text-green-500',
        warning: 'text-yellow-600',
        error: 'text-red-500',
      },
    },
  }),

  content: 'flex-1 ml-3',

  title: cva('text-sm font-semibold mb-1', {
    variants: {
      variant: {
        info: 'text-blue-800',
        success: 'text-green-800',
        warning: 'text-yellow-800',
        error: 'text-red-800',
      },
    },
  }),

  description: cva('text-sm', {
    variants: {
      variant: {
        info: 'text-blue-700',
        success: 'text-green-700',
        warning: 'text-yellow-700',
        error: 'text-red-700',
      },
    },
  }),

  action: 'mt-2',

  actionText: cva('text-sm font-semibold', {
    variants: {
      variant: {
        info: 'text-blue-800',
        success: 'text-green-800',
        warning: 'text-yellow-800',
        error: 'text-red-800',
      },
    },
  }),

  closeButton: 'p-1 -mr-1 -mt-1',

  closeIcon: cva('w-5 h-5', {
    variants: {
      variant: {
        info: 'text-blue-400',
        success: 'text-green-400',
        warning: 'text-yellow-500',
        error: 'text-red-400',
      },
    },
  }),

  // Inline styles
  inline: cva('flex-row items-center py-2 px-3 rounded-lg', {
    variants: {
      variant: {
        error: 'bg-red-50',
        warning: 'bg-yellow-50',
        info: 'bg-blue-50',
      },
    },
  }),

  inlineIcon: cva('w-4 h-4 mr-2', {
    variants: {
      variant: {
        error: 'text-red-500',
        warning: 'text-yellow-500',
        info: 'text-blue-500',
      },
    },
  }),

  inlineText: cva('text-sm', {
    variants: {
      variant: {
        error: 'text-red-700',
        warning: 'text-yellow-700',
        info: 'text-blue-700',
      },
    },
  }),
} as const
```

## Usage

```tsx
// Basic alerts
<Alert variant="info">
  Your account will be verified within 24 hours.
</Alert>

<Alert variant="success">
  Your changes have been saved successfully.
</Alert>

<Alert variant="warning">
  Your subscription will expire in 3 days.
</Alert>

<Alert variant="error">
  Failed to save changes. Please try again.
</Alert>

// With title
<Alert variant="info" title="New Feature">
  We've added dark mode! Enable it in settings.
</Alert>

// Dismissible
const [show, setShow] = useState(true)

{show && (
  <Alert variant="success" onClose={() => setShow(false)}>
    File uploaded successfully!
  </Alert>
)}

// With action
<Alert
  variant="warning"
  title="Storage Almost Full"
  action={{
    label: 'Upgrade Plan',
    onPress: handleUpgrade,
  }}
>
  You've used 90% of your storage. Upgrade to get more space.
</Alert>

// Inline alert in form
<View className="gap-4">
  <Input label="Email" error={errors.email} />
  {errors.email && (
    <InlineAlert variant="error">{errors.email}</InlineAlert>
  )}
</View>

// At top of screen
function OfflineBanner() {
  const isOnline = useNetworkStatus()

  if (isOnline) return null

  return (
    <Alert variant="warning" className="rounded-none">
      You're offline. Some features may be unavailable.
    </Alert>
  )
}
```

## Accessibility

- `accessibilityRole="alert"` for proper semantics
- `accessibilityLiveRegion` announces changes
- Close button has descriptive label
- Action button is properly labeled
