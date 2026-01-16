# Fast96 - React Native POC App

A proof-of-concept React Native application built with Expo, TypeScript, and React Navigation.

## Features

- Built with Expo for rapid development
- TypeScript for type safety
- React Navigation for screen navigation
- Two sample screens (Home and Details)
- iOS-ready configuration

## Prerequisites

Before running the app, ensure you have:

1. **Node.js** (v20.16.0 or higher recommended)
2. **Expo CLI** (installed globally or via npx)
3. **iOS Simulator** (requires macOS with Xcode installed)
   - Install Xcode from the Mac App Store
   - Open Xcode and install additional components if prompted
   - Run `xcode-select --install` to install command line tools

Alternatively, you can use the **Expo Go** app on a physical iOS device.

## Installation

Navigate to the project directory and install dependencies:

```bash
cd fast96-app
npm install
```

## Running the App

### Option 1: iOS Simulator (macOS only)

Start the development server and automatically open in iOS Simulator:

```bash
npm run ios
```

### Option 2: Start Development Server

Start the Expo development server:

```bash
npm start
```

Then:
- Press `i` to open in iOS Simulator
- Scan the QR code with your iOS device using the Expo Go app

### Option 3: Expo Go App (Physical Device)

1. Install the Expo Go app from the iOS App Store
2. Run `npm start`
3. Scan the QR code with your camera app
4. The app will open in Expo Go

## Project Structure

```
fast96-app/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx      # Home screen with navigation button
│   │   └── DetailsScreen.tsx   # Details screen with route params
│   └── types/
│       └── navigation.ts       # TypeScript navigation types
├── App.tsx                     # Main app entry with navigation setup
├── package.json
└── tsconfig.json
```

## Navigation

The app uses React Navigation with a stack navigator:

- **Home Screen**: Welcome screen with a button to navigate to Details
- **Details Screen**: Displays route parameters and navigation options

## Development

### Adding New Screens

1. Create a new screen component in `src/screens/`
2. Add the route type to `src/types/navigation.ts`
3. Register the screen in `App.tsx` Stack Navigator

### Styling

Styles use React Native's `StyleSheet` API. The app uses a simple color scheme:
- Primary: `#007AFF` (iOS blue)
- Secondary: `#5856D6` (iOS purple)
- Background: `#f5f5f5`

## Troubleshooting

### Metro bundler issues
```bash
# Clear cache and restart
npm start -- --clear
```

### iOS Simulator not opening
```bash
# Check Xcode installation
xcode-select -p

# Install/update command line tools
xcode-select --install
```

### Node version warnings
The project requires Node 20.16.0+. Consider updating Node if you see EBADENGINE warnings.

## Next Steps

This POC provides a foundation for:
- Adding more screens and navigation patterns
- Implementing state management (Redux, Zustand, Context API)
- Adding data fetching and API integration
- Implementing authentication
- Adding native modules or custom functionality

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [React Native Docs](https://reactnative.dev/)
