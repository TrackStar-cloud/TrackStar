import React, { useState } from 'react'
import { Modal, FormGroup, Input, Select } from './Modal'
import { NeonButton } from '@/components/shared/NeonButton'
import { useWorkoutStore } from '@/store/workoutStore'
import { EXERCISES_DB } from '@/data/exercises'
import { WEEK_DAYS } from '@/data/mockData'

interface AddWorkoutModalProps {
  open: boolean
  onClose: () => void
}

const COLORS = ['#00d26a', '#58a6ff', '#f0a500', '#f85149', '#bc8cff', '#ff8c42', '#fff']
const TYPES = ['HYPERTROPHY', 'STRENGTH', 'CALISTHENICS', 'CARDIO', 'CUSTOM'] as const

export const AddWorkoutModal: React.FC<AddWorkoutModalProps> = ({ open, onClose }) => {
  const addTemplate = useWorkoutStore((s) => s.addTemplate)
  const [name, setName] = useState('')
  const [type, setType] = useState<typeof TYPES[number]>('CUSTOM')
  const [color, setColor] = useState(COLORS[0])
  const [description, setDescription] = useState('')
  const [schedule, setSchedule] = useState<Record<number, string>>({})

  function setDaySession(day: number, val: string) {
    setSchedule((prev) => {
      const next = { ...prev }
      if (val) next[day] = val
      else delete next[day]
      return next
    })
  }

  function handleCreate() {
    if (!name.trim()) return
    addTemplate({
      name: name.trim(),
      type,
      color,
      description,
      schedule,
      sessions: Object.fromEntries(
        Object.values(schedule)
          .filter((v, i, a) => a.indexOf(v) === i)
          .map((s) => [s, []])
      ),
    })
    setName('')
    setDescription('')
    setSchedule({})
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Create Custom Template" maxWidth={560}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 12, marginBottom: 14 }}>
        <FormGroup label="Template Name" style={{ marginBottom: 0 }}>
          <Input
            autoFocus
            placeholder="My Template"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </FormGroup>
        <FormGroup label="Color" style={{ marginBottom: 0 }}>
          <div style={{ display: 'flex', gap: 6, paddingTop: 4 }}>
            {COLORS.map((c) => (
              <div
                key={c}
                onClick={() => setColor(c)}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: c,
                  cursor: 'pointer',
                  border: color === c ? '2px solid #fff' : '2px solid transparent',
                  boxShadow: color === c ? `0 0 6px ${c}` : 'none',
                  transition: 'all 0.15s',
                }}
              />
            ))}
          </div>
        </FormGroup>
      </div>

      <FormGroup label="Type">
        <Select value={type} onChange={(e) => setType(e.target.value as typeof TYPES[number])}>
          {TYPES.map((t) => <option key={t}>{t}</option>)}
        </Select>
      </FormGroup>

      <FormGroup label="Note / Description">
        <Input
          placeholder="Short description of your template..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </FormGroup>

      <div style={{ marginBottom: 14 }}>
        <label style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', display: 'block', marginBottom: 8 }}>
          Weekly Schedule
        </label>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
          {WEEK_DAYS.map((day, i) => (
            <div key={day}>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600, marginBottom: 4, textAlign: 'center' }}>{day}</div>
              <Input
                placeholder="Session name..."
                value={schedule[i] || ''}
                onChange={(e) => setDaySession(i, e.target.value)}
                style={{ textAlign: 'center', fontSize: 11, padding: '6px 6px' }}
              />
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <NeonButton variant="outline" fullWidth onClick={onClose}>Cancel</NeonButton>
        <NeonButton variant="primary" fullWidth onClick={handleCreate}>Create Template</NeonButton>
      </div>
    </Modal>
  )
}
