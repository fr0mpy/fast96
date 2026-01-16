import { NavigatorScreenParams } from '@react-navigation/native';

// Auth Stack
export type AuthStackParamList = {
  Welcome: undefined;
  SignUp: undefined;
  SignIn: undefined;
};

// Fast Stack
export type FastStackParamList = {
  StartFast: undefined;
  ActiveFast: undefined;
  BreakFast: undefined;
  Completed: { fastId: string };
  DayInfo: { day: number };
};

// Track Stack
export type TrackStackParamList = {
  WaterTracker: undefined;
  Journal: undefined;
  JournalEntry: { entryId?: string };
};

// Chat Stack
export type ChatStackParamList = {
  ChatRoom: undefined;
  Profile: { userId: string };
};

// Refeed Stack
export type RefeedStackParamList = {
  RefeedPlanner: undefined;
  RefeedMeal: { mealId?: string };
};

// Settings Stack
export type SettingsStackParamList = {
  Settings: undefined;
  Account: undefined;
  Notifications: undefined;
  Privacy: undefined;
  AIPrompts: undefined;
  About: undefined;
};

// Main Tab Navigator
export type MainTabParamList = {
  FastTab: NavigatorScreenParams<FastStackParamList>;
  TrackTab: NavigatorScreenParams<TrackStackParamList>;
  ChatTab: NavigatorScreenParams<ChatStackParamList>;
  RefeedTab: NavigatorScreenParams<RefeedStackParamList>;
  SettingsTab: NavigatorScreenParams<SettingsStackParamList>;
};

// Root Navigator
export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};

// Legacy types for existing screens (will be removed after migration)
export type LegacyRootStackParamList = {
  Home: undefined;
  Details: { itemId: number };
};
