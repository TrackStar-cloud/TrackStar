export interface ExerciseInfo {
  name: string
  muscleGroups: string[]
  equipment: string
}

export const EXERCISES_DB: ExerciseInfo[] = [
  // Chest
  { name: 'Bench Press', muscleGroups: ['Chest', 'Triceps', 'Shoulders'], equipment: 'Barbell' },
  { name: 'Incline Dumbbell Press', muscleGroups: ['Chest', 'Shoulders'], equipment: 'Dumbbell' },
  { name: 'Cable Fly', muscleGroups: ['Chest'], equipment: 'Cable' },
  { name: 'Push-Up', muscleGroups: ['Chest', 'Triceps'], equipment: 'Bodyweight' },
  { name: 'Chest Dip', muscleGroups: ['Chest', 'Triceps'], equipment: 'Bodyweight' },
  { name: 'Pec Deck', muscleGroups: ['Chest'], equipment: 'Machine' },
  // Back
  { name: 'Pull-Up', muscleGroups: ['Back', 'Biceps'], equipment: 'Bodyweight' },
  { name: 'Barbell Row', muscleGroups: ['Back', 'Biceps'], equipment: 'Barbell' },
  { name: 'Lat Pulldown', muscleGroups: ['Back', 'Biceps'], equipment: 'Cable' },
  { name: 'Seated Cable Row', muscleGroups: ['Back', 'Biceps'], equipment: 'Cable' },
  { name: 'Deadlift', muscleGroups: ['Back', 'Hamstrings', 'Glutes'], equipment: 'Barbell' },
  { name: 'T-Bar Row', muscleGroups: ['Back'], equipment: 'Barbell' },
  // Shoulders
  { name: 'Overhead Press', muscleGroups: ['Shoulders', 'Triceps'], equipment: 'Barbell' },
  { name: 'Dumbbell Lateral Raise', muscleGroups: ['Shoulders'], equipment: 'Dumbbell' },
  { name: 'Face Pull', muscleGroups: ['Shoulders', 'Back'], equipment: 'Cable' },
  { name: 'Arnold Press', muscleGroups: ['Shoulders'], equipment: 'Dumbbell' },
  // Arms
  { name: 'Barbell Curl', muscleGroups: ['Biceps'], equipment: 'Barbell' },
  { name: 'Hammer Curl', muscleGroups: ['Biceps'], equipment: 'Dumbbell' },
  { name: 'Tricep Pushdown', muscleGroups: ['Triceps'], equipment: 'Cable' },
  { name: 'Skull Crusher', muscleGroups: ['Triceps'], equipment: 'Barbell' },
  { name: 'Overhead Tricep Extension', muscleGroups: ['Triceps'], equipment: 'Dumbbell' },
  { name: 'Close Grip Bench Press', muscleGroups: ['Triceps', 'Chest'], equipment: 'Barbell' },
  // Legs
  { name: 'Back Squat', muscleGroups: ['Quads', 'Glutes', 'Hamstrings'], equipment: 'Barbell' },
  { name: 'Romanian Deadlift', muscleGroups: ['Hamstrings', 'Glutes'], equipment: 'Barbell' },
  { name: 'Leg Press', muscleGroups: ['Quads', 'Glutes'], equipment: 'Machine' },
  { name: 'Leg Extension', muscleGroups: ['Quads'], equipment: 'Machine' },
  { name: 'Leg Curl', muscleGroups: ['Hamstrings'], equipment: 'Machine' },
  { name: 'Calf Raise', muscleGroups: ['Calves'], equipment: 'Machine' },
  { name: 'Hip Thrust', muscleGroups: ['Glutes', 'Hamstrings'], equipment: 'Barbell' },
  // Calisthenics
  { name: 'Burpee', muscleGroups: ['Chest', 'Core', 'Quads'], equipment: 'Bodyweight' },
  { name: 'Planche Tuck Hold', muscleGroups: ['Chest', 'Shoulders', 'Core'], equipment: 'Bodyweight' },
  { name: 'Handstand Push-Up', muscleGroups: ['Shoulders', 'Triceps'], equipment: 'Bodyweight' },
  { name: 'Typewriter Pull-Up', muscleGroups: ['Back', 'Biceps'], equipment: 'Bodyweight' },
  { name: 'Side Plank', muscleGroups: ['Core', 'Abs'], equipment: 'Bodyweight' },
  { name: 'Human Flag Hold', muscleGroups: ['Core', 'Back', 'Shoulders'], equipment: 'Bodyweight' },
  { name: 'Ring Row', muscleGroups: ['Back', 'Biceps'], equipment: 'Rings' },
  { name: 'Broad Jump', muscleGroups: ['Quads', 'Glutes', 'Calves'], equipment: 'Bodyweight' },
  // Core
  { name: 'Plank', muscleGroups: ['Core', 'Abs'], equipment: 'Bodyweight' },
  { name: 'Crunch', muscleGroups: ['Abs'], equipment: 'Bodyweight' },
  { name: 'Dragon Flag', muscleGroups: ['Abs', 'Core'], equipment: 'Bodyweight' },
  { name: 'Ab Wheel Rollout', muscleGroups: ['Abs', 'Core'], equipment: 'Ab Wheel' },
]
