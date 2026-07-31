import React, { useState } from 'react'
import { useWorkoutStore } from '@/store/workoutStore'
import { WorkoutCard } from '@/components/workouts/WorkoutCard'
import { NeonButton } from '@/components/shared/NeonButton'
import { StatBadge } from '@/components/shared/GlowBackground'
import { EmptyState } from '@/components/shared/GlowBackground'
import { AddWorkoutModal } from '@/modals/AddWorkoutModal'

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
      date: d,
    }
  })
}

export default function Workouts() {
  const { templates, sessions, applyTemplate, markSessionDone } = useWorkoutStore()
  const [selectedDayIdx, setSelectedDayIdx] = useState(() => {
    const today = new Date()
    const day = today.getDay()
    return day === 0 ? 6 : day - 1
  })
  const [showTemplates, setShowTemplates] = useState(false)
  const [showCreateTemplate, setShowCreateTemplate] = useState(false)
  const [activeTab, setActiveTab] = useState<'schedule' | 'stats'>('schedule')

  const weekDays = getWeekDays()
  const selectedDay = weekDays[selectedDayIdx]
  const session = sessions.find((s) => s.dayKey === selectedDay?.key)
  const template = session ? templates.find((t) => t.id === session.templateId) : null

  const weekSessions = weekDays.map((d) => sessions.find((s) => s.dayKey === d.key))
  const weekDone = weekSessions.filter((s) => s?.completed).length
  const totalVolume = session?.exercises.reduce((sum, ex) => sum + ex.sets * ex.reps * ex.weight, 0) ?? 0

  const weekStart = weekDays[0].date
  const weekEnd = weekDays[6].date
  const formatDate = (d: Date) => `${d.getDate()} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]}`

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding)', maxWidth: 'var(--page-max-width)', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Workout</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 2 }}>
            Week of {formatDate(weekStart)} – {formatDate(weekEnd)} {weekEnd.getFullYear()}
          </p>
        </div>
        <NeonButton variant="outline" size="sm" onClick={() => setShowTemplates(true)}>
          📋 Templates
        </NeonButton>
      </div>

      {/* Week strip */}
      <div style={{ display: 'flex', gap: 6, marginBottom: 20, overflowX: 'auto' }}>
        {weekDays.map((d, i) => {
          const s = weekSessions[i]
          const t = s ? templates.find((x) => x.id === s.templateId) : null
          const active = selectedDayIdx === i
          return (
            <div
              key={d.key}
              onClick={() => setSelectedDayIdx(i)}
              style={{
                flex: '1 0 72px',
                padding: '10px 8px',
                border: `1px solid ${active ? 'var(--accent-green)' : 'var(--border-default)'}`,
                borderRadius: 8,
                background: active ? 'rgba(0,210,106,0.08)' : 'var(--bg-card)',
                cursor: 'pointer',
                textAlign: 'center',
                transition: 'all 0.15s',
              }}
            >
              <div style={{ fontSize: 10, color: active ? 'var(--accent-green)' : 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginBottom: 4 }}>
                {d.name}
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, color: active ? 'var(--accent-green)' : 'var(--text-primary)', marginBottom: 2 }}>
                {d.num}
              </div>
              {t && (
                <>
                  <div style={{ fontSize: 9, color: t.color, fontWeight: 700 }}>{t.type}</div>
                  <div style={{ fontSize: 9, color: 'var(--text-muted)', marginTop: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 68 }}>
                    {s?.sessionName}
                  </div>
                  {s?.completed && <div style={{ fontSize: 10, color: 'var(--accent-green)', marginTop: 2 }}>✓</div>}
                </>
              )}
            </div>
          )
        })}
      </div>

      {/* Summary row */}
      {weekSessions.some(Boolean) && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 20 }}>
          {[
            { label: 'Completion', value: `${weekDone}/${weekSessions.filter(Boolean).length}`, sub: 'sessions', color: 'var(--accent-green)' },
            { label: 'Avg Volume / Session', value: '—', sub: 'kg lifted', color: 'var(--text-muted)' },
            { label: 'Sessions Logged', value: weekDone, sub: 'total', color: 'var(--accent-blue)' },
            { label: 'This Week Volume', value: `${totalVolume > 0 ? totalVolume.toLocaleString() : '—'}`, sub: 'kg this week', color: 'var(--accent-yellow)' },
          ].map((s) => (
            <div key={s.label} style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '12px 14px' }}>
              <div style={{ fontSize: 10, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 20, fontWeight: 700, color: s.color }}>{s.value}</div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      )}

      {/* Session or empty */}
      {session && template ? (
        <WorkoutCard
          session={session}
          templateColor={template.color}
          templateType={template.type}
          onMarkDone={markSessionDone}
        />
      ) : (
        <EmptyState
          icon="🛌"
          title="Rest day"
          description="No workout scheduled for this day. Apply a template to fill your week."
          action={
            <NeonButton variant="outline" onClick={() => setShowTemplates(true)}>
              Apply a Template
            </NeonButton>
          }
        />
      )}

      {/* Templates modal */}
      {showTemplates && (
        <div
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: 20 }}
          onClick={(e) => e.target === e.currentTarget && setShowTemplates(false)}
        >
          <div className="animate-scaleIn" style={{ background: 'var(--bg-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-xl)', padding: 24, width: '100%', maxWidth: 560, maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600 }}>Workout Templates</h2>
              <button onClick={() => setShowTemplates(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: 18 }}>✕</button>
            </div>

            <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: 12 }}>Preset Templates</div>
            {templates.filter((t) => t.isPreset).map((t) => (
              <div key={t.id} style={{ background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                  <h3 style={{ fontWeight: 700, color: t.color, fontSize: 16 }}>{t.name}</h3>
                  <StatBadge color="gray" style={{ fontSize: 10 }}>7 days</StatBadge>
                </div>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10, lineHeight: 1.5 }}>{t.description}</p>
                {Object.entries(t.schedule).map(([dayIdx, sessionName]) => (
                  <div key={dayIdx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][parseInt(dayIdx)]}:
                    </span>
                    <span>{sessionName}</span>
                  </div>
                ))}
                <NeonButton
                  variant="outline"
                  size="sm"
                  fullWidth
                  style={{ marginTop: 12, borderColor: t.color, color: t.color }}
                  onClick={() => { applyTemplate(t.id); setShowTemplates(false) }}
                >
                  Apply Template
                </NeonButton>
              </div>
            ))}

            {templates.filter((t) => !t.isPreset).length > 0 && (
              <>
                <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', margin: '16px 0 12px' }}>My Templates</div>
                {templates.filter((t) => !t.isPreset).map((t) => (
                  <div key={t.id} style={{ background: 'var(--bg-input)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '14px', marginBottom: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span style={{ fontWeight: 600, color: t.color }}>{t.name}</span>
                      <StatBadge color="gray" style={{ fontSize: 10 }}>{t.type}</StatBadge>
                    </div>
                    <NeonButton variant="outline" size="sm" fullWidth style={{ borderColor: t.color, color: t.color }} onClick={() => { applyTemplate(t.id); setShowTemplates(false) }}>
                      Apply
                    </NeonButton>
                  </div>
                ))}
              </>
            )}

            <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: 16, marginTop: 4 }}>
              <NeonButton variant="outline" size="sm" fullWidth onClick={() => { setShowTemplates(false); setShowCreateTemplate(true) }}>
                + Create New Template
              </NeonButton>
            </div>
          </div>
        </div>
      )}

      <AddWorkoutModal open={showCreateTemplate} onClose={() => setShowCreateTemplate(false)} />
    </div>
  )
}
