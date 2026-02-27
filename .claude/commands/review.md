---
name: review
description: Review current changes for issues before committing
invoked_by: user
---

## Review Command

Review staged and unstaged changes for issues.

## Process

### 1. Gather Changes

```bash
# View all changes
git diff
git diff --staged

# List changed files
git status --short
```

### 2. Review Checklist

For each changed file, check:

#### Code Quality
- [ ] No console.log/debugger statements
- [ ] No commented-out code
- [ ] No TODO/FIXME without ticket reference
- [ ] No magic numbers (use constants)
- [ ] No hardcoded strings (use i18n)

#### React Native Specific
- [ ] No inline styles (use styles.ts)
- [ ] FlatList has keyExtractor and getItemLayout
- [ ] List items are memoized
- [ ] Pressable has accessibilityLabel
- [ ] No Platform.OS scattered (use Platform.select or component)

#### Performance
- [ ] Heavy computations wrapped in useMemo
- [ ] Callbacks wrapped in useCallback
- [ ] No unnecessary re-renders
- [ ] Images optimized

#### Accessibility
- [ ] All interactive elements have accessibilityLabel
- [ ] accessibilityRole set correctly
- [ ] accessibilityState for dynamic states

#### Security
- [ ] No secrets in code
- [ ] Sensitive data uses SecureStore
- [ ] User input validated

### 3. Run Automated Checks

```bash
# TypeScript
npm run typecheck

# Lint
npm run lint

# Tests
npm test
```

## Output Format

```
╔══════════════════════════════════════════════════════════════╗
║                      CODE REVIEW                             ║
╚══════════════════════════════════════════════════════════════╝

📁 Files Changed: 5
├── src/screens/HomeScreen.tsx
├── src/components/Button/button.tsx
├── src/components/Button/styles.ts
├── src/hooks/useData.ts
└── src/utils/format.ts

┌──────────────────────────────────────────────────────────────┐
│ ISSUES FOUND                                                 │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ❌ CRITICAL                                                  │
│ ────────────────────────────────────────────────────────────│
│ 1. [HomeScreen.tsx:45]                                       │
│    console.log('debug') - Remove before commit               │
│                                                              │
│ 2. [useData.ts:23]                                           │
│    API_KEY hardcoded - Move to environment variable          │
│                                                              │
│ ⚠️  WARNINGS                                                 │
│ ────────────────────────────────────────────────────────────│
│ 1. [Button/button.tsx:15]                                    │
│    Missing accessibilityLabel on Pressable                   │
│                                                              │
│ 2. [format.ts:42]                                            │
│    Magic number 1000 - Extract to constant                   │
│                                                              │
│ 💡 SUGGESTIONS                                               │
│ ────────────────────────────────────────────────────────────│
│ 1. [HomeScreen.tsx:78]                                       │
│    Consider memoizing this list item component               │
│                                                              │
│ 2. [useData.ts:45]                                           │
│    Could benefit from React Query for caching                │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ AUTOMATED CHECKS                                             │
├──────────────────────────────────────────────────────────────┤
│ TypeScript:  ✅ No errors                                    │
│ ESLint:      ⚠️  2 warnings                                  │
│ Tests:       ✅ All passing                                  │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ SUMMARY                                                      │
├──────────────────────────────────────────────────────────────┤
│ ❌ 2 critical issues must be fixed                           │
│ ⚠️  2 warnings should be addressed                           │
│ 💡 2 suggestions for improvement                             │
└──────────────────────────────────────────────────────────────┘

🛠️  Would you like me to fix the critical issues? [Y/n]
```

## Quick Fixes

Offer to automatically fix:
- Remove console.log statements
- Add missing accessibilityLabel with placeholder
- Extract magic numbers to constants
- Add memo() to list item components
