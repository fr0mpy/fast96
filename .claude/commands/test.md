---
name: test
description: Run tests and fix any failures
invoked_by: user
---

## Test Command

Run tests and help fix failures.

## Process

### 1. Run Tests

```bash
# Run all tests
npm test

# Run with coverage
npm test -- --coverage

# Run specific file
npm test -- path/to/file.test.tsx

# Run related tests only
npm test -- --findRelatedTests src/components/Button.tsx

# Watch mode
npm test -- --watch
```

### 2. Analyze Results

Parse test output for:
- Failed tests
- Skipped tests
- Coverage gaps
- Slow tests

### 3. Fix Failures

For each failing test:
1. Understand expected vs actual behavior
2. Determine if test or implementation is wrong
3. Apply fix
4. Re-run to verify

## Test Patterns for React Native

### Component Tests

```tsx
import { render, screen, fireEvent } from '@testing-library/react-native'

describe('Button', () => {
  it('renders correctly', () => {
    render(<Button>Press me</Button>)
    expect(screen.getByText('Press me')).toBeTruthy()
  })

  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    render(<Button onPress={onPress}>Press me</Button>)
    fireEvent.press(screen.getByText('Press me'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('is accessible', () => {
    render(<Button accessibilityLabel="Submit form">Submit</Button>)
    expect(screen.getByLabelText('Submit form')).toBeTruthy()
  })
})
```

### Hook Tests

```tsx
import { renderHook, act } from '@testing-library/react-native'

describe('useCounter', () => {
  it('increments count', () => {
    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })
})
```

### Async Tests

```tsx
it('fetches data', async () => {
  render(<DataComponent />)

  // Wait for loading to finish
  expect(await screen.findByText('Data loaded')).toBeTruthy()
})
```

## Coverage Targets

| Type | Target |
|------|--------|
| Utils | 90%+ |
| Hooks | 80%+ |
| Components | 70%+ |
| Screens | 60%+ |

## Detox E2E Tests

```bash
# Build for testing
detox build --configuration ios.sim.debug

# Run E2E tests
detox test --configuration ios.sim.debug
```

## Output Format

```
╔══════════════════════════════════════════════════════════════╗
║                      TEST RESULTS                            ║
╚══════════════════════════════════════════════════════════════╝

📊 Test Summary:
├── Total: 45
├── ✅ Passed: 42
├── ❌ Failed: 2
└── ⏭️  Skipped: 1

┌──────────────────────────────────────────────────────────────┐
│ FAILED TESTS                                                 │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│ ❌ Button.test.tsx                                           │
│ ────────────────────────────────────────────────────────────│
│ Test: calls onPress when pressed                             │
│                                                              │
│ Expected: toHaveBeenCalledTimes(1)                           │
│ Received: toHaveBeenCalledTimes(0)                           │
│                                                              │
│ 💡 Likely cause: onPress prop not being passed through       │
│                                                              │
│ ❌ useAuth.test.ts                                           │
│ ────────────────────────────────────────────────────────────│
│ Test: handles token refresh                                  │
│                                                              │
│ Expected: { token: 'new-token' }                             │
│ Received: undefined                                          │
│                                                              │
│ 💡 Likely cause: Async not properly awaited                  │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ COVERAGE                                                     │
├──────────────────────────────────────────────────────────────┤
│ Category     │ Coverage │ Target  │ Status                   │
│──────────────┼──────────┼─────────┼──────────────────────────│
│ Utils        │ 95%      │ 90%     │ ✅ PASS                  │
│ Hooks        │ 78%      │ 80%     │ ⚠️  BELOW                │
│ Components   │ 72%      │ 70%     │ ✅ PASS                  │
│ Screens      │ 55%      │ 60%     │ ⚠️  BELOW                │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│ UNCOVERED CODE                                               │
├──────────────────────────────────────────────────────────────┤
│ src/hooks/useAuth.ts:45-52 (token refresh logic)             │
│ src/screens/ProfileScreen.tsx:78-95 (error handling)         │
└──────────────────────────────────────────────────────────────┘

🛠️  Would you like me to:
1. Fix the failing tests
2. Add missing test coverage
3. Both
```

## Common Test Fixes

### Missing Async Handling

```tsx
// ❌ Wrong
it('loads data', () => {
  render(<Component />)
  expect(screen.getByText('Loaded')).toBeTruthy()
})

// ✅ Fixed
it('loads data', async () => {
  render(<Component />)
  expect(await screen.findByText('Loaded')).toBeTruthy()
})
```

### Missing Mock

```tsx
// ❌ Missing mock
it('fetches users', async () => {
  render(<UserList />)
})

// ✅ With mock
jest.mock('@/api', () => ({
  fetchUsers: jest.fn().mockResolvedValue([{ id: 1, name: 'John' }])
}))

it('fetches users', async () => {
  render(<UserList />)
  expect(await screen.findByText('John')).toBeTruthy()
})
```
