import React from 'react'
import type { FoodEntry } from '@/types/food'
import { ProgressRing } from '@/components/goals/ProgressRing'

/* ─── FoodCard ────────────────────────────────────────────────────── */
interface FoodCardProps {
  entry: FoodEntry
  onRemove: (id: string) => void
}

export const FoodCard: React.FC<FoodCardProps> = ({ entry, onRemove }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      padding: '9px 12px',
      borderRadius: 7,
      transition: 'background 0.1s',
    }}
    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
  >
    {/* Emoji icon */}
    <div
      style={{
        width: 30,
        height: 30,
        borderRadius: 6,
        background: 'rgba(255,255,255,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 16,
        flexShrink: 0,
      }}
    >
      {entry.emoji}
    </div>

    {/* Name + macros */}
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {entry.name}
      </div>
      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
        P {Math.round(entry.protein)}g · C {Math.round(entry.carbs)}g · F {Math.round(entry.fat)}g
      </div>
    </div>

    {/* Calories */}
    <span
      style={{
        fontFamily: 'var(--font-mono)',
        fontWeight: 600,
        color: 'var(--accent-yellow)',
        fontSize: 13,
        flexShrink: 0,
        marginRight: 6,
      }}
    >
      {entry.calories}
    </span>

    {/* Remove */}
    <button
      onClick={() => onRemove(entry.id)}
      style={{
        background: 'none',
        border: 'none',
        color: 'var(--text-dim)',
        cursor: 'pointer',
        fontSize: 12,
        padding: '2px 4px',
        borderRadius: 4,
        transition: 'color 0.15s',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent-red)')}
      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-dim)')}
    >
      ✕
    </button>
  </div>
)

/* ─── MacroCard ───────────────────────────────────────────────────── */
interface MacroCardProps {
  calories: number
  protein: number
  carbs: number
  fat: number
  calorieGoal: number
  onGoalChange: (v: number) => void
}

export const MacroCard: React.FC<MacroCardProps> = ({
  calories, protein, carbs, fat, calorieGoal, onGoalChange,
}) => {
  const pct = calorieGoal > 0 ? Math.min(1, calories / calorieGoal) : 0

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-lg)',
        padding: '16px',
      }}
    >
      {/* Ring + goal */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <ProgressRing size={68} stroke={7} progress={pct} color={pct > 0.95 ? 'var(--accent-red)' : 'var(--accent-yellow)'}>
            <span style={{ fontSize: 10, fontWeight: 700, color: pct > 0.95 ? 'var(--accent-red)' : 'var(--accent-yellow)', fontFamily: 'var(--font-mono)' }}>
              {Math.round(pct * 100)}%
            </span>
          </ProgressRing>
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>Daily goal</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 24, fontWeight: 700, color: 'var(--accent-yellow)' }}>
              {calorieGoal}
            </div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>kcal / day</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <input
            type="number"
            value={calorieGoal}
            onChange={(e) => onGoalChange(parseInt(e.target.value) || 2000)}
            style={{
              width: 80,
              textAlign: 'center',
              background: 'var(--bg-input)',
              border: '1px solid var(--border-default)',
              borderRadius: 7,
              padding: '6px 8px',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              fontWeight: 700,
            }}
          />
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>edit goal</div>
        </div>
      </div>

      {/* Macro bars */}
      {[
        { label: 'Protein', value: protein, color: '#ef4444', max: 200 },
        { label: 'Carbs',   value: carbs,   color: 'var(--accent-yellow)', max: 300 },
        { label: 'Fat',     value: fat,     color: 'var(--accent-blue)',   max: 100 },
      ].map((m) => (
        <div key={m.label} style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
            <span style={{ fontSize: 12 }}>{m.label}</span>
            <span style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              {Math.round(m.value)}g
            </span>
          </div>
          <div style={{ height: 5, background: 'rgba(255,255,255,0.07)', borderRadius: 3, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${Math.min(100, (m.value / m.max) * 100)}%`,
                background: m.color,
                borderRadius: 3,
                transition: 'width 0.4s',
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─── NutritionChart ──────────────────────────────────────────────── */
interface NutritionChartProps {
  protein: number
  carbs: number
  fat: number
}

export const NutritionChart: React.FC<NutritionChartProps> = ({ protein, carbs, fat }) => {
  const total = protein + carbs + fat
  if (total === 0) {
    return (
      <div
        style={{
          height: 12,
          background: 'var(--border-default)',
          borderRadius: 6,
        }}
      />
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', height: 10, borderRadius: 5, overflow: 'hidden', gap: 1 }}>
        <div style={{ flex: protein, background: '#ef4444' }} title={`Protein: ${Math.round(protein)}g`} />
        <div style={{ flex: carbs, background: 'var(--accent-yellow)' }} title={`Carbs: ${Math.round(carbs)}g`} />
        <div style={{ flex: fat, background: 'var(--accent-blue)' }} title={`Fat: ${Math.round(fat)}g`} />
      </div>
      <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
        {[
          { label: 'Protein', value: protein, color: '#ef4444' },
          { label: 'Carbs',   value: carbs,   color: 'var(--accent-yellow)' },
          { label: 'Fat',     value: fat,     color: 'var(--accent-blue)' },
        ].map((m) => (
          <div key={m.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, background: m.color, borderRadius: 2 }} />
            <span style={{ fontSize: 12 }}>
              {m.label}{' '}
              <strong style={{ color: m.color, fontFamily: 'var(--font-mono)' }}>
                {Math.round(m.value)}g
              </strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
