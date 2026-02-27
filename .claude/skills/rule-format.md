# Rule Definition Format

## Overview

Rules define coding standards and patterns that Claude should follow and enforce.

## Template

```markdown
# [Rule Name]

## Overview
Brief description of what this rule covers.

## [Section 1]

### Pattern
[Show the correct pattern]

### Anti-Pattern
[Show what to avoid]

### Examples

```tsx
// NEVER - [why this is wrong]
[bad code]

// ALWAYS - [why this is right]
[good code]
```

## [Section 2]
...

## Quick Reference

| Do | Don't |
|----|-------|
| [correct] | [incorrect] |
```

## Example: Accessibility Rule

```markdown
# Accessibility Rules (React Native)

## Core Principle

**Every interactive element MUST have accessibility props.**

## Required Props

| Prop | Purpose | Required For |
|------|---------|--------------|
| `accessibilityLabel` | Text for screen reader | All interactive |
| `accessibilityRole` | Element type | All interactive |
| `accessibilityHint` | Action description | Complex actions |

## Interactive Elements

### Pattern

```tsx
<Pressable
  onPress={handleClose}
  accessibilityLabel={t('accessibility.close')}
  accessibilityRole="button"
  accessibilityHint={t('accessibility.closesDialog')}
>
  <Icon name="x" accessibilityElementsHidden />
</Pressable>
```

### Anti-Pattern

```tsx
// NEVER - no accessibility props
<Pressable onPress={handleClose}>
  <Icon name="x" />
</Pressable>
```
```

## Rule Categories

### Architecture Rules
- Components, routing, theming
- File structure, naming conventions

### Quality Rules
- Accessibility, security, performance
- Testing, error handling

### Process Rules
- Git conventions, PR format
- Code review standards

## Formatting Guidelines

1. **Use tables** for quick reference
2. **Show code examples** for patterns
3. **Explain why** not just what
4. **Keep concise** - rules should be scannable
5. **Use NEVER/ALWAYS** for clarity

## Trigger Keywords

Each rule should define trigger keywords in CLAUDE.md:

```markdown
| Rule | Triggers |
|------|----------|
| `rules/accessibility.md` | accessibilityLabel, VoiceOver, TalkBack, a11y |
```

## Rule Hierarchy

1. **MUST** - Required, violations are errors
2. **SHOULD** - Recommended, violations are warnings
3. **MAY** - Optional, suggestions only
