export interface Habit {
  id: string
  name: string
  isBad: boolean
  isPriority: boolean
  color: string
  completions: Record<string, boolean> // key: 'YYYY-MM-DD'
  createdAt: string
}
