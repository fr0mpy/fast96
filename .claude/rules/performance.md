# Performance Rules (React Native)

## Performance Targets

| Metric | Target | Critical |
|--------|--------|----------|
| Cold Start | < 2s | < 4s |
| Warm Start | < 500ms | < 1s |
| Screen Transition | < 300ms | < 500ms |
| Touch Response | < 100ms | < 200ms |
| List Scroll | 60 FPS | 30 FPS |
| JS Thread | < 16ms/frame | < 32ms |
| JS Bundle | < 2MB | < 5MB |

## List Virtualization (CRITICAL)

**Never use ScrollView + map() for lists with more than 10 items.**

```tsx
// NEVER - ScrollView with map (renders ALL items)
<ScrollView>
  {logs.map(log => <LogItem key={log.id} log={log} />)}
</ScrollView>

// ALWAYS - FlatList for 10-100 items
<FlatList
  data={logs}
  renderItem={({ item }) => <LogItem log={item} />}
  keyExtractor={(item) => item.id}
  getItemLayout={(_, index) => ({
    length: ITEM_HEIGHT,
    offset: ITEM_HEIGHT * index,
    index,
  })}
  initialNumToRender={10}
  maxToRenderPerBatch={10}
  windowSize={5}
  removeClippedSubviews
/>

// BEST - FlashList for 100+ items
import { FlashList } from '@shopify/flash-list'

<FlashList
  data={logs}
  renderItem={({ item }) => <LogItem log={item} />}
  estimatedItemSize={ITEM_HEIGHT}
/>
```

## FlatList Optimization Props

| Prop | Purpose | Recommended Value |
|------|---------|-------------------|
| `getItemLayout` | Skip measurement | Fixed height function |
| `initialNumToRender` | Initial batch | 10 |
| `maxToRenderPerBatch` | Batch size | 10 |
| `windowSize` | Render window | 5-10 |
| `removeClippedSubviews` | Memory | `true` (Android) |
| `keyExtractor` | Stable keys | Unique ID function |

## Memoization

```tsx
// ALWAYS - memo list items
const LogItem = memo(function LogItem({ log }: { log: Log }) {
  return (
    <View className="p-4 border-b border-border">
      <Text>{log.message}</Text>
    </View>
  )
})

// ALWAYS - useCallback for handlers passed to list items
function LogsList({ logs }: { logs: Log[] }) {
  const handlePress = useCallback((id: string) => {
    router.push(Routes.logs.detail(id))
  }, [])

  const renderItem = useCallback(({ item }: { item: Log }) => (
    <LogItem log={item} onPress={handlePress} />
  ), [handlePress])

  return <FlatList data={logs} renderItem={renderItem} />
}

// ALWAYS - useMemo for expensive computations
const filteredLogs = useMemo(
  () => logs.filter(log => log.level === selectedLevel),
  [logs, selectedLevel]
)
```

## Animation Performance

```tsx
// NEVER - JS-driven animations (blocks JS thread)
import { Animated } from 'react-native'

Animated.timing(opacity, {
  toValue: 1,
  useNativeDriver: false, // BAD - runs on JS thread
}).start()

// ALWAYS - native driver for transform/opacity
Animated.timing(opacity, {
  toValue: 1,
  useNativeDriver: true, // GOOD - runs on UI thread
}).start()

// BEST - Reanimated for complex animations
import Animated, {
  useSharedValue,
  withSpring,
  useAnimatedStyle
} from 'react-native-reanimated'

function AnimatedCard() {
  const scale = useSharedValue(1)

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }))

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPressIn={() => { scale.value = withSpring(0.95) }}
        onPressOut={() => { scale.value = withSpring(1) }}
      >
        <CardContent />
      </Pressable>
    </Animated.View>
  )
}
```

## Image Optimization

```tsx
// NEVER - unoptimized images
<Image source={{ uri: imageUrl }} />

// ALWAYS - Expo Image with optimization
import { Image } from 'expo-image'

<Image
  source={{ uri: imageUrl }}
  placeholder={blurhash}
  contentFit="cover"
  transition={200}
  cachePolicy="memory-disk"
/>

// For local images, use require
<Image source={require('@/assets/logo.png')} />
```

## Hermes Engine

Hermes is enabled by default in Expo SDK 50+. Verify in `app.json`:

```json
{
  "expo": {
    "jsEngine": "hermes"
  }
}
```

**Hermes benefits:**
- 30-50% faster startup
- Lower memory usage
- Bytecode precompilation

## Lazy Loading

```tsx
import { lazy, Suspense } from 'react'

// Lazy load heavy screens
const HeavyChartScreen = lazy(() => import('./screens/HeavyChartScreen'))

function App() {
  return (
    <Suspense fallback={<ChartSkeleton />}>
      <HeavyChartScreen />
    </Suspense>
  )
}
```

## Avoiding Re-renders

```tsx
// NEVER - inline objects/functions (creates new reference every render)
<FlatList
  data={logs}
  renderItem={({ item }) => <LogItem log={item} />}  // BAD
  contentContainerStyle={{ padding: 16 }}            // BAD
/>

// ALWAYS - stable references
const CONTENT_STYLE = { padding: 16 }

const renderItem = useCallback(
  ({ item }) => <LogItem log={item} />,
  []
)

<FlatList
  data={logs}
  renderItem={renderItem}
  contentContainerStyle={CONTENT_STYLE}
/>
```

## Bundle Size

```bash
# Analyze bundle
npx react-native-bundle-visualizer

# Or with Expo
npx expo export --platform ios
# Check .expo/export folder
```

**Bundle optimization:**
- Use granular imports (no barrel exports)
- Remove unused dependencies
- Use tree-shakeable libraries
- Lazy load heavy features

## Profiling Tools

| Tool | Use For |
|------|---------|
| Flipper | General debugging, network, layout |
| React DevTools | Component profiler, re-renders |
| Xcode Instruments | iOS performance, memory |
| Android Studio Profiler | Android performance, memory |
| Reassure | Performance regression testing |

## Startup Optimization

```tsx
// Defer non-critical initialization
import * as SplashScreen from 'expo-splash-screen'

SplashScreen.preventAutoHideAsync()

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false)

  useEffect(() => {
    async function prepare() {
      // Load fonts, fetch initial data
      await loadFonts()
      await prefetchCriticalData()
      setAppIsReady(true)
    }
    prepare()
  }, [])

  const onLayoutRootView = useCallback(async () => {
    if (appIsReady) {
      await SplashScreen.hideAsync()
    }
  }, [appIsReady])

  if (!appIsReady) return null

  return (
    <View onLayout={onLayoutRootView}>
      <AppContent />
    </View>
  )
}
```

## InteractionManager

```tsx
// Defer heavy work until after animations complete
import { InteractionManager } from 'react-native'

useEffect(() => {
  const task = InteractionManager.runAfterInteractions(() => {
    // Heavy computation that would block animation
    processLargeDataset()
  })

  return () => task.cancel()
}, [])
```
