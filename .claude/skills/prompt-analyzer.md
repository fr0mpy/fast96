# Prompt Analysis & Classification

## Overview

Analyze user prompts to determine which rules, skills, and agents are relevant.

## Classification Process

1. **Extract keywords** from user prompt
2. **Match against triggers** in CLAUDE.md
3. **Prioritize** most relevant (max 3 rules, 2 skills)
4. **Identify agents** to invoke (pre-work, post-work)

## Keyword Categories

### Component Keywords
- component, ui, button, input, card, modal
- style, className, NativeWind, StyleSheet
- Triggers: `rules/components.md`, `skills/styling.md`

### Navigation Keywords
- route, navigate, screen, stack, tab
- Expo Router, navigation, deep link
- Triggers: `rules/routing.md`, `skills/navigation.md`

### Accessibility Keywords
- accessibilityLabel, accessibilityRole, VoiceOver, TalkBack
- a11y, screen reader, WCAG
- Triggers: `rules/accessibility.md`

### Performance Keywords
- FlatList, FlashList, memo, useMemo
- performance, slow, optimize, Hermes
- Triggers: `rules/performance.md`

### Testing Keywords
- test, spec, Jest, RNTL, Detox
- mock, coverage
- Triggers: `rules/testing.md`

## Agent Trigger Detection

### Pre-Work Agents

| Trigger Pattern | Agent |
|-----------------|-------|
| "create component" | `pre-code-check` |
| "add package", "install" | `package-checker` |
| "modify API", "change endpoint" | `api-contract-guardian` |
| "refactor", "rename" | `breaking-change-predictor` |

### Post-Work Agents

| Trigger Pattern | Agent |
|-----------------|-------|
| After component created | `rn-component-auditor` |
| After UI work | `rn-accessibility-auditor` |
| After adding dependency | `rn-bundle-tracker` |

## Classification Output Format

```
Rules:
- rules/components.md
- rules/accessibility.md

Skills:
- skills/styling.md

Agents (pre):
- pre-code-check

Agents (post):
- rn-component-auditor
- rn-accessibility-auditor
```

## Priority Rules

1. **Explicit mentions** take priority over implicit
2. **Specific rules** over general rules
3. **Maximum 3 rules** to avoid context overload
4. **Maximum 2 skills** per prompt

## Example Classifications

### "Create a button component"
```
Rules: components.md, accessibility.md
Skills: styling.md
Agents (pre): pre-code-check
Agents (post): rn-component-auditor, rn-accessibility-auditor
```

### "Fix the navigation bug"
```
Rules: routing.md
Skills: navigation.md
Agents (pre): none
Agents (post): navigation-auditor
```

### "Optimize the logs list"
```
Rules: performance.md
Skills: react-patterns.md
Agents (pre): none
Agents (post): rn-performance-profiler
```

### "Add authentication"
```
Rules: security.md, data-fetching.md
Skills: react-patterns.md
Agents (pre): challenge-thinking
Agents (post): security-auditor
```
