import React, { useState } from 'react'
import { useCalorieStore } from '@/store/calorieStore'
import { FoodCard, MacroCard, NutritionChart } from '@/components/calories/FoodCard'
import { AddFoodModal } from '@/modals/AddFoodModal'
import { NeonButton } from '@/components/shared/NeonButton'
import { EmptyState } from '@/components/shared/GlowBackground'
import { ActivityChart } from '@/components/dashboard/StatsCard'

function getWeekDays() {
  const today = new Date()
  const day = today.getDay()
  const monday = new Date(today)
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1))
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    return {
      label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      key: d.toISOString().slice(0, 10),
      isToday: d.toDateString() === today.toDateString(),
    }
  })
}

export default function Calories() {
  const { entries, weightLog, calorieGoal, removeEntry, logWeight, setCalorieGoal, getEntriesByMeal, getDayTotals, getWeekCalories } = useCalorieStore()
  const [showAdd, setShowAdd] = useState(false)
  const [dateOffset, setDateOffset] = useState(0)
  const [weightInput, setWeightInput] = useState('')

  const today = new Date()
  const displayDate = new Date(today)
  displayDate.setDate(today.getDate() + dateOffset)
  const dateKey = displayDate.toISOString().slice(0, 10)

  const weekDays = getWeekDays()
  const totals = getDayTotals(dateKey)
  const mealGroups = getEntriesByMeal(dateKey)
  const weekCals = getWeekCalories(weekDays[0].key)
  const weekChartData = weekDays.map((d, i) => ({ label: d.label, value: weekCals[i] ?? 0, isToday: d.isToday }))

  const remaining = Math.max(0, calorieGoal - totals.calories)
  const avgWeekCal = Math.round(weekCals.reduce((a, b) => a + b, 0) / 7)

  const latestWeight = weightLog.length > 0
    ? [...weightLog].sort((a, b) => b.dateKey.localeCompare(a.dateKey))[0]
    : null

  // Weight history for last 7 days
  const weightHistory = weekDays.map((d) => {
    const entry = weightLog.find((w) => w.dateKey === d.key)
    return { label: d.label, value: entry?.weight ?? 0, isToday: d.isToday }
  })
  const maxWeight = Math.max(...weightHistory.map((w) => w.value), latestWeight?.weight ?? 60)

  const MEAL_ORDER = ['Breakfast', 'Lunch', 'Dinner', 'Snack'] as const

  function handleLogWeight() {
    const w = parseFloat(weightInput)
    if (isNaN(w) || w <= 0) return
    logWeight(dateKey, w)
    setWeightInput('')
  }

  const dateLabel = dateOffset === 0 ? 'Today'
    : dateOffset === -1 ? 'Yesterday'
    : displayDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding)', maxWidth: 'var(--page-max-width)', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Calories</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>Track your nutrition</p>
        </div>
        <NeonButton variant="outline" size="sm">📥 Download CSV</NeonButton>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 16 }}>
        {/* Left column */}
        <div>
          {/* Macro ring card */}
          <MacroCard
            calories={totals.calories}
            protein={totals.protein}
            carbs={totals.carbs}
            fat={totals.fat}
            calorieGoal={calorieGoal}
            onGoalChange={setCalorieGoal}
          />

          {/* Stats row */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, margin: '12px 0' }}>
            {[
              { label: 'Remaining', value: remaining, color: remaining === 0 ? 'var(--accent-red)' : 'var(--accent-green)', sub: 'kcal left today' },
              { label: '7-Day Avg', value: avgWeekCal, color: 'var(--text-primary)', sub: 'kcal / day' },
              { label: 'Goal', value: calorieGoal, color: 'var(--accent-yellow)', sub: 'daily target' },
            ].map((s) => (
              <div key={s.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '12px 14px' }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 700, color: s.color }}>{s.value.toLocaleString()}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
              </div>
            ))}
          </div>

          {/* Date nav + food log */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button onClick={() => setDateOffset((o) => o - 1)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 18, padding: '0 4px' }}>‹</button>
                <span style={{ fontWeight: 600, minWidth: 80, textAlign: 'center' }}>{dateLabel}</span>
                <button onClick={() => setDateOffset((o) => Math.min(0, o + 1))} style={{ background: 'none', border: 'none', color: dateOffset === 0 ? 'var(--text-dim)' : 'var(--text-muted)', cursor: dateOffset === 0 ? 'default' : 'pointer', fontSize: 18, padding: '0 4px' }}>›</button>
              </div>
              <NeonButton variant="primary" size="sm" onClick={() => setShowAdd(true)}>+ Add food</NeonButton>
            </div>

            {MEAL_ORDER.map((meal) => {
              const foods = mealGroups[meal]
              if (foods.length === 0) return null
              const mealTotal = foods.reduce((s, f) => s + f.calories, 0)
              const MEAL_EMOJIS: Record<string, string> = { Breakfast: '🌅', Lunch: '☀️', Dinner: '🌙', Snack: '🍿' }
              return (
                <div key={meal} style={{ marginBottom: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, padding: '0 12px' }}>
                    <span style={{ fontSize: 13, fontWeight: 600 }}>{MEAL_EMOJIS[meal]} {meal}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{mealTotal} kcal</span>
                  </div>
                  {foods.map((f) => <FoodCard key={f.id} entry={f} onRemove={removeEntry} />)}
                </div>
              )
            })}

            {totals.calories === 0 ? (
              <EmptyState icon="🥗" title="No food logged yet" description={`Tap "+ Add food" to start logging your ${dateLabel.toLowerCase()} meals.`} />
            ) : (
              <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600, fontSize: 13 }}>Total</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent-yellow)' }}>{totals.calories} kcal</span>
                  <span style={{ fontSize: 12, color: totals.calories <= calorieGoal ? 'var(--accent-green-text)' : 'var(--accent-red)', fontFamily: 'var(--font-mono)' }}>
                    {Math.round((totals.calories / calorieGoal) * 100)}%
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Weight logger */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Log Today's Weight</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <input
                type="number"
                placeholder="e.g. 75.5"
                value={weightInput}
                onChange={(e) => setWeightInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogWeight()}
                style={{ flex: 1, background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 7, padding: '8px 12px', color: 'var(--text-primary)', fontFamily: 'var(--font-sans)', fontSize: 13, outline: 'none' }}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')}
              />
              <span style={{ alignSelf: 'center', color: 'var(--text-muted)', fontSize: 13 }}>kg</span>
            </div>
            <NeonButton variant="primary" fullWidth onClick={handleLogWeight}>Log Weight</NeonButton>
            {latestWeight && (
              <div style={{ textAlign: 'center', marginTop: 12 }}>
                <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 4 }}>Latest</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 28, fontWeight: 700, color: 'var(--accent-green)' }}>
                  {latestWeight.weight} kg
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{latestWeight.dateKey}</div>
              </div>
            )}
          </div>

          {/* Weekly calories chart */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Weight (7 days)</h2>
            <ActivityChart data={weightHistory} color="var(--accent-green)" height={80} unit=" kg" />
          </div>

          {/* Weekly calories */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 14 }}>Weekly Calories</h2>
            <ActivityChart data={weekChartData} color="var(--accent-yellow)" height={80} unit=" kcal" />
          </div>

          {/* Macros donut */}
          <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
            <h2 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Macros</h2>
            <NutritionChart protein={totals.protein} carbs={totals.carbs} fat={totals.fat} />
          </div>
        </div>
      </div>

      <AddFoodModal open={showAdd} onClose={() => setShowAdd(false)} dateKey={dateKey} />
    </div>
  )
}
