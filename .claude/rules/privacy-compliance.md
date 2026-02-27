# Privacy Compliance (React Native)

## Overview

Privacy non-compliance is the #1 app store rejection reason. 12% of iOS submissions in Q1 2025 were rejected for privacy manifest violations alone. This rule ensures apps meet all privacy requirements for both iOS and Android.

## iOS Privacy Manifests

**Required since Spring 2024 for all apps and third-party SDKs.**

### Required API Type Declarations

Apps using these APIs MUST declare them in privacy manifests:

| API Category | Examples | Reason Code |
|--------------|----------|-------------|
| File timestamp | `stat()`, `getattrlist()` | `NSPrivacyAccessedAPICategoryFileTimestamp` |
| System boot time | `systemUptime`, `mach_absolute_time()` | `NSPrivacyAccessedAPICategorySystemBootTime` |
| Disk space | `statfs()`, `volumeAvailableCapacity` | `NSPrivacyAccessedAPICategoryDiskSpace` |
| User defaults | `UserDefaults` | `NSPrivacyAccessedAPICategoryUserDefaults` |

### Configuration

```json
// app.json
{
  "expo": {
    "ios": {
      "privacyManifests": {
        "NSPrivacyAccessedAPITypes": [
          {
            "NSPrivacyAccessedAPIType": "NSPrivacyAccessedAPICategoryUserDefaults",
            "NSPrivacyAccessedAPITypeReasons": ["CA92.1"]
          },
          {
            "NSPrivacyAccessedAPIType": "NSPrivacyAccessedAPICategoryFileTimestamp",
            "NSPrivacyAccessedAPITypeReasons": ["C617.1"]
          }
        ],
        "NSPrivacyCollectedDataTypes": [],
        "NSPrivacyTrackingDomains": [],
        "NSPrivacyTracking": false
      }
    }
  }
}
```

### Common Reason Codes

| API Type | Code | Meaning |
|----------|------|---------|
| UserDefaults | CA92.1 | Access within app container |
| FileTimestamp | C617.1 | Access within app container |
| DiskSpace | E174.1 | Check if sufficient space for write |
| SystemBootTime | 35F9.1 | Calculate time intervals |

### Third-Party SDK Requirements

```tsx
// MUST - verify all SDKs have privacy manifests
// Check in Xcode: Build Settings > Privacy Manifest

// Common SDKs requiring privacy manifests:
// - Firebase
// - Facebook SDK
// - Google Analytics
// - Sentry
// - Amplitude

// If SDK lacks manifest, contact vendor or find alternative
```

## Privacy Nutrition Labels

**All data collection MUST be declared in App Store Connect.**

### Data Types to Declare

| Category | Data Types | Declaration Required |
|----------|------------|---------------------|
| Contact Info | Name, email, phone, address | If collected |
| Health & Fitness | Health data, fitness data | If using HealthKit |
| Financial Info | Payment info, credit score | If processing payments |
| Location | Precise location, coarse location | If using location services |
| Sensitive Info | Racial/ethnic data, biometric data | If collected |
| Identifiers | User ID, device ID | Almost always required |
| Usage Data | Product interaction, advertising data | If using analytics |
| Diagnostics | Crash data, performance data | If using crash reporting |

### Linked vs Not Linked to Identity

```tsx
// LINKED - data associated with user account
const userData = {
  userId: user.id,
  email: user.email,      // Linked to identity
  fastingHistory: data,   // Linked to identity
}

// NOT LINKED - anonymized data
const analyticsData = {
  eventType: 'screen_view',
  screenName: 'home',
  // No userId or identifying info
}
```

### Code Patterns

```tsx
// ALWAYS - minimize data collection
async function createAccount(email: string) {
  const userData = {
    email,
    createdAt: new Date().toISOString(),
    // Only collect what's necessary
  }
  return api.createUser(userData)
}

// NEVER - collect data "just in case"
async function createAccount(data: FormData) {
  const userData = {
    ...data,  // Over-collection - what's in here?
    deviceInfo: await getDeviceInfo(),  // Unnecessary
    contacts: await getContacts(),      // Privacy violation
  }
  return api.createUser(userData)
}
```

## Health Data Privacy

**Health data has the strictest privacy requirements.**

### HealthKit Authorization

```tsx
import * as Health from 'expo-health'

// ALWAYS - request specific permissions
const requestHealthPermissions = async () => {
  const permissions = [
    Health.HealthPermission.ActiveCaloriesBurned,
    Health.HealthPermission.Steps,
    // Only request what you actually use
  ]

  const { status } = await Health.requestPermissionsAsync(permissions)
  return status === 'granted'
}

// NEVER - request all available permissions
const requestHealthPermissions = async () => {
  const allPermissions = Object.values(Health.HealthPermission)
  // This will likely cause rejection
}
```

### Health Data Rules

| Rule | Implementation |
|------|----------------|
| No advertising use | Don't send health data to ad networks |
| No third-party sharing | Don't share without explicit consent |
| Encryption required | Use HTTPS, encrypt at rest |
| Purpose limitation | Only use for declared purpose |
| Data minimization | Don't store raw data unnecessarily |

```tsx
// ALWAYS - encrypt health data at rest
import * as SecureStore from 'expo-secure-store'

async function saveHealthData(data: HealthData) {
  await SecureStore.setItemAsync(
    'health_data',
    JSON.stringify(data)
  )
}

// NEVER - store health data in plain AsyncStorage
import AsyncStorage from '@react-native-async-storage/async-storage'

async function saveHealthData(data: HealthData) {
  await AsyncStorage.setItem('health_data', JSON.stringify(data))
  // INSECURE - health data requires encryption
}
```

### Health Data Minimization

```tsx
// ALWAYS - store only what you need
interface FastingSession {
  id: string
  startTime: string
  endTime: string
  durationHours: number
}

// NEVER - store raw HealthKit data
interface FastingSession {
  ...rawHealthKitResponse,  // Over-collection
  allSamples: Sample[],     // Unnecessary
}
```

## Android Data Safety

**Complete the Data Safety form in Play Console accurately.**

### Required Declarations

| Question | What to Declare |
|----------|-----------------|
| Data collected | All data types your app collects |
| Data shared | Data sent to third parties |
| Security practices | Encryption, deletion options |
| Data handling | Processing purposes |

### Account Deletion Requirement

```tsx
// MUST - provide in-app deletion
function AccountSettings() {
  const { t } = useTranslation()

  return (
    <View>
      <Pressable
        onPress={navigateToDeleteAccount}
        accessibilityLabel={t('settings.deleteAccount')}
        accessibilityRole="button"
      >
        <Text className="text-destructive">
          {t('settings.deleteAccount')}
        </Text>
      </Pressable>
    </View>
  )
}

// MUST - also provide web-based deletion
// Create: https://fast96.health/delete-account
// Link in Play Console: Data safety > Data deletion
```

### Account Deletion Implementation

```tsx
async function deleteUserAccount() {
  // 1. Confirm with user
  const confirmed = await showConfirmDialog({
    title: t('deleteAccount.confirmTitle'),
    message: t('deleteAccount.confirmMessage'),
    destructive: true,
  })
  if (!confirmed) return

  // 2. Delete server-side data
  await api.deleteAccount()

  // 3. Clear local data
  await SecureStore.deleteItemAsync('auth_token')
  await SecureStore.deleteItemAsync('user_data')
  await AsyncStorage.clear()

  // 4. Sign out of third-party services
  await firebase.auth().signOut()

  // 5. Navigate to login
  router.replace('/login')
}
```

### Data Export (GDPR/CCPA)

```tsx
// SHOULD - provide data export
async function exportUserData() {
  const { t } = useTranslation()

  try {
    const exportUrl = await api.requestDataExport()

    await Share.share({
      url: exportUrl,
      title: t('settings.exportData'),
    })
  } catch (error) {
    showError(t('errors.exportFailed'))
  }
}
```

## User Consent

### App Tracking Transparency (iOS)

```tsx
import { requestTrackingPermissionsAsync } from 'expo-tracking-transparency'

// MUST - request BEFORE any tracking
async function initializeApp() {
  // Request ATT first
  const { status } = await requestTrackingPermissionsAsync()

  // Initialize analytics based on consent
  if (status === 'granted') {
    await initializeAnalytics({ trackingEnabled: true })
  } else {
    await initializeAnalytics({ trackingEnabled: false })
  }
}

// NEVER - track before consent
async function initializeApp() {
  await initializeAnalytics()  // Tracking before consent = rejection
  await requestTrackingPermissionsAsync()
}
```

### ATT Prompt Customization

```json
// app.json - customize ATT prompt
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSUserTrackingUsageDescription": "This allows us to show you relevant content and measure ad effectiveness. Your data is never sold."
      }
    }
  }
}
```

### GDPR Consent

```tsx
// For EU users - obtain consent before analytics
function ConsentBanner() {
  const { t } = useTranslation()
  const [hasConsented, setConsent] = useConsentState()

  if (hasConsented !== null) return null

  return (
    <View className="p-4 bg-background border-t border-border">
      <Text>{t('consent.message')}</Text>
      <View className="flex-row gap-2 mt-4">
        <Button
          variant="secondary"
          onPress={() => setConsent(false)}
          accessibilityLabel={t('consent.reject')}
        >
          {t('consent.reject')}
        </Button>
        <Button
          onPress={() => setConsent(true)}
          accessibilityLabel={t('consent.accept')}
        >
          {t('consent.accept')}
        </Button>
      </View>
    </View>
  )
}
```

## Third-Party SDK Compliance

### SDK Audit Checklist

| Check | Action |
|-------|--------|
| Privacy manifest | Verify SDK includes PrivacyInfo.xcprivacy |
| Signature | SDK must be signed (Xcode 15+) |
| Data collection | Document what data SDK collects |
| Nutrition label | Declare SDK data in App Store Connect |
| ATT compliance | Ensure SDK respects ATT status |

### Common SDK Privacy Issues

```tsx
// Firebase - configure data collection
import analytics from '@react-native-firebase/analytics'

// Disable analytics if no consent
analytics().setAnalyticsCollectionEnabled(hasConsent)

// Facebook SDK - configure tracking
import { Settings } from 'react-native-fbsdk-next'

Settings.setAdvertiserTrackingEnabled(hasATTConsent)
Settings.setDataProcessingOptions(['LDU'], 0, 0)  // Limited Data Use
```

## Data Retention

```tsx
// SHOULD - implement data retention policies
const DATA_RETENTION_DAYS = 365

async function cleanupOldData() {
  const cutoffDate = subDays(new Date(), DATA_RETENTION_DAYS)

  // Remove old local data
  const sessions = await getStoredSessions()
  const recentSessions = sessions.filter(
    s => new Date(s.createdAt) > cutoffDate
  )
  await saveStoredSessions(recentSessions)
}

// Run periodically
useEffect(() => {
  cleanupOldData()
}, [])
```

## Common Privacy Rejection Reasons

| Reason | Fix |
|--------|-----|
| Missing privacy manifest | Add `NSPrivacyAccessedAPITypes` to app.json |
| Undeclared data collection | Update nutrition labels in App Store Connect |
| SDK without privacy manifest | Update SDK or contact vendor |
| Tracking before ATT consent | Request ATT before initializing analytics |
| Health data in AsyncStorage | Move to SecureStore with encryption |
| No account deletion | Implement in-app + web deletion flow |
| Vague usage descriptions | Rewrite permission strings to be specific |

## Privacy Checklist

- [ ] Privacy manifests configured for all required APIs
- [ ] All third-party SDKs have privacy manifests
- [ ] Nutrition labels accurately reflect data collection
- [ ] ATT requested before any tracking (iOS)
- [ ] GDPR consent flow implemented (if serving EU)
- [ ] Health data encrypted and minimized
- [ ] Account deletion available in-app and web
- [ ] Data export option available
- [ ] Privacy policy URL accessible and accurate
- [ ] Data retention policy implemented
