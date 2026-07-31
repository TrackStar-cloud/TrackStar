import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserProfile } from '@/types/user'

type ModalType =
  | 'addHabit'
  | 'addWorkout'
  | 'addFood'
  | 'createGoal'
  | 'achievement'
  | 'workoutTemplates'
  | 'createTemplate'
  | null

interface UIStore {
  activeModal: ModalType
  profile: UserProfile
  onboarded: boolean
  openModal: (modal: ModalType) => void
  closeModal: () => void
  setProfile: (profile: Partial<UserProfile>) => void
  completeOnboarding: () => void
  resetAll: () => void
}

const defaultProfile: UserProfile = {
  name: '',
  email: '',
  initials: '??',
  showOnLeaderboard: true,
  calorieGoal: 2000,
  onboarded: false,
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      activeModal: null,
      profile: defaultProfile,
      onboarded: false,

      openModal: (modal) => set({ activeModal: modal }),
      closeModal: () => set({ activeModal: null }),

      setProfile: (updates) =>
        set((state) => {
          const merged = { ...state.profile, ...updates }
          const initials = merged.name
            ? merged.name.slice(0, 2).toUpperCase()
            : '??'
          return { profile: { ...merged, initials } }
        }),

      completeOnboarding: () => set({ onboarded: true }),

      resetAll: () =>
        set({ profile: defaultProfile, onboarded: false, activeModal: null }),
    }),
    { name: 'trackstar-ui' }
  )
)
