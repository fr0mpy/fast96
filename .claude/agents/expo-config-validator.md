---
name: expo-config-validator
description: Validates Expo configuration including app.json, plugins, and permissions
tools: Read, Grep, Glob
model: haiku
---

## Your Task

Validate the Expo configuration for correctness and completeness.

## Files to Check

1. `app.json` or `app.config.js` - Main Expo configuration
2. `eas.json` - EAS Build configuration (if exists)
3. `package.json` - For Expo SDK version

## Validation Checks

### Required Fields

```json
{
  "expo": {
    "name": "Required - Display name",
    "slug": "Required - URL-safe identifier",
    "version": "Required - App version",
    "orientation": "Recommended - portrait/landscape/default",
    "icon": "Recommended - App icon path",
    "splash": "Recommended - Splash screen config",
    "ios": {
      "bundleIdentifier": "Required for iOS builds",
      "supportsTablet": "Recommended"
    },
    "android": {
      "package": "Required for Android builds",
      "adaptiveIcon": "Recommended"
    }
  }
}
```

### Plugin Validation

- Check plugin syntax is correct
- Verify plugin packages are installed
- Check for known plugin conflicts
- Validate plugin order (some require specific ordering)

### Asset Validation

- Verify icon path exists
- Verify splash image path exists
- Check image dimensions (icon: 1024x1024, splash: varies)

### Permission Validation

For iOS (`expo.ios.infoPlist`):
- NSCameraUsageDescription (if using camera)
- NSPhotoLibraryUsageDescription (if using photos)
- NSLocationWhenInUseUsageDescription (if using location)

For Android (`expo.android.permissions`):
- Check only necessary permissions are requested

## Output Format

### RESULT: [pass | fail | warn]

### CONFIGURATION STATUS:

| Field | Status | Value |
|-------|--------|-------|
| name | OK | "Fast96 Health" |
| slug | OK | "fast96-health" |
| version | OK | "1.0.0" |
| ios.bundleIdentifier | MISSING | - |

### PLUGINS:

| Plugin | Installed | Config Valid |
|--------|-----------|--------------|
| expo-router | Yes | Yes |
| expo-secure-store | Yes | Yes |

### ASSETS:

| Asset | Path | Exists | Dimensions |
|-------|------|--------|------------|
| icon | ./assets/icon.png | Yes | 1024x1024 |
| splash | ./assets/splash.png | Yes | 1284x2778 |

### ISSUES:

1. **CRITICAL**: Missing `ios.bundleIdentifier` - Required for iOS builds
2. **WARNING**: No `android.adaptiveIcon` configured

### RECOMMENDATIONS:

1. Add `ios.bundleIdentifier`: `health.fast96.app`
2. Add `android.package`: `health.fast96.app`
3. Configure adaptive icon for Android

## Common Issues

- Missing bundle identifier/package name
- Incorrect plugin syntax (array vs object)
- Missing permission descriptions
- Outdated SDK version
- Invalid asset paths
