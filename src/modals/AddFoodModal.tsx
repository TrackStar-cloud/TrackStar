import React, { useState } from 'react'
import { Modal, FormGroup, Input, Select } from './Modal'
import { NeonButton } from '@/components/shared/NeonButton'
import { useCalorieStore } from '@/store/calorieStore'
import { FOOD_DATABASE } from '@/data/mockData'
import type { MealType } from '@/types/food'

interface AddFoodModalProps {
  open: boolean
  onClose: () => void
  dateKey: string
}

const MEAL_OPTIONS: { value: MealType; emoji: string }[] = [
  { value: 'Breakfast', emoji: '🌅' },
  { value: 'Lunch',     emoji: '☀️' },
  { value: 'Dinner',    emoji: '🌙' },
  { value: 'Snack',     emoji: '🍿' },
]

export const AddFoodModal: React.FC<AddFoodModalProps> = ({ open, onClose, dateKey }) => {
  const addEntry = useCalorieStore((s) => s.addEntry)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState<'search' | 'manual'>('search')
  const [meal, setMeal] = useState<MealType>('Lunch')

  // Manual entry
  const [manual, setManual] = useState({
    name: '', calories: '', protein: '', carbs: '', fat: '',
  })

  const filtered = FOOD_DATABASE.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  function pickFood(food: typeof FOOD_DATABASE[0]) {
    addEntry({
      name: food.name,
      emoji: food.emoji,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      meal,
      dateKey,
    })
    setSearch('')
    onClose()
  }

  function addManual() {
    if (!manual.name.trim() || !manual.calories) return
    addEntry({
      name: manual.name.trim(),
      emoji: '🍽',
      calories: parseInt(manual.calories) || 0,
      protein: parseFloat(manual.protein) || 0,
      carbs: parseFloat(manual.carbs) || 0,
      fat: parseFloat(manual.fat) || 0,
      meal,
      dateKey,
    })
    setManual({ name: '', calories: '', protein: '', carbs: '', fat: '' })
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add food entry">
      {/* Meal type */}
      <FormGroup label="Meal Type">
        <Select value={meal} onChange={(e) => setMeal(e.target.value as MealType)}>
          {MEAL_OPTIONS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.emoji} {m.value}
            </option>
          ))}
        </Select>
      </FormGroup>

      {/* Tab switcher */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
        {(['search', 'manual'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: '7px 12px',
              borderRadius: 6,
              border: '1px solid var(--border-default)',
              background: tab === t ? 'rgba(0,210,106,0.12)' : 'transparent',
              color: tab === t ? 'var(--accent-green)' : 'var(--text-muted)',
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.15s',
              borderColor: tab === t ? 'var(--accent-green-border)' : 'var(--border-default)',
            }}
          >
            {t === 'search' ? '🔍 Search' : '✏️ Manual Entry'}
          </button>
        ))}
      </div>

      {tab === 'search' ? (
        <>
          <Input
            autoFocus
            placeholder="Search food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ marginBottom: 10 }}
          />
          <div style={{ maxHeight: 320, overflowY: 'auto' }}>
            {filtered.map((food) => (
              <div
                key={food.name}
                onClick={() => pickFood(food)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '9px 10px',
                  borderRadius: 7,
                  cursor: 'pointer',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <span style={{ fontSize: 20 }}>{food.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13 }}>{food.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                    P {food.protein}g · C {food.carbs}g · F {food.fat}g
                  </div>
                </div>
                <span style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 600,
                  color: 'var(--accent-yellow)',
                  fontSize: 13,
                }}>
                  {food.calories} kcal
                </span>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)', fontSize: 13 }}>
                No results. Try manual entry.
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          <FormGroup label="Food / Meal Name">
            <Input
              autoFocus
              placeholder="e.g. 2 scrambled eggs"
              value={manual.name}
              onChange={(e) => setManual((p) => ({ ...p, name: e.target.value }))}
            />
          </FormGroup>
          <FormGroup label="Calories (kcal)">
            <Input
              type="number"
              placeholder="e.g. 180"
              value={manual.calories}
              onChange={(e) => setManual((p) => ({ ...p, calories: e.target.value }))}
            />
          </FormGroup>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
            {(['protein', 'carbs', 'fat'] as const).map((key) => (
              <FormGroup key={key} label={`${key.charAt(0).toUpperCase() + key.slice(1)} (g)`} style={{ marginBottom: 0 }}>
                <Input
                  type="number"
                  placeholder="0"
                  value={manual[key]}
                  onChange={(e) => setManual((p) => ({ ...p, [key]: e.target.value }))}
                />
              </FormGroup>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <NeonButton variant="outline" fullWidth onClick={onClose}>Cancel</NeonButton>
            <NeonButton variant="primary" fullWidth onClick={addManual}>Add entry</NeonButton>
          </div>
        </>
      )}
    </Modal>
  )
}
