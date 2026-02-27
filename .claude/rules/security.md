# Security Rules (React Native)

## Secure Storage

**NEVER store sensitive data in AsyncStorage.**

```tsx
// NEVER - plain AsyncStorage for secrets
import AsyncStorage from '@react-native-async-storage/async-storage'
await AsyncStorage.setItem('auth_token', token)  // INSECURE!

// ALWAYS - use SecureStore for sensitive data
import * as SecureStore from 'expo-secure-store'

await SecureStore.setItemAsync('auth_token', token)
const token = await SecureStore.getItemAsync('auth_token')
await SecureStore.deleteItemAsync('auth_token')
```

## What to Store Where

| Data Type | Storage | Example |
|-----------|---------|---------|
| Auth tokens | SecureStore | JWT, refresh tokens |
| API keys | SecureStore | Third-party API keys |
| User preferences | AsyncStorage | Theme, language |
| Cached data | AsyncStorage | API responses |
| Sensitive PII | SecureStore | SSN, payment info |

## Environment Variables

```tsx
// NEVER - hardcode secrets
const API_KEY = 'sk-1234567890'

// ALWAYS - use environment variables
// In app.config.js
export default {
  expo: {
    extra: {
      apiUrl: process.env.API_URL,
      // Don't put secrets in extra - they're in the bundle!
    },
  },
}

// For secrets, use EAS Secrets
// eas secret:create --name API_SECRET --value "..."

// Access in code (server-side only for secrets)
import Constants from 'expo-constants'
const apiUrl = Constants.expoConfig?.extra?.apiUrl
```

## Input Validation

```tsx
import { z } from 'zod'

// ALWAYS - validate user input
const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})

function handleLogin(email: string, password: string) {
  const result = LoginSchema.safeParse({ email, password })

  if (!result.success) {
    // Show validation errors
    return
  }

  // Proceed with validated data
  await api.login(result.data)
}
```

## API Security

```tsx
// ALWAYS - use HTTPS
const API_URL = 'https://api.fast96.health'  // Never http://

// ALWAYS - include auth headers securely
async function fetchWithAuth(url: string) {
  const token = await SecureStore.getItemAsync('auth_token')

  return fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  })
}
```

## SSL Pinning (High Security Apps)

```tsx
// For apps handling very sensitive data
// Use react-native-ssl-pinning or similar

import { fetch } from 'react-native-ssl-pinning'

const response = await fetch(url, {
  method: 'GET',
  sslPinning: {
    certs: ['cert1', 'cert2'],  // Certificate names in assets
  },
})
```

## Biometric Authentication

```tsx
import * as LocalAuthentication from 'expo-local-authentication'

async function authenticateWithBiometrics() {
  // Check hardware availability
  const hasHardware = await LocalAuthentication.hasHardwareAsync()
  if (!hasHardware) {
    return { success: false, error: 'no_hardware' }
  }

  // Check if enrolled
  const isEnrolled = await LocalAuthentication.isEnrolledAsync()
  if (!isEnrolled) {
    return { success: false, error: 'not_enrolled' }
  }

  // Authenticate
  const result = await LocalAuthentication.authenticateAsync({
    promptMessage: t('auth.biometricPrompt'),
    fallbackLabel: t('auth.usePasscode'),
    cancelLabel: t('common.cancel'),
  })

  return result
}

// Use for sensitive actions
async function viewSensitiveData() {
  const auth = await authenticateWithBiometrics()

  if (!auth.success) {
    Alert.alert(t('auth.failed'))
    return
  }

  // Show sensitive data
}
```

## Deep Link Validation

```tsx
// ALWAYS - validate deep link parameters
import { useLocalSearchParams } from 'expo-router'

function DeepLinkScreen() {
  const { action, id } = useLocalSearchParams()

  // Validate action is expected
  const ALLOWED_ACTIONS = ['view', 'edit', 'share']
  if (!ALLOWED_ACTIONS.includes(action as string)) {
    return <InvalidLinkScreen />
  }

  // Validate ID format
  if (!/^[a-zA-Z0-9-]+$/.test(id as string)) {
    return <InvalidLinkScreen />
  }

  return <ValidContent action={action} id={id} />
}
```

## Preventing Data Leaks

```tsx
// NEVER - log sensitive data
console.log('User data:', { email, password, token })

// ALWAYS - redact sensitive fields
console.log('User data:', { email, password: '[REDACTED]' })

// NEVER - show sensitive data in error messages
throw new Error(`Invalid password: ${password}`)

// ALWAYS - generic error messages
throw new Error('Invalid credentials')
```

## Clipboard Security

```tsx
import * as Clipboard from 'expo-clipboard'

// Clear clipboard after copying sensitive data
async function copyToken() {
  await Clipboard.setStringAsync(token)

  // Clear after 30 seconds
  setTimeout(async () => {
    await Clipboard.setStringAsync('')
  }, 30000)
}
```

## Screen Capture Protection

```tsx
// Prevent screenshots on sensitive screens (Android)
import { usePreventScreenCapture } from 'expo-screen-capture'

function SensitiveScreen() {
  usePreventScreenCapture()

  return <SensitiveContent />
}
```

## Session Management

```tsx
// Auto-logout after inactivity
import { AppState } from 'react-native'

const TIMEOUT = 5 * 60 * 1000  // 5 minutes

function useAutoLogout() {
  const lastActiveRef = useRef(Date.now())

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        const elapsed = Date.now() - lastActiveRef.current
        if (elapsed > TIMEOUT) {
          logout()
        }
      } else {
        lastActiveRef.current = Date.now()
      }
    })

    return () => subscription.remove()
  }, [])
}
```

## Security Checklist

- [ ] Auth tokens in SecureStore, not AsyncStorage
- [ ] No hardcoded secrets in code
- [ ] HTTPS for all API calls
- [ ] Input validation on all user input
- [ ] Deep link parameters validated
- [ ] No sensitive data in logs
- [ ] Biometric auth for sensitive actions
- [ ] Session timeout implemented
- [ ] Screen capture prevention (if needed)
