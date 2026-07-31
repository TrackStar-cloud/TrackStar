import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { RANKS } from '@/data/mockData'
import { UserRow, RankCard } from '@/components/leaderboard/RankCard'
import { NeonButton } from '@/components/shared/NeonButton'

type LeaderboardView = 'Overall' | 'Habits' | 'Workout' | 'Calories'

function getRank(xp: number) {
  let rank = RANKS[0]
  for (const r of RANKS) { if (xp >= r.minXP) rank = r }
  return rank
}

// Simulated leaderboard data (in a real app this would come from a server)
const MOCK_BOARD = [
  { id: 'chase',  name: 'Chase',    initials: 'CH', color: '#f0a500', xp: 2850, habitsXP: 400,  workoutXP: 2200, caloriesXP: 250 },
  { id: 'alex',   name: 'Alex',     initials: 'AX', color: '#58a6ff', xp: 1680, habitsXP: 300,  workoutXP: 1100, caloriesXP: 280 },
  { id: 'morgan', name: 'Morgan',   initials: 'MO', color: '#bc8cff', xp: 990,  habitsXP: 420,  workoutXP: 450,  caloriesXP: 120 },
  { id: 'sam',    name: 'Sam',      initials: 'SA', color: '#f85149', xp: 540,  habitsXP: 200,  workoutXP: 250,  caloriesXP: 90  },
]

export default function Leaderboard() {
  const navigate = useNavigate()
  const profile = useUIStore((s) => s.profile)
  const [view, setView] = useState<LeaderboardView>('Overall')

  const myXP = 0
  const myEntry = {
    id: 'me',
    name: profile.name || 'You',
    initials: profile.initials || 'ME',
    color: '#00d26a',
    xp: myXP,
    habitsXP: 0,
    workoutXP: 0,
    caloriesXP: 0,
  }

  const allEntries = [...MOCK_BOARD, myEntry]
  const getScore = (e: typeof myEntry) =>
    view === 'Habits' ? e.habitsXP
    : view === 'Workout' ? e.workoutXP
    : view === 'Calories' ? e.caloriesXP
    : e.xp

  const sorted = [...allEntries].sort((a, b) => getScore(b) - getScore(a))
  const myRank = getRank(myXP)

  const VIEWS: LeaderboardView[] = ['Overall', 'Habits', 'Workout', 'Calories']

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding)', maxWidth: 700, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Leaderboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Compete with other TrackStar athletes</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <NeonButton variant="outline" size="sm">👁 Privacy</NeonButton>
          <NeonButton variant="outline" size="sm" onClick={() => navigate('/')}>📊 Dashboard</NeonButton>
        </div>
      </div>

      {/* Rank tiers */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 20 }}>
        {RANKS.map((r) => (
          <RankCard key={r.name} rank={r} isCurrentRank={myRank.name === r.name} xp={myXP} />
        ))}
      </div>

      {/* View tabs */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 16 }}>
        {VIEWS.map((v) => (
          <NeonButton
            key={v}
            variant={view === v ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setView(v)}
          >
            {v}
          </NeonButton>
        ))}
      </div>

      {/* Rankings */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24 }}>
        {sorted.map((entry, i) => (
          <UserRow
            key={entry.id}
            position={i + 1}
            name={entry.name}
            initials={entry.initials}
            avatarColor={entry.color}
            xp={getScore(entry)}
            isMe={entry.id === 'me'}
          />
        ))}
      </div>

      {/* XP breakdown */}
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
        <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>How to Earn XP</h2>
        {[
          { icon: '✅', label: 'Complete a habit',           xp: '+10 XP',  color: 'var(--accent-green)' },
          { icon: '🔥', label: '7-day habit streak',         xp: '+75 XP',  color: 'var(--accent-yellow)' },
          { icon: '💪', label: 'Log a workout session',      xp: '+50 XP',  color: 'var(--accent-blue)' },
          { icon: '🍎', label: 'Stay within calorie goal',   xp: '+20 XP',  color: 'var(--accent-green)' },
          { icon: '🎯', label: 'Complete a goal',            xp: '+100 XP', color: 'var(--accent-purple)' },
          { icon: '👑', label: '30-day habit streak',        xp: '+500 XP', color: 'var(--accent-yellow)' },
        ].map((r, i) => (
          <div
            key={r.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 0',
              borderBottom: i < 5 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 18 }}>{r.icon}</span>
              <span style={{ fontSize: 13 }}>{r.label}</span>
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, fontFamily: 'var(--font-mono)', color: r.color, background: `${r.color}15`, padding: '2px 8px', borderRadius: 4 }}>
              {r.xp}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
