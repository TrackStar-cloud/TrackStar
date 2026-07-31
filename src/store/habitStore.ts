import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Habit } from '@/types/habit'

interface HabitStore {
  habits: Habit[]
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completions'>) => void
  removeHabit: (id: string) => void
  toggleCompletion: (id: string, dateKey: string) => void
  updateHabit: (id: string, updates: Partial<Habit>) => void
  setHabits: (habits: Habit[]) => void
}

export const useHabitStore = create<HabitStore>()(
  persist(
    (set) => ({
      habits: [],

      addHabit: (habit) =>
        set((state) => ({
          habits: [
            ...state.habits,
            {
              ...habit,
              id: crypto.randomUUID(),
              completions: {},
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      removeHabit: (id) =>
        set((state) => ({ habits: state.habits.filter((h) => h.id !== id) })),

      toggleCompletion: (id, dateKey) =>
        set((state) => ({
          habits: state.habits.map((h) => {
            if (h.id !== id) return h
            const completions = { ...h.completions }
            if (completions[dateKey]) delete completions[dateKey]
            else completions[dateKey] = true
            return { ...h, completions }
          }),
        })),

      updateHabit: (id, updates) =>
        set((state) => ({
          habits: state.habits.map((h) => (h.id === id ? { ...h, ...updates } : h)),
        })),

      setHabits: (habits) => set({ habits }),
    }),
    { name: 'trackstar-habits' }
  )
)
