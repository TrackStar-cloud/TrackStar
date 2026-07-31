import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FoodEntry, WeightEntry, MealType } from '@/types/food'

interface CalorieStore {
  entries: FoodEntry[]
  weightLog: WeightEntry[]
  calorieGoal: number
  addEntry: (entry: Omit<FoodEntry, 'id'>) => void
  removeEntry: (id: string) => void
  updateEntry: (id: string, updates: Partial<FoodEntry>) => void
  logWeight: (dateKey: string, weight: number) => void
  setCalorieGoal: (goal: number) => void
  getEntriesForDay: (dateKey: string) => FoodEntry[]
  getEntriesByMeal: (dateKey: string) => Record<MealType, FoodEntry[]>
  getDayTotals: (dateKey: string) => { calories: number; protein: number; carbs: number; fat: number }
  getLatestWeight: () => number | null
  getWeekCalories: (startKey: string) => number[]
}

export const useCalorieStore = create<CalorieStore>()(
  persist(
    (set, get) => ({
      entries: [],
      weightLog: [],
      calorieGoal: 2000,

      addEntry: (entry) =>
        set((state) => ({
          entries: [...state.entries, { ...entry, id: crypto.randomUUID() }],
        })),

      removeEntry: (id) =>
        set((state) => ({ entries: state.entries.filter((e) => e.id !== id) })),

      updateEntry: (id, updates) =>
        set((state) => ({
          entries: state.entries.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),

      logWeight: (dateKey, weight) =>
        set((state) => {
          const existing = state.weightLog.findIndex((w) => w.dateKey === dateKey)
          if (existing >= 0) {
            const updated = [...state.weightLog]
            updated[existing] = { dateKey, weight }
            return { weightLog: updated }
          }
          return { weightLog: [...state.weightLog, { dateKey, weight }] }
        }),

      setCalorieGoal: (goal) => set({ calorieGoal: goal }),

      getEntriesForDay: (dateKey) =>
        get().entries.filter((e) => e.dateKey === dateKey),

      getEntriesByMeal: (dateKey) => {
        const day = get().entries.filter((e) => e.dateKey === dateKey)
        const grouped: Record<MealType, FoodEntry[]> = {
          Breakfast: [],
          Lunch: [],
          Dinner: [],
          Snack: [],
        }
        day.forEach((e) => grouped[e.meal].push(e))
        return grouped
      },

      getDayTotals: (dateKey) => {
        const day = get().entries.filter((e) => e.dateKey === dateKey)
        return {
          calories: day.reduce((s, e) => s + e.calories, 0),
          protein: day.reduce((s, e) => s + e.protein, 0),
          carbs: day.reduce((s, e) => s + e.carbs, 0),
          fat: day.reduce((s, e) => s + e.fat, 0),
        }
      },

      getLatestWeight: () => {
        const log = get().weightLog
        if (!log.length) return null
        return log.sort((a, b) => b.dateKey.localeCompare(a.dateKey))[0].weight
      },

      getWeekCalories: (startKey) => {
        const start = new Date(startKey)
        return Array.from({ length: 7 }, (_, i) => {
          const d = new Date(start)
          d.setDate(start.getDate() + i)
          const key = d.toISOString().slice(0, 10)
          return get().entries.filter((e) => e.dateKey === key).reduce((s, e) => s + e.calories, 0)
        })
      },
    }),
    { name: 'trackstar-calories' }
  )
)
