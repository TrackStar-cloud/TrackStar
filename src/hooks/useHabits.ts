// useHabits.ts
import { useHabitStore } from '@/store/habitStore'

export function useHabits(dateKey?: string) {
  const { habits, toggleCompletion, removeHabit, addHabit } = useHabitStore()
  const key = dateKey ?? new Date().toISOString().slice(0, 10)
  const doneToday = habits.filter((h) => h.completions[key]).length
  const completionRate = habits.length > 0 ? doneToday / habits.length : 0
  return { habits, doneToday, completionRate, toggleCompletion, removeHabit, addHabit }
}
