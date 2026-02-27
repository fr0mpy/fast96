# Accessibility Rules (React Native)

## Core Principle

**Every interactive element MUST have accessibility props.** VoiceOver (iOS) and TalkBack (Android) users must be able to use the entire app.

## Required Props

| Prop | Purpose | Required For |
|------|---------|--------------|
| `accessibilityLabel` | Text announced by screen reader | All interactive elements |
| `accessibilityRole` | Element type (button, link, etc.) | All interactive elements |
| `accessibilityHint` | What happens when activated | Actions with non-obvious results |
| `accessibilityState` | Current state (selected, disabled, etc.) | Stateful elements |

## Interactive Elements

```tsx
// NEVER - bare Pressable without accessibility
<Pressable onPress={handleClose}>
  <Icon name="x" />
</Pressable>

// ALWAYS - full accessibility props
import { useTranslation } from 'react-i18next'

function CloseButton({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation()

  return (
    <Pressable
      onPress={onClose}
      accessibilityLabel={t('accessibility.close')}
      accessibilityRole="button"
      accessibilityHint={t('accessibility.closesDialog')}
    >
      <Icon name="x" accessibilityElementsHidden />
    </Pressable>
  )
}
```

## Accessibility Roles

| Role | Use For |
|------|---------|
| `button` | Pressable actions |
| `link` | Navigation actions |
| `checkbox` | Toggle with checked state |
| `radio` | Single selection from group |
| `switch` | On/off toggle |
| `slider` | Value selection |
| `header` | Section headings |
| `image` | Meaningful images |
| `text` | Read-only text |
| `search` | Search inputs |
| `tab` | Tab navigation |
| `tablist` | Tab container |

## Accessibility State

```tsx
// Toggle button
<Pressable
  accessibilityRole="checkbox"
  accessibilityState={{ checked: isSelected }}
  accessibilityLabel={t('filters.showErrors')}
>

// Disabled button
<Pressable
  accessibilityRole="button"
  accessibilityState={{ disabled: isLoading }}
  accessibilityLabel={t('actions.submit')}
>

// Loading state
<View
  accessibilityRole="progressbar"
  accessibilityState={{ busy: true }}
  accessibilityLabel={t('accessibility.loading')}
>
```

## Form Controls

```tsx
// NEVER - TextInput without label
<TextInput placeholder="Enter email" />

// ALWAYS - labeled input
<View>
  <Text nativeID="email-label">{t('forms.email')}</Text>
  <TextInput
    accessibilityLabel={t('forms.email')}
    accessibilityLabelledBy="email-label"
    accessibilityHint={t('forms.emailHint')}
    keyboardType="email-address"
    autoComplete="email"
  />
</View>
```

## Images

```tsx
// Decorative image (no meaning)
<Image
  source={decorativePattern}
  accessibilityElementsHidden
/>

// Meaningful image
<Image
  source={userAvatar}
  accessibilityLabel={t('profile.avatarOf', { name: user.name })}
  accessibilityRole="image"
/>
```

## Lists

```tsx
// FlatList with accessibility
<FlatList
  data={items}
  accessibilityRole="list"
  accessibilityLabel={t('logs.list')}
  renderItem={({ item, index }) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={t('logs.item', {
        level: item.level,
        message: item.message
      })}
      accessibilityHint={t('logs.tapToViewDetails')}
    >
      <LogItem item={item} />
    </Pressable>
  )}
/>
```

## Focus Management

```tsx
// Focus first element in modal
import { useRef, useEffect } from 'react'
import { AccessibilityInfo, findNodeHandle } from 'react-native'

function Modal({ visible, children }) {
  const firstFocusRef = useRef(null)

  useEffect(() => {
    if (visible && firstFocusRef.current) {
      const node = findNodeHandle(firstFocusRef.current)
      if (node) {
        AccessibilityInfo.setAccessibilityFocus(node)
      }
    }
  }, [visible])

  return (
    <View accessibilityViewIsModal={visible}>
      <Text ref={firstFocusRef} accessibilityRole="header">
        {title}
      </Text>
      {children}
    </View>
  )
}
```

## Live Regions

```tsx
// Announce dynamic content changes
<View
  accessibilityLiveRegion="polite"
  accessibilityLabel={t('notifications.newMessage', { count })}
>
  <Badge count={count} />
</View>

// Urgent announcements
<View
  accessibilityLiveRegion="assertive"
  accessibilityLabel={t('errors.submissionFailed')}
>
  <ErrorMessage />
</View>
```

## Touch Targets

```tsx
// ALWAYS - minimum 44x44 points
<Pressable
  style={{ minWidth: 44, minHeight: 44 }}
  hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
>

// For small visual elements, use hitSlop
<Pressable hitSlop={20}>
  <SmallIcon size={24} />
</Pressable>
```

## Color Contrast

- Minimum contrast ratio: **4.5:1** for normal text
- Minimum contrast ratio: **3:1** for large text (18pt+)
- Don't convey information with color alone

## Testing

```bash
# iOS Simulator
# Settings > Accessibility > VoiceOver > On

# Android Emulator
# Settings > Accessibility > TalkBack > On

# Or use Accessibility Inspector (Xcode)
```

## Platform Differences

| Behavior | iOS (VoiceOver) | Android (TalkBack) |
|----------|-----------------|-------------------|
| Reading order | Visual order | Visual order |
| Actions | Swipe up/down | Double tap + hold |
| Headings | Rotor navigation | Heading navigation |
| Links | Rotor navigation | Links navigation |
