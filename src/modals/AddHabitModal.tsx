import React, { useState } from 'react'
import { Modal, FormGroup, Input } from './Modal'
import { NeonButton } from '@/components/shared/NeonButton'
import { Toggle } from '@/components/shared/GlowBackground'
import { useHabitStore } from '@/store/habitStore'

interface AddHabitModalProps {
  open: boolean
  onClose: () => void
}

export const AddHabitModal: React.FC<AddHabitModalProps> = ({ open, onClose }) => {
  const addHabit = useHabitStore((s) => s.addHabit)
  const [name, setName] = useState('')
  const [isBad, setIsBad] = useState(false)
  const [isPriority, setIsPriority] = useState(false)

  function handleAdd() {
    if (!name.trim()) return
    addHabit({
      name: name.trim(),
      isBad,
      isPriority,
      color: isBad ? 'var(--accent-red)' : 'var(--accent-green)',
    })
    setName('')
    setIsBad(false)
    setIsPriority(false)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} title="Add New Habit">
      <FormGroup label="Habit Name">
        <Input
          autoFocus
          placeholder="e.g. Meditate 10 mins"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        />
      </FormGroup>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 0',
          borderBottom: '1px solid var(--border-subtle)',
          marginBottom: 10,
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Bad habit (to avoid)</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Track something you want to stop doing
          </div>
        </div>
        <Toggle checked={isBad} onChange={setIsBad} />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '10px 0',
          marginBottom: 20,
        }}
      >
        <div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>⭐ High priority</div>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Pin this habit to the top
          </div>
        </div>
        <Toggle checked={isPriority} onChange={setIsPriority} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <NeonButton variant="outline" fullWidth onClick={onClose}>Cancel</NeonButton>
        <NeonButton variant="primary" fullWidth onClick={handleAdd}>Add Habit</NeonButton>
      </div>
    </Modal>
  )
}
