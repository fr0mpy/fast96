# Toast / Snackbar

Temporary notification messages.

## Dependencies

```bash
npx expo install react-native-reanimated react-native-gesture-handler
```

## Implementation

```tsx
// toast.tsx
import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { View, Pressable } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  runOnJS,
  SlideInUp,
  SlideOutUp,
} from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/text'
import { XIcon, CheckIcon, AlertIcon, InfoIcon } from '@/components/icons'
import { ToastStyles as S } from './toast.styles'

type ToastType = 'success' | 'error' | 'warning' | 'info'

type Toast = {
  id: string
  type: ToastType
  title: string
  description?: string
  duration?: number
  action?: { label: string; onPress: () => void }
}

type ToastContextType = {
  toast: (toast: Omit<Toast, 'id'>) => void
  dismiss: (id: string) => void
}

const ToastContext = createContext<ToastContextType | null>(null)

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return context
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const insets = useSafeAreaInsets()

  const toast = useCallback((newToast: Omit<Toast, 'id'>) => {
    const id = Date.now().toString()
    setToasts((prev) => [...prev, { ...newToast, id }])

    // Auto dismiss
    const duration = newToast.duration ?? 4000
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, duration)
    }
  }, [])

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <View
        className={S.container}
        style={{ top: insets.top + 8 }}
        pointerEvents="box-none"
      >
        {toasts.map((t) => (
          <ToastItem key={t.id} toast={t} onDismiss={() => dismiss(t.id)} />
        ))}
      </View>
    </ToastContext.Provider>
  )
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: () => void }) {
  const Icon = S.icons[toast.type]

  return (
    <Animated.View
      entering={SlideInUp.springify().damping(15)}
      exiting={SlideOutUp}
      className={S.toast({ type: toast.type })}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
    >
      <Icon className={S.icon({ type: toast.type })} />

      <View className={S.content}>
        <Text className={S.title}>{toast.title}</Text>
        {toast.description && (
          <Text className={S.description}>{toast.description}</Text>
        )}
      </View>

      {toast.action && (
        <Pressable onPress={toast.action.onPress} className={S.action}>
          <Text className={S.actionText}>{toast.action.label}</Text>
        </Pressable>
      )}

      <Pressable
        onPress={onDismiss}
        className={S.dismiss}
        accessibilityLabel="Dismiss notification"
        accessibilityRole="button"
      >
        <XIcon className="w-5 h-5 text-gray-400" />
      </Pressable>
    </Animated.View>
  )
}
```

## Styles

```tsx
// toast.styles.ts
import { cva } from 'class-variance-authority'
import { CheckCircleIcon, XCircleIcon, AlertTriangleIcon, InfoIcon } from '@/components/icons'

export const ToastStyles = {
  container: 'absolute left-4 right-4 z-50 gap-2',

  toast: cva(
    'flex-row items-start p-4 rounded-xl shadow-lg',
    {
      variants: {
        type: {
          success: 'bg-green-50 border border-green-200',
          error: 'bg-red-50 border border-red-200',
          warning: 'bg-yellow-50 border border-yellow-200',
          info: 'bg-blue-50 border border-blue-200',
        },
      },
    }
  ),

  icons: {
    success: CheckCircleIcon,
    error: XCircleIcon,
    warning: AlertTriangleIcon,
    info: InfoIcon,
  },

  icon: cva('w-5 h-5 mr-3 mt-0.5', {
    variants: {
      type: {
        success: 'text-green-500',
        error: 'text-red-500',
        warning: 'text-yellow-500',
        info: 'text-blue-500',
      },
    },
  }),

  content: 'flex-1',

  title: 'text-sm font-semibold text-foreground',

  description: 'text-sm text-gray-600 mt-0.5',

  action: 'ml-3 p-1',

  actionText: 'text-sm font-semibold text-primary',

  dismiss: 'ml-2 p-1',
} as const
```

## App Setup

```tsx
// app/_layout.tsx
import { ToastProvider } from '@/components/toast'

export default function RootLayout() {
  return (
    <ToastProvider>
      <Stack />
    </ToastProvider>
  )
}
```

## Usage

```tsx
import { useToast } from '@/components/toast'

function MyComponent() {
  const { toast } = useToast()

  const showSuccess = () => {
    toast({
      type: 'success',
      title: 'Saved successfully',
      description: 'Your changes have been saved.',
    })
  }

  const showError = () => {
    toast({
      type: 'error',
      title: 'Error',
      description: 'Something went wrong. Please try again.',
    })
  }

  const showWithAction = () => {
    toast({
      type: 'info',
      title: 'Item deleted',
      action: {
        label: 'Undo',
        onPress: () => undoDelete(),
      },
    })
  }

  const showPersistent = () => {
    toast({
      type: 'warning',
      title: 'Connection lost',
      description: 'Attempting to reconnect...',
      duration: 0, // Won't auto-dismiss
    })
  }

  return (
    <Button onPress={showSuccess}>Show Toast</Button>
  )
}
```

## Accessibility

- `accessibilityRole="alert"` announces toast
- `accessibilityLiveRegion="assertive"` for immediate announcement
- Dismiss button has clear label
- Duration allows time to read content
