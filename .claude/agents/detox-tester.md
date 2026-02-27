---
name: detox-tester
description: Runs E2E tests with Detox and reports results
tools: Bash, Read, Grep
model: haiku
---

## Your Task

Run Detox E2E tests and report results.

## Commands

### Build

```bash
# iOS
npx detox build --configuration ios.sim.debug

# Android
npx detox build --configuration android.emu.debug
```

### Run Tests

```bash
# iOS
npx detox test --configuration ios.sim.debug

# Android
npx detox test --configuration android.emu.debug

# Specific test file
npx detox test e2e/login.test.ts --configuration ios.sim.debug
```

## Test Patterns

### Element Selection

```ts
// By ID (preferred)
element(by.id('login-button'))

// By text
element(by.text('Submit'))

// By label (accessibility)
element(by.label('Close dialog'))

// By type
element(by.type('RCTTextInput'))
```

### Actions

```ts
// Tap
await element(by.id('button')).tap()

// Type text
await element(by.id('input')).typeText('hello')

// Clear and type
await element(by.id('input')).clearText()
await element(by.id('input')).typeText('new text')

// Scroll
await element(by.id('scroll')).scroll(200, 'down')

// Swipe
await element(by.id('card')).swipe('left')
```

### Assertions

```ts
// Visibility
await expect(element(by.id('welcome'))).toBeVisible()
await expect(element(by.id('error'))).not.toBeVisible()

// Text
await expect(element(by.id('title'))).toHaveText('Welcome')

// Existence
await expect(element(by.id('item'))).toExist()
```

### Waiting

```ts
// Wait for element
await waitFor(element(by.id('loaded')))
  .toBeVisible()
  .withTimeout(5000)

// Wait for text
await waitFor(element(by.text('Success')))
  .toBeVisible()
  .withTimeout(3000)
```

## Test Structure

```ts
// e2e/login.test.ts
describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp()
  })

  beforeEach(async () => {
    await device.reloadReactNative()
  })

  it('should login with valid credentials', async () => {
    await element(by.id('email-input')).typeText('user@example.com')
    await element(by.id('password-input')).typeText('password123')
    await element(by.id('login-button')).tap()

    await waitFor(element(by.text('Welcome')))
      .toBeVisible()
      .withTimeout(5000)
  })

  it('should show error for invalid credentials', async () => {
    await element(by.id('email-input')).typeText('wrong@example.com')
    await element(by.id('password-input')).typeText('wrong')
    await element(by.id('login-button')).tap()

    await expect(element(by.text('Invalid credentials'))).toBeVisible()
  })
})
```

## Output Format

### RESULT: [pass | fail]

### TEST SUMMARY:

| Suite | Tests | Passed | Failed |
|-------|-------|--------|--------|
| Login | 5 | 5 | 0 |
| Navigation | 3 | 2 | 1 |
| Profile | 4 | 4 | 0 |
| **Total** | **12** | **11** | **1** |

### FAILED TESTS:

**Navigation > should navigate to settings**
```
Error: Element not found
  at element(by.id('settings-tab'))
```

Possible causes:
1. Element ID mismatch - check testID prop
2. Element not rendered - check screen state
3. Animation not complete - add waitFor

### RECOMMENDATIONS:

1. Add `testID="settings-tab"` to settings tab
2. Add waitFor before assertion
3. Check navigation state before test

## Best Practices

- Use `testID` prop for test selectors
- Wait for animations/network
- Reset state between tests
- Use unique IDs across screens
- Avoid flaky selectors (by.type)
