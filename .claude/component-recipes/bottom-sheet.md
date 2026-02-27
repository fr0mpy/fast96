# Bottom Sheet

Modal sheet that slides up from bottom. Replaces web modals, selects, and popovers.

## Dependencies

```bash
npx expo install @gorhom/bottom-sheet react-native-reanimated react-native-gesture-handler
```

## Babel Config

```js
// babel.config.js
module.exports = {
  presets: ['babel-preset-expo'],
  plugins: ['react-native-reanimated/plugin'],
}
```

## Basic Implementation

```tsx
// bottom-sheet.tsx
import { forwardRef, useCallback, useMemo, ReactNode } from 'react'
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetModalProvider,
  type BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet'
import { BottomSheetStyles as S } from './bottom-sheet.styles'

type BottomSheetProps = {
  children: ReactNode
  snapPoints?: (string | number)[]
  title?: string
  onClose?: () => void
}

export type BottomSheetRef = BottomSheetModal

export const BottomSheet = forwardRef<BottomSheetRef, BottomSheetProps>(
  function BottomSheet(
    { children, snapPoints = ['50%', '90%'], title, onClose },
    ref
  ) {
    const memoizedSnapPoints = useMemo(() => snapPoints, [snapPoints])

    const renderBackdrop = useCallback(
      (props: BottomSheetBackdropProps) => (
        <BottomSheetBackdrop
          {...props}
          appearsOnIndex={0}
          disappearsOnIndex={-1}
          opacity={0.5}
        />
      ),
      []
    )

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={memoizedSnapPoints}
        backdropComponent={renderBackdrop}
        onDismiss={onClose}
        handleIndicatorStyle={S.handleIndicator}
        backgroundStyle={S.background}
      >
        {title && (
          <View className="px-4 pb-4 border-b border-border">
            <Text className="text-lg font-semibold text-center">{title}</Text>
          </View>
        )}
        <BottomSheetView style={S.content}>{children}</BottomSheetView>
      </BottomSheetModal>
    )
  }
)

// Re-export provider for app layout
export { BottomSheetModalProvider }
```

## Styles

```tsx
// bottom-sheet.styles.ts
import { StyleSheet } from 'react-native'

export const BottomSheetStyles = StyleSheet.create({
  handleIndicator: {
    backgroundColor: '#E5E7EB',
    width: 40,
  },
  background: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  content: {
    flex: 1,
    padding: 16,
  },
})
```

## App Layout Setup

```tsx
// app/_layout.tsx
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { BottomSheetModalProvider } from '@/components/bottom-sheet'
import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <BottomSheetModalProvider>
        <Stack />
      </BottomSheetModalProvider>
    </GestureHandlerRootView>
  )
}
```

## Usage

### Basic Bottom Sheet

```tsx
import { useRef, useCallback } from 'react'
import { BottomSheet, BottomSheetRef } from '@/components/bottom-sheet'

export default function ProfileScreen() {
  const bottomSheetRef = useRef<BottomSheetRef>(null)

  const openSheet = useCallback(() => {
    bottomSheetRef.current?.present()
  }, [])

  const closeSheet = useCallback(() => {
    bottomSheetRef.current?.dismiss()
  }, [])

  return (
    <View>
      <Pressable onPress={openSheet}>
        <Text>Open Sheet</Text>
      </Pressable>

      <BottomSheet ref={bottomSheetRef} title="Options">
        <View className="gap-2">
          <Pressable className="p-4 bg-gray-100 rounded">
            <Text>Option 1</Text>
          </Pressable>
          <Pressable className="p-4 bg-gray-100 rounded">
            <Text>Option 2</Text>
          </Pressable>
          <Pressable onPress={closeSheet} className="p-4">
            <Text className="text-center text-red-500">Cancel</Text>
          </Pressable>
        </View>
      </BottomSheet>
    </View>
  )
}
```

### Select Replacement

```tsx
function SelectSheet({
  options,
  value,
  onChange,
  label,
}: SelectSheetProps) {
  const bottomSheetRef = useRef<BottomSheetRef>(null)

  return (
    <>
      <Pressable
        onPress={() => bottomSheetRef.current?.present()}
        className="border p-4 rounded flex-row justify-between"
        accessibilityRole="button"
        accessibilityLabel={label}
      >
        <Text>{value || 'Select...'}</Text>
        <ChevronDownIcon />
      </Pressable>

      <BottomSheet ref={bottomSheetRef} title={label} snapPoints={['40%']}>
        {options.map((option) => (
          <Pressable
            key={option.value}
            onPress={() => {
              onChange(option.value)
              bottomSheetRef.current?.dismiss()
            }}
            className={`p-4 ${value === option.value ? 'bg-primary/10' : ''}`}
            accessibilityRole="radio"
            accessibilityState={{ checked: value === option.value }}
          >
            <Text>{option.label}</Text>
          </Pressable>
        ))}
      </BottomSheet>
    </>
  )
}
```

## Accessibility

```tsx
<BottomSheetModal
  accessibilityLabel={title}
  accessibilityViewIsModal={true}
>
  {/* Content */}
</BottomSheetModal>
```

- Sheet acts as modal for screen readers
- Focus trapped within sheet when open
- Backdrop tap dismisses sheet
- Gesture to drag down and dismiss
