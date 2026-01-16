import { create } from 'zustand';
import { Fast } from '../types';

interface FastState {
  currentFast: Fast | null;
  history: Fast[];
  isLoading: boolean;
  error: string | null;

  // Actions
  setCurrentFast: (fast: Fast | null) => void;
  setHistory: (history: Fast[]) => void;
  addToHistory: (fast: Fast) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearFast: () => void;
}

export const useFastStore = create<FastState>((set) => ({
  currentFast: null,
  history: [],
  isLoading: false,
  error: null,

  setCurrentFast: (currentFast) =>
    set({ currentFast, isLoading: false, error: null }),

  setHistory: (history) => set({ history }),

  addToHistory: (fast) =>
    set((state) => ({ history: [fast, ...state.history] })),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error, isLoading: false }),

  clearFast: () => set({ currentFast: null }),
}));
