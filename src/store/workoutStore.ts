import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WorkoutTemplate, WorkoutSession, Exercise } from '@/types/workout'

const PRESET_TEMPLATES: WorkoutTemplate[] = [
  {
    id: 'hypertrophy',
    name: 'Hypertrophy',
    type: 'HYPERTROPHY',
    color: '#00d26a',
    description: 'Hypertrophy training needs moderate to high repetition with comparatively less weight.',
    schedule: { 0: 'Chest & Triceps', 1: 'Back & Biceps', 3: 'Legs', 4: 'Shoulders & Abs' },
    sessions: {
      'Chest & Triceps': [
        { name: 'Bench Press', sets: 4, reps: 12, weight: 60, muscleGroups: ['Chest', 'Triceps'] },
        { name: 'Incline Dumbbell Press', sets: 3, reps: 12, weight: 22, muscleGroups: ['Chest'] },
        { name: 'Cable Fly', sets: 3, reps: 15, weight: 15, muscleGroups: ['Chest'] },
        { name: 'Chest Dip', sets: 3, reps: 12, weight: 0, muscleGroups: ['Chest', 'Triceps'] },
        { name: 'Tricep Pushdown', sets: 3, reps: 15, weight: 20, muscleGroups: ['Triceps'] },
        { name: 'Skull Crusher', sets: 3, reps: 12, weight: 25, muscleGroups: ['Triceps'] },
        { name: 'Overhead Tricep Extension', sets: 3, reps: 12, weight: 18, muscleGroups: ['Triceps'] },
        { name: 'Close Grip Bench Press', sets: 3, reps: 12, weight: 50, muscleGroups: ['Triceps', 'Chest'] },
      ],
      'Back & Biceps': [
        { name: 'Pull-Up', sets: 4, reps: 10, weight: 0, muscleGroups: ['Back', 'Biceps'] },
        { name: 'Barbell Row', sets: 4, reps: 10, weight: 60, muscleGroups: ['Back'] },
        { name: 'Lat Pulldown', sets: 3, reps: 12, weight: 55, muscleGroups: ['Back'] },
        { name: 'Seated Cable Row', sets: 3, reps: 12, weight: 50, muscleGroups: ['Back'] },
        { name: 'Barbell Curl', sets: 3, reps: 12, weight: 30, muscleGroups: ['Biceps'] },
        { name: 'Hammer Curl', sets: 3, reps: 12, weight: 14, muscleGroups: ['Biceps'] },
      ],
      'Legs': [
        { name: 'Back Squat', sets: 4, reps: 10, weight: 80, muscleGroups: ['Quads', 'Glutes'] },
        { name: 'Romanian Deadlift', sets: 4, reps: 10, weight: 70, muscleGroups: ['Hamstrings', 'Glutes'] },
        { name: 'Leg Press', sets: 3, reps: 15, weight: 150, muscleGroups: ['Quads'] },
        { name: 'Leg Extension', sets: 3, reps: 15, weight: 45, muscleGroups: ['Quads'] },
        { name: 'Leg Curl', sets: 3, reps: 12, weight: 40, muscleGroups: ['Hamstrings'] },
        { name: 'Calf Raise', sets: 4, reps: 20, weight: 60, muscleGroups: ['Calves'] },
      ],
      'Shoulders & Abs': [
        { name: 'Overhead Press', sets: 4, reps: 10, weight: 50, muscleGroups: ['Shoulders'] },
        { name: 'Dumbbell Lateral Raise', sets: 4, reps: 15, weight: 10, muscleGroups: ['Shoulders'] },
        { name: 'Face Pull', sets: 3, reps: 15, weight: 20, muscleGroups: ['Shoulders', 'Back'] },
        { name: 'Arnold Press', sets: 3, reps: 12, weight: 16, muscleGroups: ['Shoulders'] },
        { name: 'Plank', sets: 3, reps: 60, weight: 0, muscleGroups: ['Core'] },
        { name: 'Crunch', sets: 3, reps: 20, weight: 0, muscleGroups: ['Abs'] },
      ],
    },
    isPreset: true,
  },
  {
    id: 'strength',
    name: 'Strength',
    type: 'STRENGTH',
    color: '#58a6ff',
    description: 'Strength training always consists of less reps and sets with heavy weight.',
    schedule: { 0: 'Squat Day', 1: 'Bench Day', 3: 'Deadlift Day', 4: 'Press & Accessory' },
    sessions: {
      'Squat Day': [
        { name: 'Back Squat', sets: 5, reps: 5, weight: 100, muscleGroups: ['Quads', 'Glutes'] },
        { name: 'Romanian Deadlift', sets: 4, reps: 6, weight: 80, muscleGroups: ['Hamstrings'] },
        { name: 'Leg Press', sets: 3, reps: 8, weight: 180, muscleGroups: ['Quads'] },
        { name: 'Leg Extension', sets: 3, reps: 12, weight: 50, muscleGroups: ['Quads'] },
      ],
      'Bench Day': [
        { name: 'Bench Press', sets: 5, reps: 5, weight: 90, muscleGroups: ['Chest'] },
        { name: 'Incline Dumbbell Press', sets: 4, reps: 8, weight: 30, muscleGroups: ['Chest'] },
        { name: 'Tricep Pushdown', sets: 3, reps: 10, weight: 30, muscleGroups: ['Triceps'] },
        { name: 'Barbell Curl', sets: 3, reps: 10, weight: 35, muscleGroups: ['Biceps'] },
      ],
      'Deadlift Day': [
        { name: 'Deadlift', sets: 5, reps: 3, weight: 140, muscleGroups: ['Back', 'Hamstrings'] },
        { name: 'Barbell Row', sets: 4, reps: 6, weight: 70, muscleGroups: ['Back'] },
        { name: 'Pull-Up', sets: 4, reps: 8, weight: 0, muscleGroups: ['Back'] },
        { name: 'Face Pull', sets: 3, reps: 15, weight: 25, muscleGroups: ['Shoulders'] },
      ],
      'Press & Accessory': [
        { name: 'Overhead Press', sets: 5, reps: 5, weight: 60, muscleGroups: ['Shoulders'] },
        { name: 'Dumbbell Lateral Raise', sets: 4, reps: 12, weight: 12, muscleGroups: ['Shoulders'] },
        { name: 'Arnold Press', sets: 3, reps: 10, weight: 18, muscleGroups: ['Shoulders'] },
        { name: 'Hammer Curl', sets: 3, reps: 12, weight: 16, muscleGroups: ['Biceps'] },
      ],
    },
    isPreset: true,
  },
  {
    id: 'calisthenics',
    name: 'Calisthenics',
    type: 'CALISTHENICS',
    color: '#f0a500',
    description: 'A good Calisthenics routine usually consists of static, hold-based workouts.',
    schedule: { 0: 'Push Day', 1: 'Pull Day', 3: 'Legs & Core', 4: 'Full Body Skills' },
    sessions: {
      'Push Day': [
        { name: 'Push-Up', sets: 5, reps: 20, weight: 0, muscleGroups: ['Chest', 'Triceps'] },
        { name: 'Handstand Push-Up', sets: 4, reps: 8, weight: 0, muscleGroups: ['Shoulders'] },
        { name: 'Planche Tuck Hold', sets: 4, reps: 30, weight: 0, muscleGroups: ['Chest', 'Core'] },
        { name: 'Chest Dip', sets: 4, reps: 15, weight: 0, muscleGroups: ['Chest', 'Triceps'] },
      ],
      'Pull Day': [
        { name: 'Pull-Up', sets: 5, reps: 12, weight: 0, muscleGroups: ['Back', 'Biceps'] },
        { name: 'Typewriter Pull-Up', sets: 3, reps: 8, weight: 0, muscleGroups: ['Back'] },
        { name: 'Ring Row', sets: 4, reps: 12, weight: 0, muscleGroups: ['Back'] },
        { name: 'Human Flag Hold', sets: 3, reps: 15, weight: 0, muscleGroups: ['Core', 'Back'] },
      ],
      'Legs & Core': [
        { name: 'Burpee', sets: 4, reps: 15, weight: 0, muscleGroups: ['Quads', 'Core'] },
        { name: 'Broad Jump', sets: 4, reps: 10, weight: 0, muscleGroups: ['Quads', 'Glutes'] },
        { name: 'Side Plank', sets: 3, reps: 40, weight: 0, muscleGroups: ['Core', 'Abs'] },
        { name: 'Dragon Flag', sets: 3, reps: 8, weight: 0, muscleGroups: ['Abs', 'Core'] },
      ],
      'Full Body Skills': [
        { name: 'Burpee', sets: 4, reps: 15, weight: 0, muscleGroups: ['Quads', 'Core'] },
        { name: 'Planche Tuck Hold', sets: 4, reps: 30, weight: 0, muscleGroups: ['Chest'] },
        { name: 'Handstand Push-Up', sets: 3, reps: 8, weight: 0, muscleGroups: ['Shoulders'] },
        { name: 'Typewriter Pull-Up', sets: 3, reps: 8, weight: 0, muscleGroups: ['Back'] },
        { name: 'Side Plank', sets: 3, reps: 40, weight: 0, muscleGroups: ['Core'] },
        { name: 'Human Flag Hold', sets: 3, reps: 15, weight: 0, muscleGroups: ['Back', 'Core'] },
        { name: 'Ring Row', sets: 3, reps: 12, weight: 0, muscleGroups: ['Back'] },
        { name: 'Broad Jump', sets: 3, reps: 10, weight: 0, muscleGroups: ['Quads'] },
      ],
    },
    isPreset: true,
  },
]

interface WorkoutStore {
  templates: WorkoutTemplate[]
  sessions: WorkoutSession[]
  activeTemplateId: string | null
  addTemplate: (template: Omit<WorkoutTemplate, 'id' | 'isPreset'>) => void
  applyTemplate: (templateId: string) => void
  removeTemplate: (id: string) => void
  addSession: (session: Omit<WorkoutSession, 'id'>) => void
  updateSession: (id: string, updates: Partial<WorkoutSession>) => void
  markSessionDone: (id: string) => void
  getSessionForDay: (dayKey: string) => WorkoutSession | undefined
}

export const useWorkoutStore = create<WorkoutStore>()(
  persist(
    (set, get) => ({
      templates: PRESET_TEMPLATES,
      sessions: [],
      activeTemplateId: null,

      addTemplate: (template) =>
        set((state) => ({
          templates: [
            ...state.templates,
            { ...template, id: crypto.randomUUID(), isPreset: false },
          ],
        })),

      applyTemplate: (templateId) => {
        const template = get().templates.find((t) => t.id === templateId)
        if (!template) return

        // Build sessions for the next 4 weeks from Monday
        const today = new Date()
        const monday = new Date(today)
        const day = today.getDay()
        monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1))

        const newSessions: WorkoutSession[] = []
        for (let week = 0; week < 4; week++) {
          Object.entries(template.schedule).forEach(([dayIndex, sessionName]) => {
            const d = new Date(monday)
            d.setDate(monday.getDate() + week * 7 + parseInt(dayIndex))
            const dayKey = d.toISOString().slice(0, 10)
            const exercises = template.sessions[sessionName] ?? []
            newSessions.push({
              id: crypto.randomUUID(),
              dayKey,
              templateId,
              sessionName,
              exercises: exercises.map((e) => ({ ...e })),
              completed: false,
            })
          })
        }

        set((state) => ({
          activeTemplateId: templateId,
          sessions: [
            ...state.sessions.filter((s) => {
              const d = new Date(s.dayKey)
              return d < monday
            }),
            ...newSessions,
          ],
        }))
      },

      removeTemplate: (id) =>
        set((state) => ({
          templates: state.templates.filter((t) => t.id !== id),
          activeTemplateId: state.activeTemplateId === id ? null : state.activeTemplateId,
        })),

      addSession: (session) =>
        set((state) => ({
          sessions: [...state.sessions, { ...session, id: crypto.randomUUID() }],
        })),

      updateSession: (id, updates) =>
        set((state) => ({
          sessions: state.sessions.map((s) => (s.id === id ? { ...s, ...updates } : s)),
        })),

      markSessionDone: (id) =>
        set((state) => ({
          sessions: state.sessions.map((s) =>
            s.id === id ? { ...s, completed: true, completedAt: new Date().toISOString() } : s
          ),
        })),

      getSessionForDay: (dayKey) => get().sessions.find((s) => s.dayKey === dayKey),
    }),
    { name: 'trackstar-workouts' }
  )
)
