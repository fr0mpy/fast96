import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { JournalEntry } from '../types';
import { APP_CONFIG } from '../config';
import { getHoursElapsed } from '../utils/time';

interface JournalState {
  entries: JournalEntry[];
  isLoading: boolean;
  error: string | null;

  // Actions
  addEntry: (params: { fastId: string; userId: string; content: string; fastStartTime: string }) => void;
  removeEntry: (entryId: string) => void;
  getEntriesForFast: (fastId: string) => JournalEntry[];
  clearEntriesForFast: (fastId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useJournalStore = create<JournalState>()(
  persist(
    (set, get) => ({
      entries: [],
      isLoading: false,
      error: null,

      addEntry: ({ fastId, userId, content, fastStartTime }) => {
        const newEntry: JournalEntry = {
          id: `journal_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
          fastId,
          userId,
          content,
          hourOfFast: Math.floor(getHoursElapsed(fastStartTime)),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          entries: [newEntry, ...state.entries],
          isLoading: false,
          error: null,
        }));
      },

      removeEntry: (entryId) =>
        set((state) => ({
          entries: state.entries.filter((entry) => entry.id !== entryId),
        })),

      getEntriesForFast: (fastId) => {
        return get().entries.filter((entry) => entry.fastId === fastId);
      },

      clearEntriesForFast: (fastId) =>
        set((state) => ({
          entries: state.entries.filter((entry) => entry.fastId !== fastId),
        })),

      setLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error, isLoading: false }),
    }),
    {
      name: APP_CONFIG.STORAGE.JOURNAL_ENTRIES,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
