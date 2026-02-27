# Bundle Optimization (React Native)

## Overview

React Native uses **Metro** bundler with **Hermes** engine. Bundle size directly impacts startup time and app store limits.

## Bundle Size Targets

| Metric | Target | Critical |
|--------|--------|----------|
| JS Bundle | < 2MB | < 5MB |
| iOS App | < 50MB | < 100MB |
| Android APK | < 15MB | < 25MB |
| Android AAB | < 10MB | < 20MB |

## Granular Imports

**ALWAYS use granular imports - avoid barrel exports.**

```tsx
// NEVER - barrel import (pulls entire library)
import { Card, Badge, Spinner } from '@/components/ui'

// ALWAYS - granular imports
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'

// NEVER - import entire lodash
import _ from 'lodash'
_.debounce(fn, 300)

// ALWAYS - import specific function
import debounce from 'lodash/debounce'
debounce(fn, 300)

// BETTER - use dedicated small package
import { debounce } from 'lodash-es'
// or
import debounce from 'just-debounce-it'
```

## Tree-Shaking

Metro's tree-shaking is less aggressive than Webpack. Help it by:

```tsx
// NEVER - re-export everything
// components/ui/index.ts
export * from './button'
export * from './card'
export * from './modal'

// ALWAYS - explicit exports
// components/ui/button/index.ts
export { Button } from './button'
export type { ButtonProps } from './types'
```

## Lazy Loading

```tsx
import { lazy, Suspense } from 'react'

// Lazy load heavy screens
const SettingsScreen = lazy(() => import('./screens/SettingsScreen'))
const ChartScreen = lazy(() => import('./screens/ChartScreen'))

function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Navigator>
        <Screen name="Settings" component={SettingsScreen} />
        <Screen name="Charts" component={ChartScreen} />
      </Navigator>
    </Suspense>
  )
}

// For conditional features
const HeavyFeature = lazy(() => import('./features/HeavyFeature'))

function FeatureWrapper({ enabled }) {
  if (!enabled) return null

  return (
    <Suspense fallback={<FeatureSkeleton />}>
      <HeavyFeature />
    </Suspense>
  )
}
```

## Hermes Engine

Hermes is enabled by default in Expo SDK 50+.

**Benefits:**
- Bytecode precompilation (faster startup)
- Lower memory usage
- Smaller bundle size

**Verify in app.json:**
```json
{
  "expo": {
    "jsEngine": "hermes"
  }
}
```

**Hermes limitations - avoid:**
```tsx
// NEVER - eval (not supported)
eval('console.log("hi")')

// NEVER - Function constructor
new Function('return 1 + 1')()

// NEVER - with statement
with (obj) { prop }
```

## Image Optimization

```tsx
// Use optimized formats
// - WebP for photos
// - SVG for icons (via react-native-svg)
// - PNG for transparency

// Resize images to actual display size
// Don't include 3000x3000 image for 100x100 display

// Use expo-image for runtime optimization
import { Image } from 'expo-image'

<Image
  source={{ uri: imageUrl }}
  contentFit="cover"
  cachePolicy="memory-disk"
/>
```

## Font Optimization

```tsx
// Only load fonts you actually use
const [fontsLoaded] = useFonts({
  'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
  'Inter-Medium': require('./assets/fonts/Inter-Medium.ttf'),
  // Don't load Inter-Light if not used
})

// Consider using system fonts
// iOS: San Francisco
// Android: Roboto
```

## Dependency Audit

```bash
# Check bundle size impact
npx react-native-bundle-visualizer

# Find large dependencies
npx depcheck

# Check for duplicates
npx npm-dedupe
```

**Questions to ask before adding dependencies:**
1. Does an Expo equivalent exist? (prefer expo-*)
2. Is there a smaller alternative?
3. Can I implement this in <50 lines?
4. Is it tree-shakeable?

## Common Large Dependencies

| Package | Size | Alternative |
|---------|------|-------------|
| moment | 300KB | date-fns (tree-shakeable) |
| lodash | 500KB | lodash-es or just-* |
| axios | 150KB | fetch (built-in) |
| react-native-firebase | varies | @react-native-firebase/* (modular) |

## Metro Configuration

```js
// metro.config.js
const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

// Enable bundle minification
config.transformer.minifierConfig = {
  keep_classnames: false,
  keep_fnames: false,
  mangle: true,
  toplevel: true,
}

module.exports = config
```

## Bundle Analysis

```bash
# Generate bundle with source map
npx react-native bundle \
  --platform ios \
  --dev false \
  --entry-file index.js \
  --bundle-output bundle.js \
  --sourcemap-output bundle.map

# Analyze
npx source-map-explorer bundle.js bundle.map

# Or use Expo
npx expo export --platform ios
# Check .expo/export folder
```

## Asset Optimization

```json
// app.json
{
  "expo": {
    "assetBundlePatterns": ["**/*"],
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#00af66"
      }
    }
  }
}
```

## Production Build Checklist

- [ ] Remove console.log statements
- [ ] Remove unused imports
- [ ] Remove unused dependencies
- [ ] Optimize images (correct sizes, WebP format)
- [ ] Enable Hermes
- [ ] Run bundle analysis
- [ ] Test on low-end device
