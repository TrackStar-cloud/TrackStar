import type { FoodEntry } from '@/types/food'
import type { RankTier } from '@/types/user'

export const FOOD_DATABASE = [
  { name: 'White Rice (100g)', emoji: '🍚', calories: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  { name: 'Chicken Breast (100g)', emoji: '🍗', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
  { name: 'Eggs (1 large)', emoji: '🥚', calories: 78, protein: 6, carbs: 0.6, fat: 5 },
  { name: 'Banana', emoji: '🍌', calories: 105, protein: 1.3, carbs: 27, fat: 0.4 },
  { name: 'Greek Yogurt (100g)', emoji: '🥛', calories: 59, protein: 10, carbs: 3.6, fat: 0.4 },
  { name: 'Oatmeal (100g)', emoji: '🥣', calories: 389, protein: 17, carbs: 66, fat: 7 },
  { name: 'Almonds (30g)', emoji: '🌰', calories: 173, protein: 6, carbs: 6, fat: 15 },
  { name: 'Salmon (100g)', emoji: '🐟', calories: 208, protein: 20, carbs: 0, fat: 13 },
  { name: 'White Bread (2 slices)', emoji: '🍞', calories: 140, protein: 4, carbs: 26, fat: 1 },
  { name: 'Apple', emoji: '🍎', calories: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  { name: 'Protein Shake', emoji: '💪', calories: 120, protein: 25, carbs: 5, fat: 2 },
  { name: 'Pasta (100g cooked)', emoji: '🍝', calories: 158, protein: 6, carbs: 31, fat: 0.9 },
  { name: 'Sweet Potato (100g)', emoji: '🍠', calories: 86, protein: 1.6, carbs: 20, fat: 0.1 },
  { name: 'Broccoli (100g)', emoji: '🥦', calories: 34, protein: 2.8, carbs: 7, fat: 0.4 },
  { name: 'Avocado (half)', emoji: '🥑', calories: 120, protein: 1.5, carbs: 6, fat: 11 },
  { name: 'Tuna (100g)', emoji: '🐠', calories: 109, protein: 24, carbs: 0, fat: 1 },
  { name: 'Orange Juice (250ml)', emoji: '🍊', calories: 112, protein: 1.7, carbs: 26, fat: 0.5 },
  { name: 'Coffee (black)', emoji: '☕', calories: 5, protein: 0, carbs: 0, fat: 0 },
  { name: 'Milk (250ml)', emoji: '🥤', calories: 149, protein: 8, carbs: 12, fat: 8 },
  { name: 'Chocolate Bar (40g)', emoji: '🍫', calories: 215, protein: 2.5, carbs: 28, fat: 12 },
]

export const RANKS: RankTier[] = [
  { name: 'Rookie', minXP: 0, color: '#7d8590', emoji: '🔰' },
  { name: 'Contender', minXP: 500, color: '#58a6ff', emoji: '⚔️' },
  { name: 'Athlete', minXP: 1000, color: '#3fb950', emoji: '🏃' },
  { name: 'Champion', minXP: 2000, color: '#f0a500', emoji: '🏆' },
  { name: 'Elite', minXP: 4000, color: '#f85149', emoji: '💥' },
  { name: 'Legend', minXP: 8000, color: '#bc8cff', emoji: '👑' },
  { name: 'GOATed', minXP: 20000, color: '#ff6b6b', emoji: '🐐' },
]

export const SUGGESTED_HABITS = [
  'Morning workout',
  'Drink 2L water',
  'Read 20 pages',
  'Meditate',
  'Sleep by 11pm',
  'No junk food',
  'No social media before bed',
  'Cold shower',
]

export const GOAL_TYPES = [
  'Weight Loss',
  'Weight Gain',
  'Muscle Gain',
  'Calorie Deficit Days',
  'Workout Sessions',
  'Habit Streak',
  'Custom',
] as const

export const MUSCLE_GROUPS = [
  'Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps',
  'Quads', 'Hamstrings', 'Glutes', 'Calves', 'Abs', 'Core',
]

export const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
