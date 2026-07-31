import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Goal } from '@/types/goal'

interface GoalStore {
  goals: Goal[]
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void
  removeGoal: (id: string) => void
  updateProgress: (id: string, current: number) => void
  updateGoal: (id: string, updates: Partial<Goal>) => void
  completeGoal: (id: string) => void
}

export const useGoalStore = create<GoalStore>()(
  persist(
    (set) => ({
      goals: [],

      addGoal: (goal) =>
        set((state) => ({
          goals: [
            ...state.goals,
            { ...goal, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
          ],
        })),

      removeGoal: (id) =>
        set((state) => ({ goals: state.goals.filter((g) => g.id !== id) })),

      updateProgress: (id, current) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, current: Math.min(g.target, Math.max(0, current)) } : g
          ),
        })),

      updateGoal: (id, updates) =>
        set((state) => ({
          goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
        })),

      completeGoal: (id) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === id ? { ...g, completedAt: new Date().toISOString(), current: g.target } : g
          ),
        })),
    }),
    { name: 'trackstar-goals' }
  )
)
