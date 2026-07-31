import { useHabitStore } from '@/store/habitStore'
import { useWorkoutStore } from '@/store/workoutStore'
import { useCalorieStore } from '@/store/calorieStore'
import { useGoalStore } from '@/store/goalStore'
import { useUIStore } from '@/store/uiStore'

/**
 * The set of Zustand stores that participate in cloud sync & backups.
 * (uiStore's transient fields like `activeModal` are intentionally excluded —
 * only `profile` + `onboarded` travel across devices.)
 */
export const SYNC_STORE_KEYS = ['habits', 'workouts', 'calories', 'goals', 'profile'] as const
export type SyncStoreKey = (typeof SYNC_STORE_KEYS)[number]

/** Pull the current serializable slice of a store, ready to push to the cloud or a backup file. */
export function collectStoreData(key: SyncStoreKey): Record<string, unknown> {
  switch (key) {
    case 'habits': {
      const { habits } = useHabitStore.getState()
      return { habits }
    }
    case 'workouts': {
      const { templates, sessions, activeTemplateId } = useWorkoutStore.getState()
      return { templates, sessions, activeTemplateId }
    }
    case 'calories': {
      const { entries, weightLog, calorieGoal } = useCalorieStore.getState()
      return { entries, weightLog, calorieGoal }
    }
    case 'goals': {
      const { goals } = useGoalStore.getState()
      return { goals }
    }
    case 'profile': {
      const { profile, onboarded } = useUIStore.getState()
      return { profile, onboarded }
    }
  }
}

/** Apply a previously-collected data slice (from cloud or a backup file) back into the right store. */
export function applyStoreData(key: SyncStoreKey, data: any): void {
  if (!data || typeof data !== 'object') return

  switch (key) {
    case 'habits':
      if (Array.isArray(data.habits)) useHabitStore.setState({ habits: data.habits })
      break
    case 'workouts':
      useWorkoutStore.setState({
        templates: Array.isArray(data.templates) ? data.templates : useWorkoutStore.getState().templates,
        sessions: Array.isArray(data.sessions) ? data.sessions : [],
        activeTemplateId: data.activeTemplateId ?? null,
      })
      break
    case 'calories':
      useCalorieStore.setState({
        entries: Array.isArray(data.entries) ? data.entries : [],
        weightLog: Array.isArray(data.weightLog) ? data.weightLog : [],
        calorieGoal: typeof data.calorieGoal === 'number' ? data.calorieGoal : 2000,
      })
      break
    case 'goals':
      useGoalStore.setState({ goals: Array.isArray(data.goals) ? data.goals : [] })
      break
    case 'profile':
      useUIStore.setState({
        profile: data.profile ?? useUIStore.getState().profile,
        onboarded: typeof data.onboarded === 'boolean' ? data.onboarded : useUIStore.getState().onboarded,
      })
      break
  }
}

/** Snapshot of every synced store, in the shape used by both backups and cloud rows. */
export function collectAllStoreData(): Record<SyncStoreKey, Record<string, unknown>> {
  const out = {} as Record<SyncStoreKey, Record<string, unknown>>
  for (const key of SYNC_STORE_KEYS) out[key] = collectStoreData(key)
  return out
}
