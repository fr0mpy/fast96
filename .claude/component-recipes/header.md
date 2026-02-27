# Header / Navigation Header

Custom navigation header with back button, title, and actions.

## Implementation

```tsx
// header.tsx
import { View, Pressable } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useRouter } from 'expo-router'
import { ChevronLeftIcon } from '@/components/icons'
import { Text } from '@/components/text'
import { HeaderStyles as S } from './header.styles'

type HeaderProps = {
  title?: string
  subtitle?: string
  showBackButton?: boolean
  onBackPress?: () => void
  leftContent?: React.ReactNode
  rightContent?: React.ReactNode
  transparent?: boolean
  large?: boolean
}

export function Header({
  title,
  subtitle,
  showBackButton = false,
  onBackPress,
  leftContent,
  rightContent,
  transparent = false,
  large = false,
}: HeaderProps) {
  const insets = useSafeAreaInsets()
  const router = useRouter()

  const handleBack = () => {
    if (onBackPress) {
      onBackPress()
    } else {
      router.back()
    }
  }

  return (
    <View
      className={S.container({ transparent })}
      style={{ paddingTop: insets.top }}
    >
      <View className={S.content}>
        {/* Left */}
        <View className={S.left}>
          {showBackButton && (
            <Pressable
              onPress={handleBack}
              className={S.backButton}
              accessibilityRole="button"
              accessibilityLabel="Go back"
            >
              <ChevronLeftIcon className="w-6 h-6 text-foreground" />
            </Pressable>
          )}
          {leftContent}
        </View>

        {/* Center - Title */}
        {!large && title && (
          <View className={S.center}>
            <Text className={S.title} numberOfLines={1}>
              {title}
            </Text>
            {subtitle && (
              <Text className={S.subtitle} numberOfLines={1}>
                {subtitle}
              </Text>
            )}
          </View>
        )}

        {/* Right */}
        <View className={S.right}>{rightContent}</View>
      </View>

      {/* Large title */}
      {large && title && (
        <View className={S.largeTitle}>
          <Text className={S.largeTitleText}>{title}</Text>
          {subtitle && <Text className={S.subtitle}>{subtitle}</Text>}
        </View>
      )}
    </View>
  )
}

// Header action button
export function HeaderButton({
  onPress,
  icon,
  label,
}: {
  onPress: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <Pressable
      onPress={onPress}
      className={S.actionButton}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      {icon}
    </Pressable>
  )
}
```

## Styles

```tsx
// header.styles.ts
import { cva } from 'class-variance-authority'

export const HeaderStyles = {
  container: cva('border-b border-gray-100', {
    variants: {
      transparent: {
        true: 'bg-transparent border-transparent',
        false: 'bg-white',
      },
    },
    defaultVariants: {
      transparent: false,
    },
  }),

  content: 'flex-row items-center h-14 px-4',

  left: 'flex-row items-center min-w-[60px]',
  center: 'flex-1 items-center',
  right: 'flex-row items-center justify-end min-w-[60px]',

  backButton: 'p-2 -ml-2 rounded-full active:bg-gray-100',

  title: 'text-base font-semibold text-foreground',
  subtitle: 'text-xs text-gray-500',

  largeTitle: 'px-4 pb-2',
  largeTitleText: 'text-3xl font-bold text-foreground',

  actionButton: 'p-2 rounded-full active:bg-gray-100',
} as const
```

## Usage with Expo Router

```tsx
// app/profile/_layout.tsx
import { Stack } from 'expo-router'

export default function ProfileLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Use custom header
      }}
    />
  )
}

// app/profile/index.tsx
import { Header, HeaderButton } from '@/components/header'
import { SettingsIcon } from '@/components/icons'

export default function ProfileScreen() {
  return (
    <SafeAreaWrapper edges={[]}>
      <Header
        title="Profile"
        showBackButton
        rightContent={
          <HeaderButton
            onPress={openSettings}
            icon={<SettingsIcon className="w-6 h-6" />}
            label="Settings"
          />
        }
      />
      <View className="flex-1 p-4">
        {/* Screen content */}
      </View>
    </SafeAreaWrapper>
  )
}
```

## Variants

```tsx
// Simple centered title
<Header title="Profile" />

// With back button
<Header title="Settings" showBackButton />

// With subtitle
<Header title="John Doe" subtitle="@johndoe" showBackButton />

// Large title (iOS style)
<Header title="Home" large />

// With actions
<Header
  title="Messages"
  rightContent={
    <>
      <HeaderButton icon={<SearchIcon />} label="Search" onPress={search} />
      <HeaderButton icon={<PlusIcon />} label="New message" onPress={compose} />
    </>
  }
/>

// Transparent (for hero images)
<Header showBackButton transparent />

// Custom left content
<Header
  leftContent={<Avatar src={user.avatar} size="sm" />}
  title={user.name}
/>
```

## Accessibility

- Back button has `accessibilityLabel="Go back"`
- Action buttons require `label` prop
- Title is announced by screen readers
- Touch targets are minimum 44x44
