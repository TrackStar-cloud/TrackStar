import React, { useState } from 'react'
import type { WorkoutSession, Exercise } from '@/types/workout'
import { NeonButton } from '@/components/shared/NeonButton'
import { StatBadge } from '@/components/shared/GlowBackground'

/* ─── ExerciseCard ────────────────────────────────────────────────── */
interface ExerciseCardProps {
  exercise: Exercise
  index: number
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, index }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '9px 10px',
      borderRadius: 7,
      transition: 'background 0.1s',
      gap: 6,
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
  >
    <span style={{ fontSize: 12, color: 'var(--text-dim)', width: 20, textAlign: 'right', flexShrink: 0 }}>
      {index + 1}
    </span>
    <span style={{ flex: 1, fontSize: 13, color: 'var(--text-primary)' }}>{exercise.name}</span>
    {exercise.muscleGroups?.slice(0, 2).map((mg) => (
      <StatBadge key={mg} color="gray" style={{ fontSize: 10 }}>{mg}</StatBadge>
    ))}
    <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 30, textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
      {exercise.sets}
    </span>
    <span style={{ fontSize: 12, color: 'var(--text-muted)', width: 30, textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
      {exercise.reps}
    </span>
    <span
      style={{
        fontSize: 12,
        color: exercise.weight > 0 ? 'var(--accent-yellow)' : 'var(--text-dim)',
        width: 52,
        textAlign: 'center',
        fontFamily: 'var(--font-mono)',
      }}
    >
      {exercise.weight > 0 ? `${exercise.weight}kg` : '—'}
    </span>
  </div>
)

/* ─── WorkoutCard ─────────────────────────────────────────────────── */
interface WorkoutCardProps {
  session: WorkoutSession
  templateColor: string
  templateType: string
  onMarkDone: (id: string) => void
}

export const WorkoutCard: React.FC<WorkoutCardProps> = ({
  session, templateColor, templateType, onMarkDone,
}) => {
  const totalVolume = session.exercises.reduce(
    (sum, ex) => sum + ex.sets * ex.reps * ex.weight,
    0
  )

  const allMuscles = Array.from(
    new Set(session.exercises.flatMap((e) => e.muscleGroups ?? []))
  ).slice(0, 6)

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${session.completed ? templateColor + '50' : 'var(--border-default)'}`,
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
      }}
      className="animate-fadeInUp"
    >
      {/* Card header */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <h3 style={{ fontSize: 16, fontWeight: 600 }}>{session.sessionName}</h3>
            <StatBadge
              color={templateColor === '#f0a500' ? 'yellow' : templateColor === '#58a6ff' ? 'blue' : 'green'}
              style={{ fontSize: 10 }}
            >
              {templateType}
            </StatBadge>
            {session.completed && <StatBadge color="green" style={{ fontSize: 10 }}>✓ DONE</StatBadge>}
          </div>
          <NeonButton variant="outline" size="sm">✏️ Edit</NeonButton>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {allMuscles.map((m) => (
            <StatBadge key={m} color="gray" style={{ fontSize: 10 }}>{m.toUpperCase()}</StatBadge>
          ))}
        </div>
      </div>

      {/* Column headers */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          padding: '6px 10px 6px 36px',
          borderBottom: '1px solid var(--border-subtle)',
          gap: 6,
        }}
      >
        <span style={{ flex: 1, fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>Exercise</span>
        {['SETS', 'REPS', 'WEIGHT'].map((h) => (
          <span key={h} style={{ fontSize: 11, color: 'var(--text-muted)', width: 52, textAlign: 'center', fontWeight: 600 }}>{h}</span>
        ))}
      </div>

      {/* Exercises */}
      <div style={{ padding: '4px 6px' }}>
        {session.exercises.map((ex, i) => (
          <ExerciseCard key={i} exercise={ex} index={i} />
        ))}
      </div>

      {/* Footer */}
      <div
        style={{
          padding: '10px 16px',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 13, color: 'var(--text-muted)' }}>
          <input
            type="checkbox"
            checked={session.completed}
            onChange={() => onMarkDone(session.id)}
            style={{ accentColor: 'var(--accent-green)', width: 14, height: 14 }}
          />
          Mark as done
        </label>
        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
          Volume:{' '}
          <span style={{ color: 'var(--accent-yellow)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
            {totalVolume.toLocaleString()}kg
          </span>
        </span>
      </div>
    </div>
  )
}
