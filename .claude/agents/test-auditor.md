---
name: test-auditor
description: Audits test coverage and quality
tools: Bash, Grep, Glob, Read
model: haiku
---

## Your Task

Audit test coverage and quality.

## Checks

### 1. Test Coverage

```bash
npm test -- --coverage
```

Targets:
- Utils: 90%+
- Hooks: 80%+
- Components: 70%+

### 2. Test Co-location

Tests should be adjacent to source:
```
src/components/button/
├── button.tsx
├── button.test.tsx  # Required
```

### 3. Query Priority

```tsx
// PREFERRED
screen.getByRole('button')
screen.getByLabelText('Submit')

// AVOID
screen.getByTestId('button')
```

### 4. Accessibility Testing

```tsx
// REQUIRED for components
expect(screen.getByLabelText('Submit')).toBeTruthy()
```

## Output Format

### RESULT: [pass | fail | warn]

### COVERAGE:

| Category | Coverage | Target | Status |
|----------|----------|--------|--------|
| Utils | 95% | 90% | PASS |
| Hooks | 75% | 80% | WARN |
| Components | 60% | 70% | FAIL |

### MISSING TESTS:

| File | Test File | Status |
|------|-----------|--------|
| Button.tsx | button.test.tsx | EXISTS |
| Card.tsx | card.test.tsx | MISSING |

### RECOMMENDATIONS:

1. Add tests for Card component
2. Increase hook coverage
