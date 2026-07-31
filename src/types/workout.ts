export interface Exercise {
  name: string
  sets: number
  reps: number
  weight: number // kg, 0 = bodyweight
  muscleGroups?: string[]
}

export interface WorkoutSession {
  id: string
  dayKey: string // 'YYYY-MM-DD'
  templateId: string
  sessionName: string
  exercises: Exercise[]
  completed: boolean
  completedAt?: string
  notes?: string
}

export interface WorkoutTemplate {
  id: string
  name: string
  type: 'HYPERTROPHY' | 'STRENGTH' | 'CALISTHENICS' | 'CARDIO' | 'CUSTOM'
  color: string
  description: string
  schedule: Record<number, string> // weekday index (0=Mon) -> session name
  sessions: Record<string, Exercise[]> // sessionName -> exercises
  isPreset: boolean
}
