import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SettingsState {
  // Notification preferences
  milestoneAlerts: boolean;
  encouragementMessages: boolean;
  refeedReminders: boolean;

  // Privacy
  defaultPrivate: boolean;

  // Onboarding
  hasSeenOnboarding: boolean;

  // Actions
  setMilestoneAlerts: (enabled: boolean) => void;
  setEncouragementMessages: (enabled: boolean) => void;
  setRefeedReminders: (enabled: boolean) => void;
  setDefaultPrivate: (enabled: boolean) => void;
  setHasSeenOnboarding: (seen: boolean) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      milestoneAlerts: true,
      encouragementMessages: true,
      refeedReminders: true,
      defaultPrivate: false,
      hasSeenOnboarding: false,

      setMilestoneAlerts: (milestoneAlerts) => set({ milestoneAlerts }),
      setEncouragementMessages: (encouragementMessages) =>
        set({ encouragementMessages }),
      setRefeedReminders: (refeedReminders) => set({ refeedReminders }),
      setDefaultPrivate: (defaultPrivate) => set({ defaultPrivate }),
      setHasSeenOnboarding: (hasSeenOnboarding) => set({ hasSeenOnboarding }),
    }),
    {
      name: 'fast96-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
