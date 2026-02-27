# Accordion

Expandable/collapsible content sections.

## Implementation

```tsx
// accordion.tsx
import { useState, useCallback, ReactNode } from 'react'
import { View, Pressable, LayoutChangeEvent } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  interpolate,
} from 'react-native-reanimated'
import { ChevronDownIcon } from '@/components/icons'
import { Text } from '@/components/text'
import { AccordionStyles as S } from './accordion.styles'

type AccordionItemData = {
  key: string
  title: string
  content: ReactNode
}

type AccordionProps = {
  items: AccordionItemData[]
  allowMultiple?: boolean
  defaultExpanded?: string[]
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultExpanded = [],
}: AccordionProps) {
  const [expandedKeys, setExpandedKeys] = useState<string[]>(defaultExpanded)

  const toggleItem = useCallback(
    (key: string) => {
      setExpandedKeys((prev) => {
        if (prev.includes(key)) {
          return prev.filter((k) => k !== key)
        }
        if (allowMultiple) {
          return [...prev, key]
        }
        return [key]
      })
    },
    [allowMultiple]
  )

  return (
    <View className={S.container}>
      {items.map((item, index) => (
        <AccordionItem
          key={item.key}
          title={item.title}
          content={item.content}
          isExpanded={expandedKeys.includes(item.key)}
          onToggle={() => toggleItem(item.key)}
          isLast={index === items.length - 1}
        />
      ))}
    </View>
  )
}

function AccordionItem({
  title,
  content,
  isExpanded,
  onToggle,
  isLast,
}: {
  title: string
  content: ReactNode
  isExpanded: boolean
  onToggle: () => void
  isLast: boolean
}) {
  const [contentHeight, setContentHeight] = useState(0)
  const animation = useSharedValue(isExpanded ? 1 : 0)

  // Update animation when expanded state changes
  React.useEffect(() => {
    animation.value = withSpring(isExpanded ? 1 : 0, {
      damping: 15,
      stiffness: 120,
    })
  }, [isExpanded, animation])

  const contentStyle = useAnimatedStyle(() => ({
    height: interpolate(animation.value, [0, 1], [0, contentHeight]),
    opacity: animation.value,
  }))

  const iconStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${interpolate(animation.value, [0, 1], [0, 180])}deg` },
    ],
  }))

  const handleContentLayout = (event: LayoutChangeEvent) => {
    setContentHeight(event.nativeEvent.layout.height)
  }

  return (
    <View className={isLast ? '' : S.itemBorder}>
      <Pressable
        onPress={onToggle}
        className={S.header}
        accessibilityRole="button"
        accessibilityState={{ expanded: isExpanded }}
        accessibilityLabel={title}
      >
        <Text className={S.title}>{title}</Text>
        <Animated.View style={iconStyle}>
          <ChevronDownIcon className="w-5 h-5 text-gray-400" />
        </Animated.View>
      </Pressable>

      <Animated.View style={contentStyle} className="overflow-hidden">
        <View onLayout={handleContentLayout} className="absolute w-full">
          <View className={S.content}>{content}</View>
        </View>
      </Animated.View>
    </View>
  )
}

// Simple single accordion item
export function Collapsible({
  title,
  children,
  defaultExpanded = false,
}: {
  title: string
  children: ReactNode
  defaultExpanded?: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded)

  return (
    <Accordion
      items={[{ key: 'single', title, content: children }]}
      defaultExpanded={defaultExpanded ? ['single'] : []}
    />
  )
}
```

## Styles

```tsx
// accordion.styles.ts
export const AccordionStyles = {
  container: 'bg-white rounded-xl overflow-hidden',

  itemBorder: 'border-b border-gray-100',

  header: 'flex-row items-center justify-between px-4 py-4 active:bg-gray-50',

  title: 'text-base font-medium text-foreground flex-1 mr-4',

  content: 'px-4 pb-4',
} as const
```

## Usage

```tsx
// Basic accordion
const faqItems = [
  {
    key: 'q1',
    title: 'How do I reset my password?',
    content: (
      <Text className="text-gray-600">
        Go to Settings → Account → Reset Password...
      </Text>
    ),
  },
  {
    key: 'q2',
    title: 'How do I contact support?',
    content: (
      <Text className="text-gray-600">
        You can reach us at support@example.com...
      </Text>
    ),
  },
  {
    key: 'q3',
    title: 'What payment methods are accepted?',
    content: (
      <Text className="text-gray-600">
        We accept Visa, Mastercard, Apple Pay...
      </Text>
    ),
  },
]

<Accordion items={faqItems} />

// Allow multiple expanded
<Accordion items={faqItems} allowMultiple />

// Default expanded
<Accordion items={faqItems} defaultExpanded={['q1']} />

// Simple collapsible
<Collapsible title="Advanced Options">
  <View className="gap-2">
    <SwitchRow label="Debug Mode" value={debug} onValueChange={setDebug} />
    <SwitchRow label="Verbose Logging" value={verbose} onValueChange={setVerbose} />
  </View>
</Collapsible>

// FAQ section
function FAQScreen() {
  return (
    <ScreenWrapper>
      <View className="p-4 gap-4">
        <Text className="text-2xl font-bold">Frequently Asked Questions</Text>
        <Accordion items={faqItems} />
      </View>
    </ScreenWrapper>
  )
}
```

## Accessibility

- `accessibilityRole="button"` on header
- `accessibilityState.expanded` indicates state
- Content is properly hidden when collapsed
- Focus remains on trigger after toggle
