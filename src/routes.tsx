import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { MobileShell } from '@/components/layout/MobileShell'
import { Header } from '@/components/layout/Header'
import { BottomNavigation } from '@/components/layout/BottomNavigation'
import { InstallBanner } from '@/components/install/InstallBanner'

import Onboarding from '@/pages/Onboarding'
import Auth       from '@/pages/Auth'
import Dashboard  from '@/pages/Dashboard'
import Habits     from '@/pages/Habits'
import Workouts   from '@/pages/Workouts'
import Calories   from '@/pages/Calories'
import Goals      from '@/pages/Goals'
import Leaderboard from '@/pages/Leaderboard'
import Settings   from '@/pages/Settings'

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <MobileShell>
      <InstallBanner />
      <Header />
      <main style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden' }}>
        {children}
      </main>
      <BottomNavigation />
    </MobileShell>
  )
}

export function AppRoutes() {
  const onboarded = useUIStore((s) => s.onboarded)

  if (!onboarded) {
    return (
      <Routes>
        <Route path="*" element={<Onboarding />} />
      </Routes>
    )
  }

  return (
    <Routes>
      {/* Auth screen — shown right after onboarding, also accessible from settings */}
      <Route path="/auth" element={<Auth />} />

      <Route path="/onboarding" element={<Navigate to="/" replace />} />
      <Route path="/"           element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/habits"     element={<AppLayout><Habits /></AppLayout>} />
      <Route path="/workouts"   element={<AppLayout><Workouts /></AppLayout>} />
      <Route path="/calories"   element={<AppLayout><Calories /></AppLayout>} />
      <Route path="/goals"      element={<AppLayout><Goals /></AppLayout>} />
      <Route path="/leaderboard" element={<AppLayout><Leaderboard /></AppLayout>} />
      <Route path="/settings"   element={<AppLayout><Settings /></AppLayout>} />
      <Route path="*"           element={<Navigate to="/" replace />} />
    </Routes>
  )
}
