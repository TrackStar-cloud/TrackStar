import React, { useState } from 'react'
import { useHabitStore } from '@/store/habitStore'
import { HabitCard } from '@/components/habits/HabitCard'
import { HabitCalendar } from '@/components/habits/HabitCard'
import { AddHabitModal } from '@/modals/AddHabitModal'
import { NeonButton } from '@/components/shared/NeonButton'
import { StatBadge } from '@/components/shared/GlowBackground'
import { EmptyState } from '@/components/shared/GlowBackground'

function getTodayKey() {
  return new Date().toISOString().slice(0, 10)
}

function getWeekDays() {
  const today = new Date()
  const day = today.getDay()
  const monday = new Date(today)
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1))
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return {
      name: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      num: d.getDate(),
      key: d.toISOString().slice(0, 10),
      isToday: d.toDateString() === today.toDateString(),
    }
  })
}

export default function Habits() {
  const { habits, toggleCompletion, removeHabit } = useHabitStore()
  const [selectedKey, setSelectedKey] = useState(getTodayKey())
  const [showAdd, setShowAdd] = useState(false)

  const weekDays = getWeekDays()
  const now = new Date()
  const month = now.getMonth()
  const year = now.getFullYear()

  const doneToday = habits.filter((h) => h.completions[selectedKey]).length
  const habitRate = habits.length > 0 ? doneToday / habits.length : 0

  // Sort: priority first, then by name
  const sorted = [...habits].sort((a, b) => {
    if (a.isPriority && !b.isPriority) return -1
    if (!a.isPriority && b.isPriority) return 1
    return a.name.localeCompare(b.name)
  })

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  return (
    <div
      className="page-enter"
      style={{ padding: '24px var(--page-padding)', maxWidth: 'var(--page-max-width)', margin: '0 auto' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Habits</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Build consistency day by day</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <NeonButton variant="outline" size="sm">📥 Download CSV</NeonButton>
          <NeonButton variant="primary" size="sm" onClick={() => setShowAdd(true)}>+ Add Habit</NeonButton>
        </div>
      </div>

      {/* Week day pills */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
        {weekDays.map((d) => {
          const active = selectedKey === d.key
          const completed = habits.length > 0 && habits.every((h) => h.completions[d.key])
          return (
            <div
              key={d.key}
              onClick={() => setSelectedKey(d.key)}
              style={{
                minWidth: 52,
                padding: '8px 10px',
                border: `1px solid ${active ? 'var(--accent-green)' : d.isToday ? 'rgba(0,210,106,0.3)' : 'var(--border-default)'}`,
                borderRadius: 8,
                background: active ? 'rgba(0,210,106,0.1)' : 'var(--bg-card)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s',
                position: 'relative',
              }}
            >
              <div style={{ fontSize: 10, color: active ? 'var(--accent-green)' : 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>
                {d.name}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, color: active ? 'var(--accent-green)' : 'var(--text-primary)' }}>
                {d.num}
              </div>
              {completed && (
                <div style={{ fontSize: 10, color: 'var(--accent-green)', marginTop: 2 }}>✓</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Two-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 16, alignItems: 'start' }}>
        {/* Left: habit list */}
        <div>
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <h2 style={{ fontSize: 14, fontWeight: 600 }}>
                {weekDays.find((d) => d.key === selectedKey)?.name || 'Today'}'s Habits
              </h2>
              <StatBadge color={habitRate >= 1 ? 'green' : habitRate > 0 ? 'yellow' : 'gray'}>
                {doneToday}/{habits.length} done
              </StatBadge>
            </div>

            {habits.length === 0 ? (
              <EmptyState
                icon="📋"
                title="No habits yet"
                description="Add your first habit to start tracking your daily consistency."
                action={<NeonButton variant="primary" size="sm" onClick={() => setShowAdd(true)}>+ Add Habit</NeonButton>}
              />
            ) : (
              <>
                {/* Progress bar */}
                <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 2, marginBottom: 14, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${habitRate * 100}%`, background: 'var(--accent-green)', borderRadius: 2, transition: 'width 0.5s' }} />
                </div>
                {sorted.map((h) => (
                  <HabitCard
                    key={h.id}
                    habit={h}
                    dateKey={selectedKey}
                    onToggle={toggleCompletion}
                    onDelete={removeHabit}
                  />
                ))}
              </>
            )}
          </div>
        </div>

        {/* Right: sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Completion stats */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
            }}
          >
            <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Habit Completion & Priority</h2>
            {habits.length === 0 ? (
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>No habits to display.</p>
            ) : (
              sorted.map((h) => {
                const pct = daysInMonth > 0
                  ? Math.round((Object.keys(h.completions).filter((k) => k.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length / daysInMonth) * 100)
                  : 0
                return (
                  <div key={h.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: h.color, flexShrink: 0 }} />
                      <span style={{ fontSize: 12, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{h.name}</span>
                      {h.isPriority && <span style={{ fontSize: 11, flexShrink: 0 }}>⭐</span>}
                      {h.isBad && <StatBadge color="red" style={{ fontSize: 9 }}>BAD</StatBadge>}
                    </div>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: pct > 0 ? 'var(--accent-green-text)' : 'var(--text-muted)', flexShrink: 0, marginLeft: 8 }}>
                      {pct}%
                    </span>
                  </div>
                )
              })
            )}
          </div>

          {/* Calendar */}
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <h2 style={{ fontSize: 13, fontWeight: 600 }}>
                {new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
            </div>
            <HabitCalendar habits={habits} year={year} month={month} />
            <div style={{ display: 'flex', gap: 12, marginTop: 10, fontSize: 11, color: 'var(--text-muted)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent-green)', display: 'inline-block' }} /> All done
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(0,210,106,0.2)', display: 'inline-block' }} /> Partial
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: 'rgba(248,81,73,0.15)', display: 'inline-block' }} /> Missed
              </span>
            </div>
          </div>
        </div>
      </div>

      <AddHabitModal open={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  )
}
