import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useUIStore } from '@/store/uiStore'
import { useHabitStore } from '@/store/habitStore'
import { useCalorieStore } from '@/store/calorieStore'
import { NeonButton } from '@/components/shared/NeonButton'
import { SUGGESTED_HABITS } from '@/data/mockData'

const TOTAL_STEPS = 5

function DotProgress({ step }: { step: number }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 28 }}>
      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
        <div
          key={i}
          style={{
            height: 8,
            borderRadius: 4,
            background: i <= step ? 'var(--accent-green)' : 'var(--border-default)',
            width: i === step ? 24 : 8,
            transition: 'all 0.3s ease',
          }}
        />
      ))}
    </div>
  )
}

export default function Onboarding() {
  const navigate = useNavigate()
  const { setProfile, completeOnboarding } = useUIStore()
  const addHabit = useHabitStore((s) => s.addHabit)
  const setCalorieGoal = useCalorieStore((s) => s.setCalorieGoal)

  const [step, setStep] = useState(0)
  const [name, setName] = useState('')
  const [selectedHabits, setSelectedHabits] = useState<string[]>([])
  const [calorieGoal, setLocalCalorieGoal] = useState(2000)

  function toggleHabit(h: string) {
    setSelectedHabits((prev) =>
      prev.includes(h) ? prev.filter((x) => x !== h) : prev.length < 8 ? [...prev, h] : prev
    )
  }

  function finish() {
    if (name.trim()) {
      setProfile({ name: name.trim(), calorieGoal })
    }
    setCalorieGoal(calorieGoal)
    selectedHabits.forEach((h) =>
      addHabit({ name: h, isBad: false, isPriority: false, color: 'var(--accent-green)' })
    )
    completeOnboarding()
    navigate('/')
  }

  const steps = [
    /* Step 0 – Welcome */
    {
      content: (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>⭐</div>
          <h1 style={{ fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
            Welcome to <span style={{ color: 'var(--accent-green)' }}>TrackStar</span>
          </h1>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 28, lineHeight: 1.6 }}>
            Your all-in-one fitness tracker for habits, workouts, and nutrition. Let's get you set up in 2 minutes.
          </p>
          <div style={{ marginBottom: 16 }}>
            <input
              autoFocus
              placeholder="What's your name?"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setStep(1)}
              style={{
                background: 'var(--bg-input)',
                border: '1px solid var(--border-default)',
                borderRadius: 8,
                padding: '12px 16px',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-sans)',
                fontSize: 15,
                width: '100%',
                textAlign: 'center',
                outline: 'none',
                transition: 'border-color 0.15s',
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')}
            />
          </div>
        </div>
      ),
    },

    /* Step 1 – Pick habits */
    {
      content: (
        <div>
          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Pick your habits</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              Select up to 8 habits you want to track daily.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {SUGGESTED_HABITS.map((h) => {
              const active = selectedHabits.includes(h)
              return (
                <div
                  key={h}
                  onClick={() => toggleHabit(h)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 20,
                    border: `1px solid ${active ? 'var(--accent-green)' : 'var(--border-default)'}`,
                    background: active ? 'rgba(0,210,106,0.1)' : 'var(--bg-input)',
                    color: active ? 'var(--accent-green)' : 'var(--text-primary)',
                    cursor: 'pointer',
                    fontSize: 13,
                    fontWeight: 500,
                    transition: 'all 0.15s',
                    userSelect: 'none',
                  }}
                >
                  {active && '✓ '}{h}
                </div>
              )
            })}
          </div>
          <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
            {selectedHabits.length} / 8 selected
          </div>
        </div>
      ),
    },

    /* Step 2 – Calorie goal */
    {
      content: (
        <div>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 6 }}>Set your calorie goal 🍎</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              How many calories do you aim to eat per day?
            </p>
          </div>

          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 42,
              fontWeight: 700,
              color: 'var(--accent-yellow)',
              textAlign: 'center',
              marginBottom: 8,
            }}
          >
            {calorieGoal.toLocaleString()}
          </div>
          <div style={{ textAlign: 'center', fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 }}>kcal / day</div>

          <input
            type="range"
            min={1200}
            max={5000}
            step={50}
            value={calorieGoal}
            onChange={(e) => setLocalCalorieGoal(parseInt(e.target.value))}
            style={{ width: '100%', accentColor: 'var(--accent-yellow)', marginBottom: 16 }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--text-muted)', marginBottom: 16 }}>
            <span>1,200 kcal</span>
            <span>5,000 kcal</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            {[
              { label: 'Weight Loss', cal: 1500, icon: '⚖️' },
              { label: 'Maintenance', cal: 2000, icon: '🔄' },
              { label: 'Muscle Gain', cal: 2800, icon: '💪' },
            ].map((preset) => (
              <div
                key={preset.label}
                onClick={() => setLocalCalorieGoal(preset.cal)}
                style={{
                  padding: '12px 8px',
                  textAlign: 'center',
                  border: `1px solid ${calorieGoal === preset.cal ? 'var(--accent-yellow)' : 'var(--border-default)'}`,
                  borderRadius: 8,
                  cursor: 'pointer',
                  background: calorieGoal === preset.cal ? 'rgba(240,165,0,0.1)' : 'var(--bg-input)',
                  transition: 'all 0.15s',
                }}
              >
                <div style={{ fontSize: 20, marginBottom: 4 }}>{preset.icon}</div>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 2 }}>{preset.label}</div>
                <div style={{ fontWeight: 700, fontFamily: 'var(--font-mono)', color: calorieGoal === preset.cal ? 'var(--accent-yellow)' : 'var(--text-primary)' }}>
                  {preset.cal}
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    /* Step 3 – Workout info */
    {
      content: (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>💪</div>
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>Workout Templates</h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 20 }}>
            You can set up your workout plan on the Workout page. Choose from preset templates or build your own custom routine.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'left' }}>
            {[
              { icon: '🟢', name: 'Hypertrophy', desc: 'Moderate weight, high reps' },
              { icon: '🔵', name: 'Strength',    desc: 'Heavy weight, low reps' },
              { icon: '🟡', name: 'Calisthenics', desc: 'Bodyweight & holds' },
            ].map((t) => (
              <div
                key={t.name}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '12px 14px',
                  background: 'var(--bg-input)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 8,
                }}
              >
                <span style={{ fontSize: 18 }}>{t.icon}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },

    /* Step 4 – All set */
    {
      content: (
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 72, marginBottom: 16, animation: 'checkBounce 0.5s ease' }}>🚀</div>
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 8 }}>You're all set!</h2>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>
            Your {selectedHabits.length} habits and {calorieGoal.toLocaleString()} kcal goal have been saved. Let's start tracking!
          </p>
          {selectedHabits.length > 0 && (
            <div
              style={{
                background: 'rgba(0,210,106,0.07)',
                border: '1px solid var(--accent-green-border)',
                borderRadius: 8,
                padding: '12px 16px',
                textAlign: 'left',
              }}
            >
              {selectedHabits.map((h) => (
                <div key={h} style={{ fontSize: 13, color: 'var(--text-muted)', padding: '3px 0', display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: 'var(--accent-green)', fontWeight: 700 }}>✓</span> {h}
                </div>
              ))}
            </div>
          )}
        </div>
      ),
    },
  ]

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px',
        background: 'var(--bg-base)',
      }}
    >
      {/* Subtle glow */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 300,
          background: 'radial-gradient(ellipse at center, rgba(0,210,106,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <DotProgress step={step} />

      <div
        className="animate-scaleIn"
        key={step}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '32px 28px',
          width: '100%',
          maxWidth: 460,
        }}
      >
        {steps[step].content}

        <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
          {step > 0 && (
            <NeonButton variant="outline" fullWidth onClick={() => setStep((s) => s - 1)}>
              Back
            </NeonButton>
          )}
          {step < TOTAL_STEPS - 1 ? (
            <NeonButton variant="primary" fullWidth size="lg" onClick={() => setStep((s) => s + 1)}>
              Next →
            </NeonButton>
          ) : (
            <NeonButton variant="primary" fullWidth size="lg" onClick={finish}>
              Go to Dashboard 🎉
            </NeonButton>
          )}
        </div>

        {step === 0 && (
          <button
            onClick={finish}
            style={{
              display: 'block',
              width: '100%',
              marginTop: 10,
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: 13,
              cursor: 'pointer',
              padding: '6px',
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            Skip setup
          </button>
        )}
      </div>
    </div>
  )
}
