# Dialog / Modal

Alert or confirmation dialog with actions.

## Implementation

```tsx
// dialog.tsx
import { Modal, View, Pressable, Keyboard } from 'react-native'
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  FadeIn,
  FadeOut,
} from 'react-native-reanimated'
import { Text } from '@/components/text'
import { Button } from '@/components/button'
import { DialogStyles as S } from './dialog.styles'

type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children?: React.ReactNode
  actions?: React.ReactNode
  closeOnBackdrop?: boolean
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  actions,
  closeOnBackdrop = true,
}: DialogProps) {
  const handleBackdropPress = () => {
    if (closeOnBackdrop) {
      Keyboard.dismiss()
      onClose()
    }
  }

  return (
    <Modal
      visible={open}
      transparent
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        className={S.backdrop}
        onPress={handleBackdropPress}
        accessibilityRole="button"
        accessibilityLabel="Close dialog"
      >
        <Pressable
          className={S.container}
          onPress={(e) => e.stopPropagation()}
          accessibilityRole="dialog"
          accessibilityModal
          accessibilityLabel={title}
        >
          <View className={S.content}>
            <Text className={S.title}>{title}</Text>
            {description && (
              <Text className={S.description}>{description}</Text>
            )}
            {children}
          </View>

          {actions && <View className={S.actions}>{actions}</View>}
        </Pressable>
      </Pressable>
    </Modal>
  )
}

// Pre-built alert dialog
export function AlertDialog({
  open,
  onClose,
  title,
  description,
  confirmText = 'OK',
  cancelText = 'Cancel',
  onConfirm,
  destructive = false,
}: {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  destructive?: boolean
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      actions={
        <>
          <Button variant="ghost" onPress={onClose} className="flex-1">
            {cancelText}
          </Button>
          <Button
            variant={destructive ? 'destructive' : 'primary'}
            onPress={() => {
              onConfirm()
              onClose()
            }}
            className="flex-1"
          >
            {confirmText}
          </Button>
        </>
      }
    />
  )
}

// Simple confirm hook
export function useConfirm() {
  const [state, setState] = useState<{
    open: boolean
    title: string
    description?: string
    resolve?: (value: boolean) => void
  }>({ open: false, title: '' })

  const confirm = useCallback(
    (title: string, description?: string): Promise<boolean> => {
      return new Promise((resolve) => {
        setState({ open: true, title, description, resolve })
      })
    },
    []
  )

  const handleClose = useCallback((value: boolean) => {
    state.resolve?.(value)
    setState((s) => ({ ...s, open: false }))
  }, [state.resolve])

  const ConfirmDialog = useMemo(
    () => (
      <AlertDialog
        open={state.open}
        onClose={() => handleClose(false)}
        title={state.title}
        description={state.description}
        onConfirm={() => handleClose(true)}
      />
    ),
    [state, handleClose]
  )

  return { confirm, ConfirmDialog }
}
```

## Styles

```tsx
// dialog.styles.ts
export const DialogStyles = {
  backdrop: 'flex-1 bg-black/50 justify-center items-center px-6',

  container: 'w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-xl',

  content: 'p-6',

  title: 'text-lg font-semibold text-foreground text-center',

  description: 'text-sm text-gray-500 text-center mt-2',

  actions: 'flex-row border-t border-gray-100',
} as const
```

## Usage

```tsx
// Basic dialog
const [open, setOpen] = useState(false)

<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Dialog Title"
  description="This is a description of what this dialog is about."
  actions={
    <>
      <Button variant="ghost" onPress={() => setOpen(false)}>
        Cancel
      </Button>
      <Button onPress={handleConfirm}>
        Confirm
      </Button>
    </>
  }
/>

// Alert dialog
<AlertDialog
  open={showDelete}
  onClose={() => setShowDelete(false)}
  title="Delete Item?"
  description="This action cannot be undone."
  confirmText="Delete"
  cancelText="Cancel"
  onConfirm={handleDelete}
  destructive
/>

// With custom content
<Dialog
  open={open}
  onClose={() => setOpen(false)}
  title="Edit Name"
  actions={
    <>
      <Button variant="ghost" onPress={() => setOpen(false)}>Cancel</Button>
      <Button onPress={handleSave}>Save</Button>
    </>
  }
>
  <Input
    label="Name"
    value={name}
    onChangeText={setName}
    className="mt-4"
  />
</Dialog>

// Using confirm hook
function DeleteButton() {
  const { confirm, ConfirmDialog } = useConfirm()

  const handleDelete = async () => {
    const confirmed = await confirm(
      'Delete Item?',
      'This cannot be undone.'
    )
    if (confirmed) {
      deleteItem()
    }
  }

  return (
    <>
      <Button onPress={handleDelete}>Delete</Button>
      {ConfirmDialog}
    </>
  )
}
```

## Accessibility

- `accessibilityRole="dialog"` on container
- `accessibilityModal` traps focus within dialog
- Backdrop has close button label
- Title is announced when dialog opens
