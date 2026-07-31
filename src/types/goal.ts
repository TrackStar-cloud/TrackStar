export type GoalType =
  | 'Weight Loss'
  | 'Weight Gain'
  | 'Muscle Gain'
  | 'Calorie Deficit Days'
  | 'Workout Sessions'
  | 'Habit Streak'
  | 'Custom'

export interface Goal {
  id: string
  title: string
  type: GoalType
  target: number
  current: number
  unit: string
  deadline?: string
  color: string
  createdAt: string
  completedAt?: string
}
