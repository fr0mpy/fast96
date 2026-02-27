# Action Sheet

iOS-style action sheet with options list.

## Implementation

```tsx
// action-sheet.tsx
import { ActionSheetIOS, Platform, View, Pressable, Modal } from 'react-native'
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/text'
import { ActionSheetStyles as S } from './action-sheet.styles'

type ActionSheetOption = {
  label: string
  onPress: () => void
  destructive?: boolean
  disabled?: boolean
  icon?: React.ReactNode
}

type ActionSheetProps = {
  visible: boolean
  onClose: () => void
  title?: string
  message?: string
  options: ActionSheetOption[]
  cancelLabel?: string
}

export function ActionSheet({
  visible,
  onClose,
  title,
  message,
  options,
  cancelLabel = 'Cancel',
}: ActionSheetProps) {
  const insets = useSafeAreaInsets()

  // Use native ActionSheet on iOS
  if (Platform.OS === 'ios') {
    const showNative = () => {
      const destructiveIndex = options.findIndex((o) => o.destructive)

      ActionSheetIOS.showActionSheetWithOptions(
        {
          title,
          message,
          options: [...options.map((o) => o.label), cancelLabel],
          cancelButtonIndex: options.length,
          destructiveButtonIndex: destructiveIndex >= 0 ? destructiveIndex : undefined,
        },
        (buttonIndex) => {
          if (buttonIndex < options.length) {
            options[buttonIndex].onPress()
          }
          onClose()
        }
      )
    }

    // Show native sheet when visible changes to true
    React.useEffect(() => {
      if (visible) {
        showNative()
      }
    }, [visible])

    return null
  }

  // Custom implementation for Android
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable className={S.backdrop} onPress={onClose}>
        <Animated.View
          entering={SlideInDown.springify().damping(20)}
          exiting={SlideOutDown}
          className={S.container}
          style={{ paddingBottom: insets.bottom + 16 }}
        >
          {/* Header */}
          {(title || message) && (
            <View className={S.header}>
              {title && <Text className={S.title}>{title}</Text>}
              {message && <Text className={S.message}>{message}</Text>}
            </View>
          )}

          {/* Options */}
          <View className={S.options}>
            {options.map((option, index) => (
              <Pressable
                key={index}
                onPress={() => {
                  option.onPress()
                  onClose()
                }}
                disabled={option.disabled}
                className={S.option({ disabled: option.disabled })}
                accessibilityRole="button"
                accessibilityLabel={option.label}
              >
                {option.icon && (
                  <View className={S.optionIcon}>{option.icon}</View>
                )}
                <Text
                  className={S.optionLabel({
                    destructive: option.destructive,
                    disabled: option.disabled,
                  })}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </View>

          {/* Cancel button */}
          <Pressable
            onPress={onClose}
            className={S.cancelButton}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
          >
            <Text className={S.cancelLabel}>{cancelLabel}</Text>
          </Pressable>
        </Animated.View>
      </Pressable>
    </Modal>
  )
}

// Hook for easier usage
export function useActionSheet() {
  const [state, setState] = useState<{
    visible: boolean
    props: Omit<ActionSheetProps, 'visible' | 'onClose'>
  }>({
    visible: false,
    props: { options: [] },
  })

  const show = useCallback(
    (props: Omit<ActionSheetProps, 'visible' | 'onClose'>) => {
      setState({ visible: true, props })
    },
    []
  )

  const hide = useCallback(() => {
    setState((s) => ({ ...s, visible: false }))
  }, [])

  const ActionSheetComponent = useMemo(
    () => (
      <ActionSheet visible={state.visible} onClose={hide} {...state.props} />
    ),
    [state, hide]
  )

  return { show, hide, ActionSheet: ActionSheetComponent }
}
```

## Styles

```tsx
// action-sheet.styles.ts
import { cva } from 'class-variance-authority'

export const ActionSheetStyles = {
  backdrop: 'flex-1 bg-black/50 justify-end',

  container: 'bg-white rounded-t-2xl px-4 pt-4',

  header: 'pb-4 border-b border-gray-100',

  title: 'text-sm font-semibold text-center text-foreground',

  message: 'text-sm text-center text-gray-500 mt-1',

  options: 'py-2',

  option: cva('flex-row items-center py-4 px-2', {
    variants: {
      disabled: {
        true: 'opacity-50',
      },
    },
  }),

  optionIcon: 'mr-3',

  optionLabel: cva('text-base', {
    variants: {
      destructive: {
        true: 'text-red-500 font-medium',
        false: 'text-foreground',
      },
      disabled: {
        true: '',
      },
    },
    defaultVariants: {
      destructive: false,
    },
  }),

  cancelButton: 'mt-2 py-4 border-t border-gray-100',

  cancelLabel: 'text-base font-semibold text-primary text-center',
} as const
```

## Usage

```tsx
// Basic action sheet
const [showSheet, setShowSheet] = useState(false)

<Button onPress={() => setShowSheet(true)}>Show Options</Button>

<ActionSheet
  visible={showSheet}
  onClose={() => setShowSheet(false)}
  title="Options"
  options={[
    {
      label: 'Edit',
      icon: <EditIcon className="w-5 h-5 text-foreground" />,
      onPress: handleEdit,
    },
    {
      label: 'Share',
      icon: <ShareIcon className="w-5 h-5 text-foreground" />,
      onPress: handleShare,
    },
    {
      label: 'Delete',
      icon: <TrashIcon className="w-5 h-5 text-red-500" />,
      onPress: handleDelete,
      destructive: true,
    },
  ]}
/>

// With hook
function PhotoOptions() {
  const { show, ActionSheet } = useActionSheet()

  const openOptions = () => {
    show({
      title: 'Add Photo',
      message: 'Choose how to add a photo',
      options: [
        { label: 'Take Photo', onPress: takePhoto },
        { label: 'Choose from Library', onPress: pickFromLibrary },
        { label: 'Browse Files', onPress: pickFromFiles },
      ],
    })
  }

  return (
    <>
      <Button onPress={openOptions}>Add Photo</Button>
      {ActionSheet}
    </>
  )
}

// Confirmation pattern
<ActionSheet
  visible={showDeleteSheet}
  onClose={() => setShowDeleteSheet(false)}
  title="Delete this item?"
  message="This action cannot be undone."
  options={[
    {
      label: 'Delete',
      onPress: confirmDelete,
      destructive: true,
    },
  ]}
  cancelLabel="Keep"
/>
```

## Platform Behavior

| Platform | Behavior |
|----------|----------|
| iOS | Uses native `ActionSheetIOS` for authentic feel |
| Android | Uses custom modal sheet |

## Accessibility

- Options have `accessibilityRole="button"`
- Cancel button is labeled
- Screen readers announce title and message
- Backdrop tap dismisses sheet
