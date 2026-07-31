import React, { useState } from 'react'
import { Modal, FormGroup, Input, Select } from './Modal'
import { NeonButton } from '@/components/shared/NeonButton'
import { useGoalStore } from '@/store/goalStore'
import { GOAL_TYPES } from '@/data/mockData'
import type { GoalType } from '@/types/goal'

interface CreateGoalModalProps {
  open: boolean
  onClose: () => void
}

const GOAL_COLORS: Record<string, string> = {
  'Weight Loss':          '#00d26a',
  'Weight Gain':          '#f0a500',
  'Muscle Gain':          '#58a6ff',
  'Calorie Deficit Days': '#f85149',
  'Workout Sessions':     '#bc8cff',
  'Habit Streak':         '#00d26a',
  'Custom':               '#7d8590',
}

const GOAL_UNITS: Record<string, string> = {
  'Weight Loss':          'kg',
  'Weight Gain':          'kg',
  'Muscle Gain':          'kg',
  'Calorie Deficit Days': 'days',
  'Workout Sessions':     'sessions',
  'Habit Streak':         'days',
  'Custom':               '',
}

export const CreateGoalModal: React.FC<CreateGoalModalProps> = ({ open, onClose }) => {
  const addGoal = useGoalStore((s) => s.addGoal)
  const [title, setTitle] = useState('')
  const [type, setType] = useState<GoalType>('Weight Loss')
  const [target, setTarget] = useState('')
  const [deadline, setDeadline] = useState('')

  function handleAdd() {
    if (!title.trim() || !target) return
    addGoal({
      title: title.trim(),
      type,
      target: parseFloat(target),
      current: 0,
      unit: GOAL_UNITS[type] || '',
      deadline: deadline || undefined,
      color: GOAL_COLORS[type] || '#00d26a',
    })
    setTitle('')
    setType('Weight Loss')
    setTarget('')
    setDeadline('')
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="New Goal">
      <FormGroup label="Goal Title">
        <Input
          autoFocus
          placeholder="e.g. Reach 75 kg"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
      </FormGroup>

      <FormGroup label="Goal Type">
        <Select value={type} onChange={(e) => setType(e.target.value as GoalType)}>
          {GOAL_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </Select>
      </FormGroup>

      <FormGroup label={`Target (${GOAL_UNITS[type] || 'value'})`}>
        <Input
          type="number"
          placeholder="e.g. 75"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />
      </FormGroup>

      <FormGroup label="Deadline (Optional)">
        <Input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          style={{ colorScheme: 'dark' }}
        />
      </FormGroup>

      {/* Color preview */}
      <div
        style={{
          padding: '10px 12px',
          borderRadius: 8,
          background: `${GOAL_COLORS[type]}12`,
          border: `1px solid ${GOAL_COLORS[type]}30`,
          marginBottom: 20,
          fontSize: 12,
          color: GOAL_COLORS[type],
          fontWeight: 600,
        }}
      >
        {type} → {target || '?'} {GOAL_UNITS[type]}
        {deadline ? ` by ${deadline}` : ''}
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <NeonButton variant="outline" fullWidth onClick={onClose}>Cancel</NeonButton>
        <NeonButton variant="primary" fullWidth onClick={handleAdd}>Add Goal</NeonButton>
      </div>
    </Modal>
  )
}
