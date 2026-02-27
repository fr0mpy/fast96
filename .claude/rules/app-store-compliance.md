# App Store Compliance (iOS & Android)

## Overview

Rules for developing React Native/Expo apps that pass iOS App Store and Google Play review. Following these guidelines during development prevents rejection at submission time.

## SDK & Build Requirements

| Platform | Requirement | Deadline | Expo SDK |
|----------|-------------|----------|----------|
| iOS/iPadOS | iOS 26 SDK | April 28, 2026 | SDK 53+ |
| Android | API level 35 (targetSdk) | August 31, 2025 | SDK 52+ |

```json
// app.json - Ensure correct SDK targets
{
  "expo": {
    "android": {
      "targetSdkVersion": 35,
      "compileSdkVersion": 35
    }
  }
}

// Or via expo-build-properties plugin
{
  "expo": {
    "plugins": [
      ["expo-build-properties", {
        "android": {
          "targetSdkVersion": 35
        }
      }]
    ]
  }
}
```

## Permissions

**Request ONLY permissions necessary for core functionality.**

### iOS Usage Descriptions

```json
// ALWAYS - specific, user-friendly descriptions
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "Scan QR codes to quickly start a fasting timer",
        "NSHealthShareUsageDescription": "Read your fasting data to show insights",
        "NSHealthUpdateUsageDescription": "Save fasting sessions to Apple Health"
      }
    }
  }
}

// NEVER - vague descriptions
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "Camera access",
        "NSHealthShareUsageDescription": "Health data"
      }
    }
  }
}
```

### Android Permissions

```json
// ALWAYS - minimal required permissions
{
  "expo": {
    "android": {
      "permissions": ["CAMERA"]
    }
  }
}

// NEVER - request permissions you don't need
{
  "expo": {
    "android": {
      "permissions": [
        "READ_CONTACTS",
        "ACCESS_FINE_LOCATION",
        "RECORD_AUDIO",
        "READ_SMS"
      ]
    }
  }
}
```

### Permission Request Timing

```tsx
// ALWAYS - request permissions in context
function ScannerScreen() {
  const [permission, requestPermission] = useCameraPermissions()

  if (!permission?.granted) {
    return (
      <View>
        <Text>{t('scanner.cameraNeeded')}</Text>
        <Button onPress={requestPermission}>
          {t('scanner.grantAccess')}
        </Button>
      </View>
    )
  }

  return <CameraScanner />
}

// NEVER - request all permissions at app launch
useEffect(() => {
  requestCameraPermission()
  requestLocationPermission()
  requestNotificationPermission()
}, [])
```

## User Accounts

**Apps with user accounts MUST provide account deletion (Google Play requirement).**

### Account Deletion Flow

```tsx
// MUST - provide in-app account deletion
function DeleteAccountScreen() {
  const { t } = useTranslation()
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    const confirmed = await showConfirmDialog({
      title: t('settings.deleteAccount.confirmTitle'),
      message: t('settings.deleteAccount.confirmMessage'),
      destructive: true,
    })

    if (!confirmed) return

    setIsDeleting(true)
    try {
      await api.deleteUserAccount()
      await SecureStore.deleteItemAsync('auth_token')
      router.replace('/login')
    } catch (error) {
      showError(t('errors.deleteAccountFailed'))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <View className="flex-1 p-4">
      <Text className="text-destructive mb-4">
        {t('settings.deleteAccount.warning')}
      </Text>
      <Button
        variant="destructive"
        onPress={handleDelete}
        loading={isDeleting}
        accessibilityLabel={t('settings.deleteAccount.button')}
      >
        {t('settings.deleteAccount.button')}
      </Button>
    </View>
  )
}
```

### Web Deletion Endpoint

```tsx
// MUST - also provide web-based deletion
// Required: https://fast96.health/delete-account

// Link from app settings
<Pressable
  onPress={() => Linking.openURL('https://fast96.health/delete-account')}
  accessibilityLabel={t('settings.deleteAccountWeb')}
>
  <Text>{t('settings.deleteAccountWeb')}</Text>
</Pressable>
```

## Health Data (HealthKit)

**Health apps have strict requirements on iOS.**

### HealthKit Entitlements

```json
{
  "expo": {
    "ios": {
      "entitlements": {
        "com.apple.developer.healthkit": true,
        "com.apple.developer.healthkit.access": []
      },
      "infoPlist": {
        "NSHealthShareUsageDescription": "Read your fasting and nutrition data to provide personalized insights",
        "NSHealthUpdateUsageDescription": "Save your fasting sessions to Apple Health for tracking"
      }
    }
  }
}
```

### Health Data Rules

| Requirement | Description |
|-------------|-------------|
| Purpose strings | MUST explain why each health data type is needed |
| No advertising | MUST NOT use health data for ads or marketing |
| Encryption | MUST encrypt health data at rest and in transit |
| Data minimization | MUST only request data types actually used |
| No third-party sharing | MUST NOT share health data without explicit consent |

```tsx
// ALWAYS - request specific health permissions
import * as Health from 'expo-health'

const healthPermissions = [
  Health.HealthPermission.ActiveCaloriesBurned,
  Health.HealthPermission.Steps,
  // Only what you need
]

// NEVER - request all health permissions
const healthPermissions = Object.values(Health.HealthPermission)
```

## Content Policies

### App Name & Icon

```tsx
// NEVER - use another company's brand
{
  "name": "Fast96 - Like MyFitnessPal",  // Trademark violation
  "icon": "./assets/icon-with-apple-logo.png"  // IP violation
}

// ALWAYS - use your own branding
{
  "name": "Fast96",
  "icon": "./assets/icon.png"
}
```

### Age Rating

| Content Type | Rating | Declaration |
|--------------|--------|-------------|
| No objectionable content | 4+ | Default |
| Infrequent mild content | 9+ | Declare in App Store Connect |
| Frequent/intense content | 12+ | Declare in App Store Connect |
| Adults only | 17+ | Declare in App Store Connect |

### User-Generated Content

```tsx
// MUST - implement content moderation for UGC
function PostContent({ content }: { content: string }) {
  const { isModerated, isFlagged } = useContentModeration(content)

  if (isFlagged) {
    return <ContentWarning />
  }

  return <Text>{content}</Text>
}

// MUST - provide reporting mechanism
<Button
  onPress={() => reportContent(contentId)}
  accessibilityLabel={t('content.report')}
>
  {t('content.report')}
</Button>
```

## App Metadata

### Required Assets

| Asset | iOS | Android |
|-------|-----|---------|
| App Icon | 1024x1024 PNG | 512x512 PNG |
| Adaptive Icon | N/A | 108x108 foreground |
| Splash Screen | Required | Required |
| Screenshots | 6.7", 6.5", 5.5" | Phone + Tablet |

### Metadata Quality

```tsx
// NEVER - placeholder or incomplete content
{
  "description": "Lorem ipsum dolor sit amet...",
  "releaseNotes": "Bug fixes and improvements"
}

// ALWAYS - specific, accurate descriptions
{
  "description": "Track intermittent fasting with personalized insights...",
  "releaseNotes": "- Added 16:8 fasting timer\n- Fixed notification timing\n- Improved HealthKit sync"
}
```

## Performance & Quality

### Crash Prevention

```tsx
// ALWAYS - wrap screens in error boundaries
function LogsScreen() {
  return (
    <ErrorBoundary fallback={<LogsErrorState />}>
      <LogsList />
    </ErrorBoundary>
  )
}

// ALWAYS - handle loading and error states
function DataComponent() {
  const { data, error, isLoading } = useQuery(...)

  if (error) return <ErrorState />
  if (isLoading) return <LoadingSkeleton />
  if (!data?.length) return <EmptyState />

  return <DataList data={data} />
}
```

### No Placeholder Content

```tsx
// NEVER - ship with placeholder content
<Text>TODO: Add description</Text>
<Image source={require('./placeholder.png')} />

// ALWAYS - complete, production-ready content
<Text>{t('feature.description')}</Text>
<Image source={require('./actual-image.png')} />
```

### Device Testing

Test on real devices before submission:
- iOS: iPhone SE (small), iPhone 15 Pro (large), iPad
- Android: Low-end (2GB RAM), mid-range, tablet

## Common Rejection Reasons

| Reason | Platform | Prevention |
|--------|----------|------------|
| Privacy manifest missing | iOS | Add `NSPrivacyAccessedAPITypes` in app.json |
| Over-permissioning | Android | Only request necessary permissions |
| App crashes | Both | Test on real devices, use error boundaries |
| Placeholder content | Both | Remove "Lorem ipsum", TODO screens |
| Missing account deletion | Android | Add in-app + web deletion flow |
| Vague permission descriptions | iOS | Write specific, user-friendly strings |
| No restore purchases | iOS | Add restore button for IAPs |
| Trademark infringement | Both | Don't use other brands in name/icon |
| Incomplete metadata | Both | Fill all required fields in store listings |
| Health data misuse | iOS | Follow HealthKit guidelines strictly |

## Pre-Submission Checklist

- [ ] SDK version meets store requirements
- [ ] All permissions have clear usage descriptions
- [ ] Account deletion flow implemented (if accounts exist)
- [ ] HealthKit entitlements configured (if health data used)
- [ ] No crashes on supported device range
- [ ] No placeholder content
- [ ] Privacy policy URL accessible
- [ ] App icons meet size requirements
- [ ] Screenshots prepared for all required sizes
- [ ] Release notes written

## Quick Reference

| Do | Don't |
|----|-------|
| Request permissions in context | Request all permissions at launch |
| Explain why data is needed | Use vague permission descriptions |
| Provide account deletion | Lock users into accounts |
| Handle all error states | Let app crash on errors |
| Test on real devices | Only test on simulator |
| Use specific release notes | "Bug fixes and improvements" |
