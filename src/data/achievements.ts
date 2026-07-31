export interface Achievement {
  id: string
  title: string
  description: string
  emoji: string
  xp: number
  condition: (stats: AchievementStats) => boolean
}

export interface AchievementStats {
  totalHabitsCompleted: number
  currentHabitStreak: number
  totalWorkoutSessions: number
  totalCaloriesLogged: number
  goalsCompleted: number
  totalXP: number
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_habit',
    title: 'First Step',
    description: 'Complete your first habit',
    emoji: '👣',
    xp: 50,
    condition: (s) => s.totalHabitsCompleted >= 1,
  },
  {
    id: 'week_streak',
    title: 'Week Warrior',
    description: '7-day habit streak',
    emoji: '🔥',
    xp: 150,
    condition: (s) => s.currentHabitStreak >= 7,
  },
  {
    id: 'first_workout',
    title: 'Iron Start',
    description: 'Log your first workout session',
    emoji: '💪',
    xp: 75,
    condition: (s) => s.totalWorkoutSessions >= 1,
  },
  {
    id: 'calorie_tracker',
    title: 'Calorie Counter',
    description: 'Log food for 7 days',
    emoji: '🍎',
    xp: 100,
    condition: (s) => s.totalCaloriesLogged >= 7,
  },
  {
    id: 'goal_crusher',
    title: 'Goal Crusher',
    description: 'Complete your first goal',
    emoji: '🎯',
    xp: 200,
    condition: (s) => s.goalsCompleted >= 1,
  },
  {
    id: 'century',
    title: 'Centurion',
    description: 'Complete 100 habits total',
    emoji: '💯',
    xp: 500,
    condition: (s) => s.totalHabitsCompleted >= 100,
  },
  {
    id: 'month_streak',
    title: 'Consistency King',
    description: '30-day habit streak',
    emoji: '👑',
    xp: 500,
    condition: (s) => s.currentHabitStreak >= 30,
  },
]
