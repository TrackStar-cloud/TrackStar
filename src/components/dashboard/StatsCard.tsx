import React from 'react'
import { TrendingUp, Calendar, Flame } from 'lucide-react'
import { ProgressRing } from '@/components/goals/ProgressRing'

/* ─── StatsCard ─────────────────────────────────────────────────────── */
interface StatsCardProps {
  label: string
  value: string | number
  sub?: string
  color?: string
  icon?: React.ReactNode
  onClick?: () => void
}

export const StatsCard: React.FC<StatsCardProps> = ({
  label, value, sub, color = 'var(--accent-green)', icon, onClick,
}) => (
  <div
    onClick={onClick}
    style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-lg)',
      padding: '16px',
      cursor: onClick ? 'pointer' : undefined,
      transition: 'all 0.18s',
      position: 'relative',
      overflow: 'hidden',
    }}
    onMouseEnter={(e) => {
      if (!onClick) return
      e.currentTarget.style.borderColor = color
      e.currentTarget.style.background = 'var(--bg-card-hover)'
      e.currentTarget.style.transform = 'translateY(-1px)'
    }}
    onMouseLeave={(e) => {
      if (!onClick) return
      e.currentTarget.style.borderColor = 'var(--border-default)'
      e.currentTarget.style.background = 'var(--bg-card)'
      e.currentTarget.style.transform = 'translateY(0)'
    }}
  >
    {/* Top accent bar */}
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color, borderRadius: '12px 12px 0 0', opacity: 0.85 }} />
    {/* Color wash */}
    <div style={{ position: 'absolute', top: -30, right: -30, width: 80, height: 80, borderRadius: '50%', background: color, opacity: 0.05, pointerEvents: 'none' }} />

    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 10, marginTop: 4 }}>
      {label}
    </div>
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
      {icon && <span style={{ marginRight: 2 }}>{icon}</span>}
      <span style={{ fontFamily: 'var(--font-mono)', fontSize: 30, fontWeight: 700, color, lineHeight: 1, letterSpacing: '-0.02em' }}>
        {value}
      </span>
      {sub && <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 500 }}>{sub}</span>}
    </div>
  </div>
)

/* ─── ProgressCard ──────────────────────────────────────────────────── */
interface ProgressCardProps {
  label: string
  progress: number
  detail?: string
  color?: string
  size?: number
}

export const ProgressCard: React.FC<ProgressCardProps> = ({
  label, progress, detail, color = 'var(--accent-green)', size = 52,
}) => (
  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px', position: 'relative', overflow: 'hidden' }}>
    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color, borderRadius: '12px 12px 0 0', opacity: 0.85 }} />
    <div style={{ position: 'absolute', top: -30, right: -30, width: 80, height: 80, borderRadius: '50%', background: color, opacity: 0.05, pointerEvents: 'none' }} />
    <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.09em', marginBottom: 12, marginTop: 4 }}>
      {label}
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <ProgressRing size={size} stroke={5} progress={progress} color={color}>
        <span style={{ fontSize: 11, fontWeight: 700, color, fontFamily: 'var(--font-mono)' }}>
          {Math.round(progress * 100)}%
        </span>
      </ProgressRing>
      {detail && <div style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.5 }}>{detail}</div>}
    </div>
  </div>
)

/* ─── ActivityChart ─────────────────────────────────────────────────── */
interface ActivityChartProps {
  data: { label: string; value: number; isToday?: boolean }[]
  color?: string
  height?: number
  unit?: string
}

export const ActivityChart: React.FC<ActivityChartProps> = ({
  data, color = 'var(--accent-green)', height = 80, unit = '',
}) => {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div style={{ display: 'flex', gap: 5, alignItems: 'flex-end', height }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: height - 20 }}>
            <div
              title={`${d.value}${unit}`}
              style={{
                borderRadius: '4px 4px 0 0',
                background: d.isToday ? color : `color-mix(in srgb, ${color} 35%, transparent)`,
                height: `${(d.value / max) * 100}%`,
                minHeight: d.value > 0 ? 4 : 0,
                transition: 'height 0.5s ease',
                boxShadow: d.isToday ? `0 0 8px ${color}60` : undefined,
              }}
            />
          </div>
          <span style={{ fontSize: 10, color: d.isToday ? color : 'var(--text-muted)', fontWeight: d.isToday ? 700 : 400 }}>
            {d.label}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ─── WeeklySummary ─────────────────────────────────────────────────── */
interface WeeklySummaryProps {
  habitsRate: number
  workoutsDone: number
  workoutsTotal: number
  avgCalories: number
  calorieGoal: number
}

export const WeeklySummary: React.FC<WeeklySummaryProps> = ({
  habitsRate, workoutsDone, workoutsTotal, avgCalories, calorieGoal,
}) => (
  <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
      <Calendar size={14} color="var(--text-muted)" />
      <span style={{ fontSize: 13, fontWeight: 700 }}>This Week</span>
    </div>
    {[
      { label: 'Habits',       value: `${Math.round(habitsRate * 100)}%`,     color: 'var(--accent-green)',  pct: habitsRate },
      { label: 'Workouts',     value: `${workoutsDone}/${workoutsTotal}`,       color: 'var(--accent-blue)',   pct: workoutsTotal > 0 ? workoutsDone / workoutsTotal : 0 },
      { label: 'Avg Calories', value: `${avgCalories} kcal`,                    color: 'var(--accent-yellow)', pct: calorieGoal > 0 ? Math.min(1, avgCalories / calorieGoal) : 0 },
    ].map((row) => (
      <div key={row.label} style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
          <span style={{ fontSize: 12, color: 'var(--text-secondary)', fontWeight: 500 }}>{row.label}</span>
          <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: row.color, fontWeight: 700 }}>{row.value}</span>
        </div>
        <div style={{ height: 5, background: 'rgba(255,255,255,0.06)', borderRadius: 3, overflow: 'hidden' }}>
          <div style={{ height: '100%', width: `${row.pct * 100}%`, background: row.color, borderRadius: 3, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)', boxShadow: `0 0 6px ${row.color}80` }} />
        </div>
      </div>
    ))}
  </div>
)
