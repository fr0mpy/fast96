# Testing Standards (React Native)

## Testing Stack

| Layer | Tool | Purpose |
|-------|------|---------|
| Unit | Jest | Functions, hooks, utilities |
| Component | React Native Testing Library | UI components |
| Integration | RNTL + MSW | Features with mocked APIs |
| E2E | Detox | Full app flows on device |

## Test File Location

**Tests live alongside source files.**

```
src/components/ui/button/
├── button.tsx
├── button.test.tsx     # Unit/component tests
└── button.styles.ts
```

## Component Testing

```tsx
import { render, screen, fireEvent } from '@testing-library/react-native'
import { Button } from './button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button accessibilityLabel="Submit">Submit</Button>)

    expect(screen.getByText('Submit')).toBeTruthy()
  })

  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    render(
      <Button onPress={onPress} accessibilityLabel="Submit">
        Submit
      </Button>
    )

    fireEvent.press(screen.getByRole('button'))

    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('is disabled when loading', () => {
    render(
      <Button loading accessibilityLabel="Submit">
        Submit
      </Button>
    )

    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('has correct accessibility label', () => {
    render(<Button accessibilityLabel="Submit form">Submit</Button>)

    expect(screen.getByLabelText('Submit form')).toBeTruthy()
  })
})
```

## Query Priority

**Use accessible queries in order of preference:**

| Priority | Query | When to Use |
|----------|-------|-------------|
| 1 | `getByRole` | Interactive elements |
| 2 | `getByLabelText` | Form inputs, buttons |
| 3 | `getByText` | Static text |
| 4 | `getByTestId` | Last resort only |

```tsx
// BEST - role-based queries
screen.getByRole('button', { name: /submit/i })
screen.getByRole('textbox', { name: /email/i })

// GOOD - accessibility label
screen.getByLabelText('Submit form')
screen.getByLabelText('Email address')

// OK - text content
screen.getByText('Submit')

// AVOID - test IDs (unless no other option)
screen.getByTestId('submit-button')
```

## Hook Testing

```tsx
import { renderHook, act } from '@testing-library/react-native'
import { useCounter } from './useCounter'

describe('useCounter', () => {
  it('initializes with default value', () => {
    const { result } = renderHook(() => useCounter())

    expect(result.current.count).toBe(0)
  })

  it('increments count', () => {
    const { result } = renderHook(() => useCounter())

    act(() => {
      result.current.increment()
    })

    expect(result.current.count).toBe(1)
  })
})
```

## Async Testing

```tsx
import { render, screen, waitFor } from '@testing-library/react-native'

it('loads and displays data', async () => {
  render(<UserProfile userId="123" />)

  // Wait for loading to finish
  expect(await screen.findByText('John Doe')).toBeTruthy()
})

it('shows error state', async () => {
  server.use(
    rest.get('/api/user/:id', (req, res, ctx) => {
      return res(ctx.status(500))
    })
  )

  render(<UserProfile userId="123" />)

  await waitFor(() => {
    expect(screen.getByText('Failed to load')).toBeTruthy()
  })
})
```

## Mocking

```tsx
// Mock modules
jest.mock('@/services/api', () => ({
  fetchLogs: jest.fn(),
}))

// Mock navigation
jest.mock('expo-router', () => ({
  useRouter: () => ({
    push: jest.fn(),
    back: jest.fn(),
  }),
  useLocalSearchParams: () => ({ id: '123' }),
}))

// Mock async storage
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock')
)
```

## MSW for API Mocking

```tsx
// mocks/handlers.ts
import { rest } from 'msw'

export const handlers = [
  rest.get('/api/logs', (req, res, ctx) => {
    return res(
      ctx.json([
        { id: '1', message: 'Test log', level: 'info' }
      ])
    )
  }),
]

// mocks/server.ts
import { setupServer } from 'msw/node'
import { handlers } from './handlers'

export const server = setupServer(...handlers)

// jest.setup.ts
import { server } from './mocks/server'

beforeAll(() => server.listen())
afterEach(() => server.resetHandlers())
afterAll(() => server.close())
```

## Detox E2E Testing

```tsx
// e2e/login.test.ts
describe('Login Flow', () => {
  beforeAll(async () => {
    await device.launchApp()
  })

  beforeEach(async () => {
    await device.reloadReactNative()
  })

  it('should login successfully', async () => {
    await element(by.id('email-input')).typeText('user@example.com')
    await element(by.id('password-input')).typeText('password123')
    await element(by.id('login-button')).tap()

    await expect(element(by.text('Welcome'))).toBeVisible()
  })

  it('should show error for invalid credentials', async () => {
    await element(by.id('email-input')).typeText('wrong@example.com')
    await element(by.id('password-input')).typeText('wrong')
    await element(by.id('login-button')).tap()

    await expect(element(by.text('Invalid credentials'))).toBeVisible()
  })
})
```

## Detox Best Practices

```tsx
// Use testID for E2E (acceptable here)
<Pressable testID="login-button">

// Wait for elements
await waitFor(element(by.id('list')))
  .toBeVisible()
  .withTimeout(5000)

// Scroll to element
await element(by.id('scroll-view')).scrollTo('bottom')

// Match by text
await element(by.text('Submit')).tap()

// Match by label
await element(by.label('Close dialog')).tap()
```

## Jest Configuration

```js
// jest.config.js
module.exports = {
  preset: 'jest-expo',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?)|expo(nent)?|@expo(nent)?/.*|@expo-google-fonts/.*|react-navigation|@react-navigation/.*|@unimodules/.*|unimodules|sentry-expo|native-base|react-native-svg)',
  ],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
}
```

## Coverage Targets

| Type | Target |
|------|--------|
| Utils/Helpers | 90%+ |
| Hooks | 80%+ |
| Components | 70%+ |
| Services | 80%+ |

## Running Tests

```bash
# Unit/component tests
npm test
npm test -- --watch
npm test -- --coverage

# E2E tests (Detox)
npx detox build --configuration ios.sim.debug
npx detox test --configuration ios.sim.debug
```
