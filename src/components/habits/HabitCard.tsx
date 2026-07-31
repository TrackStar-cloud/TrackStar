import React from 'react'
import type { Habit } from '@/types/habit'
import { StatBadge } from '@/components/shared/GlowBackground'

/* ─── HabitCard ───────────────────────────────────────────────────── */
interface HabitCardProps {
  habit: Habit
  dateKey: string
  onToggle: (id: string, dateKey: string) => void
  onDelete: (id: string) => void
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, dateKey, onToggle, onDelete }) => {
  const done = !!habit.completions[dateKey]

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '9px 0',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      {/* Checkbox */}
      <div
        onClick={() => onToggle(habit.id, dateKey)}
        style={{
          width: 22,
          height: 22,
          borderRadius: 6,
          border: `2px solid ${done ? (habit.isBad ? 'var(--accent-red)' : 'var(--accent-green)') : 'var(--border-muted)'}`,
          background: done ? (habit.isBad ? 'var(--accent-red)' : 'var(--accent-green)') : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          flexShrink: 0,
          transition: 'all 0.15s',
        }}
      >
        {done && (
          <span
            style={{ color: '#000', fontSize: 12, fontWeight: 900, lineHeight: 1 }}
            className="animate-checkBounce"
          >
            ✓
          </span>
        )}
      </div>

      {/* Name + tags */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <span
          style={{
            fontSize: 14,
            color: done ? 'var(--text-muted)' : 'var(--text-primary)',
            textDecoration: done ? 'line-through' : 'none',
            transition: 'all 0.15s',
            display: 'block',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {habit.name}
        </span>
        <div style={{ display: 'flex', gap: 6, marginTop: 2, flexWrap: 'wrap' }}>
          {habit.isBad && <StatBadge color="red" style={{ fontSize: 10 }}>BAD HABIT</StatBadge>}
          {habit.isPriority && <span style={{ fontSize: 11, color: 'var(--accent-yellow)' }}>⭐ Priority</span>}
        </div>
      </div>

      {/* Delete */}
      <button
        onClick={() => onDelete(habit.id)}
        style={{
          background: 'none',
          border: 'none',
          color: 'var(--text-dim)',
          cursor: 'pointer',
          fontSize: 14,
          padding: '2px 4px',
          borderRadius: 4,
          transition: 'color 0.15s',
          flexShrink: 0,
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-red)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
      >
        🗑
      </button>
    </div>
  )
}

/* ─── HabitCalendar ───────────────────────────────────────────────── */
interface HabitCalendarProps {
  habits: Habit[]
  year: number
  month: number  // 0-indexed
}

const DAY_HEADERS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

export const HabitCalendar: React.FC<HabitCalendarProps> = ({ habits, year, month }) => {
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayRaw = new Date(year, month, 1).getDay() // 0=Sun
  const offset = firstDayRaw === 0 ? 6 : firstDayRaw - 1 // Mon-start offset

  const today = new Date()

  return (
    <div>
      {/* Day headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3, marginBottom: 4 }}>
        {DAY_HEADERS.map((d, i) => (
          <div key={i} style={{ textAlign: 'center', fontSize: 10, color: 'var(--text-muted)', fontWeight: 600 }}>
            {d}
          </div>
        ))}
      </div>

      {/* Cells */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3 }}>
        {/* Empty offset cells */}
        {Array.from({ length: offset }).map((_, i) => (
          <div key={`e${i}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1
          const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const isToday =
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
          const isFuture = new Date(year, month, day) > today

          const completedCount = habits.filter((h) => h.completions[key]).length
          const allDone = habits.length > 0 && completedCount === habits.length
          const someDone = completedCount > 0

          let bg = 'transparent'
          let color = 'var(--text-dim)'
          let border = '1px solid transparent'

          if (!isFuture && habits.length > 0) {
            if (allDone) { bg = 'var(--accent-green)'; color = '#000' }
            else if (someDone) { bg = 'rgba(0,210,106,0.2)'; color = 'var(--accent-green-text)' }
            else { bg = 'rgba(248,81,73,0.12)'; color = 'var(--text-muted)' }
          }
          if (isToday) border = '1px solid var(--accent-green)'

          return (
            <div
              key={day}
              title={`${key}: ${completedCount}/${habits.length} habits`}
              style={{
                aspectRatio: '1',
                borderRadius: 4,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                background: bg,
                color,
                border,
                fontWeight: allDone ? 700 : 400,
                cursor: 'default',
                transition: 'background 0.2s',
              }}
            >
              {day}
            </div>
          )
        })}
      </div>
    </div>
  )
}
