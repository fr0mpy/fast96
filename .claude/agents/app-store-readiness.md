---
name: app-store-readiness
description: Validates app store submission requirements for iOS and Android
tools: Read, Bash, Glob
model: haiku
---

## Your Task

Audit app for App Store and Google Play submission readiness.

## Configuration Files

```bash
# Check app.json/app.config.js
cat app.json

# Check EAS config
cat eas.json
```

## Validation Checklist

### 1. App Identity

| Field | iOS | Android | Status |
|-------|-----|---------|--------|
| App Name | ✓ | ✓ | |
| Bundle ID / Package | ✓ | ✓ | |
| Version | ✓ | ✓ | |
| Build Number | ✓ | ✓ | |

```json
{
  "expo": {
    "name": "My App",
    "slug": "my-app",
    "version": "1.0.0",
    "ios": {
      "bundleIdentifier": "com.company.myapp",
      "buildNumber": "1"
    },
    "android": {
      "package": "com.company.myapp",
      "versionCode": 1
    }
  }
}
```

### 2. App Icons

| Platform | Size | Required |
|----------|------|----------|
| iOS | 1024x1024 | ✓ |
| Android | 512x512 | ✓ |
| Adaptive Icon (Android) | 108x108 foreground | ✓ |

```bash
# Check icon exists
ls -la assets/icon.png
file assets/icon.png  # Should show dimensions
```

### 3. Splash Screen

| Platform | Requirement |
|----------|-------------|
| iOS | Launch screen (Expo handles) |
| Android | Splash screen image |

```json
{
  "expo": {
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#ffffff"
    }
  }
}
```

### 4. Permissions

```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSCameraUsageDescription": "Used to scan barcodes",
        "NSPhotoLibraryUsageDescription": "Used to select profile photo"
      }
    },
    "android": {
      "permissions": ["CAMERA", "READ_EXTERNAL_STORAGE"]
    }
  }
}
```

### 5. Privacy Policy

Required for both stores:
- Must be accessible URL
- Must describe data collection
- Must be in app.json

```json
{
  "expo": {
    "ios": {
      "privacyManifests": {
        "NSPrivacyAccessedAPITypes": []
      }
    }
  }
}
```

### 6. Content Rating

- Age rating questionnaire completed
- Content descriptors accurate

### 7. Screenshots

| Store | Sizes Required |
|-------|----------------|
| iOS | 6.7", 6.5", 5.5" iPhones |
| iOS | 12.9" iPad (if universal) |
| Android | Phone + Tablet (if supported) |

## Output Format

### RESULT: [ready | needs-work | blocked]

### SUBMISSION READINESS:

| Category | iOS | Android |
|----------|-----|---------|
| App Identity | ✅/❌ | ✅/❌ |
| Icons | ✅/❌ | ✅/❌ |
| Splash | ✅/❌ | ✅/❌ |
| Permissions | ✅/❌ | ✅/❌ |
| Privacy | ✅/❌ | ✅/❌ |

### BLOCKING ISSUES:

| Issue | Platform | Fix |
|-------|----------|-----|
| [Issue] | iOS/Android | [How to fix] |

### WARNINGS:

| Warning | Platform | Recommendation |
|---------|----------|----------------|
| [Warning] | iOS/Android | [Suggestion] |

### MISSING ASSETS:

| Asset | Required Size | Current |
|-------|---------------|---------|
| Icon | 1024x1024 | Missing |
| Splash | 2048x2048 | 1024x1024 |

### PERMISSIONS AUDIT:

| Permission | Declared | Used | Description |
|------------|----------|------|-------------|
| Camera | ✅ | ✅ | Scan barcodes |
| Location | ❌ | ✅ | MISSING! |

### PRE-SUBMISSION CHECKLIST:

- [ ] Version bumped
- [ ] Build number incremented
- [ ] Privacy policy URL valid
- [ ] All permissions have descriptions
- [ ] Icons meet requirements
- [ ] Screenshots prepared
- [ ] Release notes written
