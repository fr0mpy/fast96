import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RefeedMeal } from '../types';
import { APP_CONFIG } from '../config';

interface RefeedState {
  meals: RefeedMeal[];
  isLoading: boolean;
  error: string | null;

  // Actions
  addMeal: (params: {
    fastId: string;
    userId: string;
    foods: string;
    timing: string;
    notes: string;
    isPublic: boolean;
  }) => void;
  removeMeal: (mealId: string) => void;
  getMealsForFast: (fastId: string) => RefeedMeal[];
  clearMealsForFast: (fastId: string) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useRefeedStore = create<RefeedState>()(
  persist(
    (set, get) => ({
      meals: [],
      isLoading: false,
      error: null,

      addMeal: ({ fastId, userId, foods, timing, notes, isPublic }) => {
        // Parse foods from comma/newline separated string to array
        const foodsArray = foods
          .split(/[,\n]/)
          .map((food) => food.trim())
          .filter((food) => food.length > 0);

        const newMeal: RefeedMeal = {
          id: `refeed_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
          fastId,
          userId,
          foods: foodsArray,
          timing,
          notes,
          isPublic,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          meals: [newMeal, ...state.meals],
          isLoading: false,
          error: null,
        }));
      },

      removeMeal: (mealId) =>
        set((state) => ({
          meals: state.meals.filter((meal) => meal.id !== mealId),
        })),

      getMealsForFast: (fastId) => {
        return get().meals.filter((meal) => meal.fastId === fastId);
      },

      clearMealsForFast: (fastId) =>
        set((state) => ({
          meals: state.meals.filter((meal) => meal.fastId !== fastId),
        })),

      setLoading: (isLoading) => set({ isLoading }),

      setError: (error) => set({ error, isLoading: false }),
    }),
    {
      name: APP_CONFIG.STORAGE.REFEED_MEALS,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
