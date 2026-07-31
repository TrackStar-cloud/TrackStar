export type MealType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack'

export interface FoodEntry {
  id: string
  name: string
  emoji: string
  calories: number
  protein: number
  carbs: number
  fat: number
  meal: MealType
  dateKey: string // 'YYYY-MM-DD'
}

export interface WeightEntry {
  dateKey: string
  weight: number // kg
}
