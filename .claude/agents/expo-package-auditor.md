---
name: expo-package-auditor
description: Verifies Expo package compatibility and SDK version alignment
tools: Read, Grep, Bash
model: haiku
---

## Your Task

Audit installed packages for Expo SDK compatibility and best practices.

## Checks

### 1. SDK Version Alignment

Verify all expo-* packages match the installed SDK version.

```bash
# Check SDK version
npx expo-doctor
```

### 2. Expo Package Preferences

| Instead Of | Use |
|------------|-----|
| react-native-async-storage | @react-native-async-storage/async-storage |
| react-native-camera | expo-camera |
| react-native-image-picker | expo-image-picker |
| react-native-fs | expo-file-system |
| react-native-device-info | expo-device + expo-constants |
| react-native-keychain | expo-secure-store |
| react-native-maps | react-native-maps (supported) |
| lottie-react-native | lottie-react-native (supported) |

### 3. Native Module Detection

Flag packages that require native code in Expo Managed workflow:

```
INCOMPATIBLE with Managed:
- react-native-ble-plx (requires custom native code)
- react-native-firebase (use @react-native-firebase/* with dev client)
```

### 4. Version Compatibility

Check for known incompatibilities:
- React version vs React Native version
- Expo SDK vs React Native version
- Reanimated version vs Expo SDK

## Output Format

### RESULT: [pass | fail | warn]

### SDK VERSION: [version]

### PACKAGE AUDIT:

| Package | Version | SDK Compatible | Notes |
|---------|---------|----------------|-------|
| expo | 52.0.0 | Yes | - |
| expo-router | 4.0.0 | Yes | - |
| react-native-reanimated | 3.16.0 | Yes | - |
| react-native-gesture-handler | 2.20.0 | Yes | - |

### ISSUES:

1. **CRITICAL**: `some-package@1.0.0` is incompatible with Expo SDK 52
2. **WARNING**: `other-package` has an Expo alternative: `expo-other`

### RECOMMENDATIONS:

1. Run `npx expo install` to fix version mismatches
2. Replace `some-package` with `expo-alternative`
3. Consider using Expo dev client for native modules

## Commands

```bash
# Fix version mismatches
npx expo install --fix

# Check doctor
npx expo-doctor

# Check for outdated
npx expo install --check
```

## Workflow Compatibility

### Expo Managed (No Native Code)

Packages must:
- Be pure JavaScript, OR
- Be an official Expo package, OR
- Use config plugins only

### Expo Dev Client (Custom Native Code)

Required when using:
- react-native-firebase
- Custom native modules
- Packages without config plugins
