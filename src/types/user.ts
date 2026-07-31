export interface UserProfile {
  name: string
  email: string
  initials: string
  showOnLeaderboard: boolean
  calorieGoal: number
  onboarded: boolean
}

export interface RankTier {
  name: string
  minXP: number
  color: string
  emoji: string
}
