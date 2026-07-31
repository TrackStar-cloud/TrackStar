import React from 'react'
import { Modal } from './Modal'
import { NeonButton } from '@/components/shared/NeonButton'
import type { Achievement } from '@/data/achievements'

interface AchievementModalProps {
  open: boolean
  onClose: () => void
  achievement: Achievement | null
}

export const AchievementModal: React.FC<AchievementModalProps> = ({ open, onClose, achievement }) => {
  if (!achievement) return null

  return (
    <Modal open={open} onClose={onClose} title="Achievement Unlocked! 🎉">
      <div style={{ textAlign: 'center', padding: '16px 0 24px' }}>
        <div
          style={{
            fontSize: 72,
            lineHeight: 1,
            marginBottom: 16,
            animation: 'checkBounce 0.5s ease forwards',
            display: 'inline-block',
          }}
        >
          {achievement.emoji}
        </div>
        <h2
          style={{
            fontSize: 22,
            fontWeight: 700,
            marginBottom: 8,
            background: 'linear-gradient(135deg, var(--accent-green), var(--accent-yellow))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {achievement.title}
        </h2>
        <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
          {achievement.description}
        </p>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 18px',
            borderRadius: 20,
            background: 'rgba(0,210,106,0.12)',
            border: '1px solid var(--accent-green-border)',
            fontSize: 16,
            fontWeight: 700,
            color: 'var(--accent-green)',
            fontFamily: 'var(--font-mono)',
            marginBottom: 24,
          }}
        >
          +{achievement.xp} XP
        </div>
      </div>
      <NeonButton variant="primary" fullWidth size="lg" onClick={onClose}>
        Awesome! 🚀
      </NeonButton>
    </Modal>
  )
}
