# TrackStar 🌟

A full-featured fitness tracking app built with React + TypeScript + Zustand.

## Tech Stack

- **React 18** + **TypeScript**
- **Vite** — fast dev server & bundler
- **React Router v6** — client-side routing
- **Zustand** + `persist` middleware — state management with localStorage persistence
- **Recharts** — charting (optional, already in deps)
- **date-fns** — date utilities
- **Supabase** — optional cloud sync (auth + Postgres + Realtime), see [SYNC_SETUP.md](./SYNC_SETUP.md)
- **vite-plugin-pwa** — installable PWA (Android + iOS home screen, offline cache)

## Project Structure

```
src/
├── pages/            # Full-page route components
├── components/       # Reusable UI components (by domain)
│   ├── layout/       # Shell, Header, BottomNavigation
│   ├── dashboard/    # Stats, charts, weekly summary
│   ├── habits/       # HabitCard, HabitCalendar
│   ├── workouts/     # WorkoutCard, ExerciseCard
│   ├── calories/     # FoodCard, MacroCard, NutritionChart
│   ├── goals/        # GoalCard, ProgressRing
│   ├── leaderboard/  # RankCard, UserRow
│   ├── settings/     # ProfileCard, SettingsItem
│   ├── sync/         # CloudSyncCard, SyncStatusDot
│   └── shared/       # GlassCard, NeonButton, Toggle, EmptyState, ...
├── modals/           # Modal dialogs (AddHabit, AddFood, CreateGoal, ...)
├── hooks/            # Custom hooks
├── store/            # Zustand stores (habit, workout, calorie, goal, ui, auth)
├── lib/              # supabase client, cloudSync engine, backup export/import
├── types/            # TypeScript interfaces
├── data/             # Static data (food DB, exercises, achievements, ranks)
├── styles/           # CSS (theme variables, globals, animations)
├── App.tsx
├── routes.tsx
└── main.tsx
supabase/
└── schema.sql        # Run once in the Supabase SQL Editor to enable Cloud Sync
```

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Features

### 🏠 Dashboard
- Overview stats: habits score, workout progress, calories, rank
- Weekly calories chart
- Go-to shortcut cards for all sections
- Active goals preview

### ✅ Habits
- Add habits (good or bad), mark as high priority
- Toggle completion per day with week-day selector
- Monthly calendar showing completion streaks
- Completion % per habit for the current month

### 💪 Workouts
- 3 preset templates: Hypertrophy, Strength, Calisthenics
- Apply templates to fill your weekly schedule
- Create custom templates with per-day session names
- Weekly strip navigator — see workouts for each day
- Mark sessions as done, track volume

### 🍎 Calories
- Search from 20 common foods
- Manual entry with macros (protein/carbs/fat)
- Meal grouping: Breakfast, Lunch, Dinner, Snack
- Log daily weight
- Weekly calorie bar chart + macros bar
- Date navigator (previous days)

### 🎯 Goals
- Create goals by type: Weight Loss/Gain, Muscle Gain, Calorie Deficit, Workout Sessions, Habit Streak, Custom
- Progress ring + slider to update progress
- Active vs completed separation

### 🏆 Leaderboard
- Rank tiers: Rookie → Contender → Athlete → Champion → Elite → Legend → GOATed
- Filter by Overall / Habits / Workout / Calories XP
- XP earning guide

### ⚙️ Settings
- Edit profile name + email
- Toggle leaderboard visibility
- Edit calorie goal
- Cloud Sync: sign up / log in, manual "Sync now", live status
- Export calorie log to CSV, or a full backup to JSON
- Restore from a JSON backup file
- Clear all local data

### ☁️ Cloud Sync (optional)
- Sign up / log in with email + password (Supabase Auth)
- Automatic, debounced sync of every store after each change
- Realtime: changes on one device show up on another within ~1s
- Manual "Sync now" + live status indicator (also shown in the header)
- Works fully offline if never configured — see [SYNC_SETUP.md](./SYNC_SETUP.md)

### 📲 Install on your phone
- Installable as a PWA on both Android and iPhone — no app store needed
- Works offline once installed (app shell is cached)
- Dismissible in-app banner + a permanent "Install App" section in Settings
- Custom app icon, splash/theme color, full-screen standalone mode

### 🚀 Onboarding
- 5-step guided setup
- Pick starter habits from suggestions
- Set calorie goal with presets (Weight Loss / Maintenance / Muscle Gain)
- Workout template intro

## Data Persistence

All data is persisted to `localStorage` via Zustand's `persist` middleware:
- `trackstar-habits`
- `trackstar-workouts`
- `trackstar-calories`
- `trackstar-goals`
- `trackstar-ui`

If Cloud Sync is set up (see [SYNC_SETUP.md](./SYNC_SETUP.md)), the same data is also
mirrored to Supabase per signed-in user, so it follows you across devices. Local
storage stays the source of truth when you're offline or signed out — Cloud Sync is
additive, not a replacement.
