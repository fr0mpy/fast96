# Fast96 Theme Guidance

## Philosophy: Surgical Simplicity for Nighttime

Fast96 is a nighttime mode app where **simplicity is surgical**. Every element serves a purpose. Nothing is heavy, nothing is excessive. The UI should feel like a precision instrument—clean, minimal, and focused.

---

## Core Principles

### 1. **Night First**
- Night mode is the default and primary experience
- Day mode exists for edge cases, not as an equal alternative
- Design decisions favor low-light, restful environments

### 2. **Minimal is More**
- No heavy components or elaborate UI patterns
- Flat hierarchy, minimal depth
- Shadows are rare and subtle when used
- Borders are barely-there dividers, not bold separators

### 3. **Surgical Precision**
- Every pixel has intention
- Typography is crisp and legible, never decorative
- Spacing is generous but not wasteful
- Interactions are immediate and clear

### 4. **Restful, Not Dull**
- Dark doesn't mean lifeless
- Use subtle contrast to create hierarchy
- Primary colors provide just enough accent
- Text legibility is non-negotiable

---

## Color Usage

### Background Layers
```
background (#0A0A0B)     → Main app background, deepest layer
surface (#121214)        → Cards, containers, raised slightly
surfaceElevated (#1A1A1D) → Modals, overlays, highest layer
```

**When to use:**
- Use `background` for screen backgrounds
- Use `surface` for cards, list items, input fields
- Use `surfaceElevated` for modals, dropdowns, popovers

### Text Hierarchy
```
text (#F5F5F7)           → Primary content, headings, labels
textSecondary (#A0A0A8)  → Supporting text, descriptions
textTertiary (#68686F)   → Placeholders, disabled states, timestamps
```

**When to use:**
- Use `text` for anything the user must read
- Use `textSecondary` for secondary information
- Use `textTertiary` sparingly for de-emphasized content

### Interaction Colors
```
primary (#4A90E2)        → CTAs, links, active states
primarySubtle (#2A4A6B)  → Hover states, selected backgrounds
```

**When to use:**
- Use `primary` for buttons, links, focused inputs
- Use `primarySubtle` for subtle hover/selected states
- Never use primary for large surface areas

### Feedback Colors
```
success (#4CAF50)        → Confirmations, completed states
warning (#FFA726)        → Warnings, pending states
error (#EF5350)          → Errors, destructive actions
```

**When to use:**
- Use sparingly and only when truly needed
- Never use for decoration
- Prefer icons + text over color alone

### Separators
```
border (#2A2A2D)         → Subtle borders on inputs, cards
divider (#1E1E21)        → Hairline dividers between list items
```

**When to use:**
- Use `border` when you need a visible separator
- Use `divider` when you want barely-there separation
- Question if you need a separator at all

---

## Typography Scale

### Size Hierarchy
```
xxl (32px)  → Page titles (rare)
xl  (24px)  → Section headings
lg  (18px)  → Subsection headings
base (16px) → Body text, buttons, inputs (default)
sm  (14px)  → Secondary text, captions
xs  (12px)  → Timestamps, footnotes (use sparingly)
```

**Guidelines:**
- Default to `base` (16px) for most text
- Use larger sizes sparingly—this isn't a marketing site
- Never go below `xs` (12px)
- Line height matters: use `normal` (1.5) for body text

### Weight Hierarchy
```
semibold (600) → Headings, emphasized labels
medium (500)   → Button text, active states
regular (400)  → Body text, inputs (default)
```

**Guidelines:**
- Default to `regular` for most text
- Use `semibold` for headings and key actions
- Avoid mixing weights within a single text block

---

## Spacing System

```
xxl (48px) → Large section breaks
xl  (32px) → Between major sections
lg  (24px) → Around cards, between content blocks
md  (16px) → Default spacing, padding inside components
sm  (8px)  → Compact spacing, icon-text gaps
xs  (4px)  → Minimal gaps, icon padding
```

**Guidelines:**
- Default to `md` (16px) for most padding/margins
- Use `lg` (24px) for breathing room between sections
- Avoid arbitrary spacing—stick to the scale
- Generous whitespace is surgical, not wasteful

---

## Border Radius

```
full (9999px) → Pills, circular avatars
lg   (12px)   → Large cards, modals
md   (8px)    → Buttons, inputs, cards (default)
sm   (4px)    → Small components, tags
none (0px)    → When you want sharp edges
```

**Guidelines:**
- Default to `md` (8px) for most components
- Use `full` for pill-shaped elements
- Consistency matters—don't mix radii within similar components

---

## Shadows

Shadows are **rare** in Fast96. Night mode doesn't need heavy depth.

```
none → Default state (no shadow)
sm   → Subtle lift for cards on dark backgrounds
md   → Modals and overlays (when truly needed)
```

**Guidelines:**
- Start with `none`
- Only add shadows if content truly needs separation
- Night mode shadows are more subtle than day mode
- Never use shadows for decoration

---

## Component Patterns

### Buttons
```tsx
// Primary action
<Pressable style={{
  backgroundColor: theme.colors.primary,
  paddingVertical: theme.spacing.md,
  paddingHorizontal: theme.spacing.lg,
  borderRadius: theme.radii.md,
}}>
  <Text style={{
    color: '#FFFFFF',
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.medium,
  }}>
    Primary Action
  </Text>
</Pressable>

// Secondary action (ghost)
<Pressable style={{
  paddingVertical: theme.spacing.md,
  paddingHorizontal: theme.spacing.lg,
}}>
  <Text style={{
    color: theme.colors.text,
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.medium,
  }}>
    Secondary Action
  </Text>
</Pressable>
```

**Guidelines:**
- Primary buttons are filled with `primary` color
- Secondary buttons are text-only (ghost)
- Keep button text short and actionable
- Use medium weight for button text

### Cards
```tsx
<View style={{
  backgroundColor: theme.colors.surface,
  borderRadius: theme.radii.md,
  padding: theme.spacing.lg,
}}>
  {/* Card content */}
</View>
```

**Guidelines:**
- Use `surface` background
- Default to `md` radius
- Padding should be `lg` for comfortable touch targets
- Avoid borders unless necessary

### Inputs
```tsx
<TextInput
  style={{
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    color: theme.colors.text,
    fontSize: theme.typography.sizes.base,
  }}
  placeholderTextColor={theme.colors.textTertiary}
/>
```

**Guidelines:**
- Use `surface` background with subtle `border`
- Placeholder text uses `textTertiary`
- Input text uses `text` color
- Generous padding for easy interaction

### Lists
```tsx
<FlatList
  data={items}
  ItemSeparatorComponent={() => (
    <View style={{
      height: 1,
      backgroundColor: theme.colors.divider,
    }} />
  )}
  renderItem={({ item }) => (
    <View style={{
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
    }}>
      {/* List item content */}
    </View>
  )}
/>
```

**Guidelines:**
- Use `divider` for hairline separators
- Generous touch targets (minimum 44px height)
- Consider if separators are even needed

---

## Don'ts

❌ **No heavy gradients** – Flat colors only
❌ **No thick borders** – Hairlines or none
❌ **No decorative shadows** – Only for functional depth
❌ **No color overload** – Primary color is an accent, not a theme
❌ **No complex animations** – Keep interactions immediate
❌ **No arbitrary spacing** – Use the scale
❌ **No tiny text** – Nothing below 12px
❌ **No pure black or white** – Use theme colors for proper contrast

---

## Quick Reference

```tsx
import { useTheme } from '@/theme';

function MyComponent() {
  const { theme } = useTheme();

  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{
        color: theme.colors.text,
        fontSize: theme.typography.sizes.base,
        fontWeight: theme.typography.weights.regular,
      }}>
        Surgical simplicity.
      </Text>
    </View>
  );
}
```

---

## Remember

> Every element should feel intentional, not accidental.
> If you're questioning whether to add something, you probably don't need it.
> Simplicity is the ultimate sophistication.

**Night mode. Minimal. Surgical.**
