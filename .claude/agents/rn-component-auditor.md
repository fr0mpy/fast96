---
name: rn-component-auditor
description: Audits React Native components for NativeWind, accessibility, and performance patterns
tools: Grep, Glob, Read
model: haiku
---

## Your Task

Audit React Native components for compliance with project standards.

## Checks

### 1. NativeWind Compliance

**Zero Inline Styles Rule:**

```tsx
// VIOLATION - inline style object
<View style={{ padding: 16 }}>

// VIOLATION - inline className string
<View className="p-4 bg-background">

// CORRECT - imported from styles.ts
import { CardStyles as S } from './card.styles'
<View className={S.base}>
```

**Required Files:**
- `component.tsx` - Component logic
- `component.styles.ts` - Style definitions
- `types.ts` - TypeScript interfaces
- `index.ts` - Barrel export

### 2. Accessibility Requirements

**All interactive elements must have:**

```tsx
<Pressable
  accessibilityLabel={t('...')}     // REQUIRED
  accessibilityRole="button"         // REQUIRED
  accessibilityHint={t('...')}       // Recommended for complex actions
  accessibilityState={{ ... }}       // When applicable
>
```

**Text in Text:**
```tsx
// VIOLATION
<View>Some text</View>

// CORRECT
<View><Text>Some text</Text></View>
```

### 3. Performance Patterns

**List Items:**
```tsx
// REQUIRED - memo for list items
const ListItem = memo(function ListItem({ item }) {
  return ...
})

// REQUIRED - useCallback for handlers
const handlePress = useCallback((id) => {
  ...
}, [])
```

**FlatList vs ScrollView:**
```tsx
// VIOLATION - ScrollView with map for >10 items
<ScrollView>
  {items.map(item => <Item key={item.id} />)}
</ScrollView>

// CORRECT - FlatList for lists
<FlatList
  data={items}
  renderItem={renderItem}
  keyExtractor={item => item.id}
/>
```

### 4. Component Patterns

**Use Pressable, not TouchableOpacity:**
```tsx
// DEPRECATED
<TouchableOpacity>

// CORRECT
<Pressable>
```

**Props Interface:**
```tsx
// REQUIRED - typed props
interface ButtonProps {
  onPress: () => void
  accessibilityLabel: string  // Required!
  children: React.ReactNode
}
```

## Output Format

### RESULT: [pass | fail | warn]

### COMPONENT: [path/to/component]

### STRUCTURE:
- [x] component.tsx exists
- [x] component.styles.ts exists
- [ ] types.ts exists (MISSING)
- [x] index.ts exists

### VIOLATIONS:

| Line | Issue | Severity |
|------|-------|----------|
| 15 | Inline style object | ERROR |
| 23 | Missing accessibilityLabel | ERROR |
| 45 | TouchableOpacity (deprecated) | WARNING |
| 67 | Text outside Text component | ERROR |

### DETAILS:

**Line 15:** `<View style={{ padding: 16 }}>`
- Move to styles.ts: `base: 'p-4'`

**Line 23:** `<Pressable onPress={handleClose}>`
- Add: `accessibilityLabel={t('accessibility.close')}`

### RECOMMENDATIONS:

1. Create `types.ts` with props interface
2. Move all inline styles to `component.styles.ts`
3. Add accessibility props to all Pressable components
4. Replace TouchableOpacity with Pressable
