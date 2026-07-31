import React from 'react'
import type { Goal } from '@/types/goal'
import { ProgressRing } from './ProgressRing'
import { NeonButton } from '@/components/shared/NeonButton'
import { StatBadge } from '@/components/shared/GlowBackground'

interface GoalCardProps {
  goal: Goal
  onDelete: (id: string) => void
  onUpdateProgress: (id: string, value: number) => void
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal, onDelete, onUpdateProgress }) => {
  const pct = goal.target > 0 ? goal.current / goal.target : 0
  const completed = goal.completedAt != null
  const daysLeft = goal.deadline
    ? Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / 86400000)
    : null

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${completed ? goal.color + '60' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-lg)',
        padding: '18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        transition: 'border-color 0.2s',
      }}
      className="animate-fadeInUp"
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <StatBadge
            color={goal.color === '#f0a500' ? 'yellow' : goal.color === '#58a6ff' ? 'blue' : goal.color === '#f85149' ? 'red' : goal.color === '#bc8cff' ? 'purple' : 'green'}
            style={{ marginBottom: 6, fontSize: 10 }}
          >
            {goal.type}
          </StatBadge>
          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>
            {goal.title}
            {completed && <span style={{ marginLeft: 6 }}>✅</span>}
          </div>
        </div>

        <ProgressRing size={64} stroke={6} progress={pct} color={goal.color}>
          <span style={{ fontSize: 11, fontWeight: 700, color: goal.color, fontFamily: 'var(--font-mono)' }}>
            {Math.round(pct * 100)}%
          </span>
        </ProgressRing>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-primary)', fontWeight: 600 }}>
            {goal.current}
          </span>
          {' / '}
          <span style={{ fontFamily: 'var(--font-mono)' }}>{goal.target}</span>
          {' '}{goal.unit}
        </span>
        {daysLeft !== null && (
          <span style={{ fontSize: 11, color: daysLeft < 7 ? 'var(--accent-red)' : 'var(--text-muted)' }}>
            📅 {daysLeft > 0 ? `${daysLeft}d left` : 'Overdue'}
          </span>
        )}
      </div>

      {/* Progress bar */}
      <div style={{ height: 6, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
        <div
          style={{
            height: '100%',
            width: `${Math.min(100, pct * 100)}%`,
            background: goal.color,
            borderRadius: 3,
            transition: 'width 0.5s ease',
          }}
        />
      </div>

      {/* Slider + Delete */}
      {!completed && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <input
            type="range"
            min={0}
            max={goal.target}
            step={goal.target > 100 ? 1 : 0.1}
            value={goal.current}
            onChange={(e) => onUpdateProgress(goal.id, parseFloat(e.target.value))}
            style={{ flex: 1, accentColor: goal.color, cursor: 'pointer' }}
          />
          <NeonButton variant="ghost" size="xs" onClick={() => onDelete(goal.id)} style={{ color: 'var(--accent-red)' }}>
            🗑
          </NeonButton>
        </div>
      )}
    </div>
  )
}
