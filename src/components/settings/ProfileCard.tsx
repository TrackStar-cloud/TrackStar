import React from 'react'
import { Toggle } from '@/components/shared/GlowBackground'

interface ProfileCardProps {
  name: string
  initials: string
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ name, initials }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
    <div
      style={{
        width: 50,
        height: 50,
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(0,212,200,0.2), rgba(0,210,106,0.2))',
        border: '2px solid rgba(0,210,106,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 17,
        fontWeight: 700,
        color: 'var(--accent-green)',
        fontFamily: 'var(--font-mono)',
        flexShrink: 0,
      }}
    >
      {initials || '??'}
    </div>
    <div>
      <div style={{ fontWeight: 700, fontSize: 15 }}>{name || 'Your Name'}</div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>TrackStar member</div>
    </div>
  </div>
)

interface SettingsSectionProps {
  title: string
  children: React.ReactNode
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({ title, children }) => (
  <div
    style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-lg)',
      overflow: 'hidden',
      marginBottom: 14,
    }}
  >
    <div
      style={{
        padding: '9px 16px 7px',
        fontSize: 10,
        fontWeight: 700,
        color: 'var(--text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(0,0,0,0.2)',
      }}
    >
      {title}
    </div>
    {children}
  </div>
)

interface SettingsItemProps {
  label: string
  description?: string
  control?: React.ReactNode
  onClick?: () => void
  danger?: boolean
}

export const SettingsItem: React.FC<SettingsItemProps> = ({
  label, description, control, onClick, danger,
}) => (
  <div
    onClick={onClick}
    style={{
      padding: '12px 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      borderBottom: '1px solid var(--border-subtle)',
      cursor: onClick ? 'pointer' : undefined,
      transition: 'background 0.12s',
      gap: 16,
    }}
    onMouseEnter={(e) => onClick && (e.currentTarget.style.background = 'rgba(255,255,255,0.02)')}
    onMouseLeave={(e) => onClick && (e.currentTarget.style.background = 'transparent')}
  >
    <div>
      <div style={{ fontSize: 14, fontWeight: 500, color: danger ? 'var(--accent-red)' : 'var(--text-primary)' }}>
        {label}
      </div>
      {description && (
        <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{description}</div>
      )}
    </div>
    {control && <div style={{ flexShrink: 0 }}>{control}</div>}
  </div>
)
