# Agent Definition Format

## Template

```markdown
---
name: agent-name
description: Brief description of what the agent does
tools: Grep, Glob, Read, Bash (list tools needed)
model: haiku | sonnet | opus (optional, defaults to inherit)
---

## Your Task

[Clear description of what the agent should accomplish]

## Context

[Background information the agent needs]

## Steps

1. [First step]
2. [Second step]
3. [Continue as needed]

## Output Format

### RESULT: [pass | fail | warn | info]

### SUMMARY:
[Brief summary of findings]

### DETAILS:
[Detailed findings, organized by category]

### RECOMMENDATIONS:
[Actionable recommendations if applicable]
```

## Example: Component Auditor

```markdown
---
name: rn-component-auditor
description: Audits React Native components for NativeWind, accessibility, and performance patterns
tools: Grep, Glob, Read
model: haiku
---

## Your Task

Audit the specified component(s) for React Native best practices.

## Checks

1. **NativeWind Compliance**
   - No inline style objects
   - Styles imported from *.styles.ts
   - Uses cn() for conditional classes

2. **Accessibility**
   - All Pressable have accessibilityLabel
   - accessibilityRole specified
   - Text wrapped in Text component

3. **Performance**
   - memo() on list items
   - useCallback for handlers
   - No inline functions in renderItem

## Output Format

### RESULT: [pass | fail | warn]

### COMPONENT: [component path]

### VIOLATIONS:
- [ ] Line X: Missing accessibilityLabel
- [ ] Line Y: Inline style object

### RECOMMENDATIONS:
[Fixes for each violation]
```

## Agent Categories

### Pre-Work Agents
Run BEFORE making changes to prevent issues.

```markdown
---
name: pre-code-check
description: Searches for existing code to prevent duplication
---

## Priority
REUSE > EXTEND > CREATE

## Steps
1. Search for similar components
2. Check for existing utilities
3. Report findings before creating new code
```

### Post-Work Agents
Run AFTER changes to validate quality.

```markdown
---
name: rn-accessibility-auditor
description: Validates accessibility compliance
---

## Checks
- accessibilityLabel on all interactive elements
- accessibilityRole specified
- Touch targets >= 44pt
```

### On-Demand Agents
Run when explicitly requested.

```markdown
---
name: detox-tester
description: Runs E2E tests with Detox
---

## Steps
1. Build app for testing
2. Run Detox test suite
3. Report results
```

## Tool Selection

| Tool | Use For |
|------|---------|
| Read | Reading specific files |
| Grep | Searching file contents |
| Glob | Finding files by pattern |
| Bash | Running commands |
| WebFetch | Fetching external resources |
| WebSearch | Searching the web |

## Model Selection

| Model | Use For |
|-------|---------|
| haiku | Simple checks, fast execution |
| sonnet | Complex analysis, code generation |
| opus | Architectural decisions, deep analysis |

## Output Conventions

- **RESULT**: Overall status (pass/fail/warn/info)
- **SUMMARY**: One-line summary
- **DETAILS**: Organized findings
- **RECOMMENDATIONS**: Actionable fixes

## Naming Convention

`[scope]-[action].md`

Examples:
- `rn-component-auditor.md`
- `expo-config-validator.md`
- `pre-code-check.md`
