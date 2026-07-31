import React from 'react'

/* ─── GlowBackground ─────────────────────────────────────────────── */
export const GlowBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: 'relative', overflow: 'hidden' }}>
    <div
      style={{
        position: 'fixed',
        top: '-20vh',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '600px',
        height: '400px',
        background:
          'radial-gradient(ellipse at center, rgba(0,210,106,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
    <div style={{ position: 'relative', zIndex: 1 }}>{children}</div>
  </div>
)

/* ─── StatBadge ──────────────────────────────────────────────────── */
type BadgeColor = 'green' | 'yellow' | 'red' | 'blue' | 'purple' | 'gray'

interface StatBadgeProps {
  children: React.ReactNode
  color?: BadgeColor
  style?: React.CSSProperties
}

const badgeMap: Record<BadgeColor, { bg: string; color: string }> = {
  green:  { bg: 'rgba(0,210,106,0.15)',   color: '#4ade80' },
  yellow: { bg: 'rgba(240,165,0,0.15)',   color: '#f0a500' },
  red:    { bg: 'rgba(248,81,73,0.15)',   color: '#f85149' },
  blue:   { bg: 'rgba(88,166,255,0.15)',  color: '#58a6ff' },
  purple: { bg: 'rgba(188,140,255,0.15)', color: '#bc8cff' },
  gray:   { bg: 'rgba(125,133,144,0.15)', color: '#7d8590' },
}

export const StatBadge: React.FC<StatBadgeProps> = ({
  children,
  color = 'gray',
  style,
}) => {
  const { bg, color: textColor } = badgeMap[color]
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        background: bg,
        color: textColor,
        ...style,
      }}
    >
      {children}
    </span>
  )
}

/* ─── EmptyState ─────────────────────────────────────────────────── */
interface EmptyStateProps {
  icon?: string
  title: string
  description?: string
  action?: React.ReactNode
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = '📭',
  title,
  description,
  action,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '48px 24px',
      textAlign: 'center',
      gap: 12,
    }}
  >
    <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 4 }}>{icon}</div>
    <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-primary)' }}>{title}</div>
    {description && (
      <div style={{ fontSize: 13, color: 'var(--text-muted)', maxWidth: 280 }}>
        {description}
      </div>
    )}
    {action && <div style={{ marginTop: 8 }}>{action}</div>}
  </div>
)

/* ─── Toggle ─────────────────────────────────────────────────────── */
interface ToggleProps {
  checked: boolean
  onChange: (v: boolean) => void
  disabled?: boolean
}

export const Toggle: React.FC<ToggleProps> = ({ checked, onChange, disabled }) => (
  <label
    style={{
      position: 'relative',
      display: 'inline-block',
      width: 38,
      height: 20,
      flexShrink: 0,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.5 : 1,
    }}
  >
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      disabled={disabled}
      style={{ opacity: 0, width: 0, height: 0, position: 'absolute' }}
    />
    <span
      style={{
        position: 'absolute',
        inset: 0,
        background: checked ? 'var(--accent-green)' : 'var(--border-default)',
        borderRadius: 20,
        transition: 'background 0.2s',
      }}
    />
    <span
      style={{
        position: 'absolute',
        width: 14,
        height: 14,
        left: checked ? 21 : 3,
        top: 3,
        background: checked ? '#000' : 'var(--text-muted)',
        borderRadius: '50%',
        transition: 'left 0.2s, background 0.2s',
      }}
    />
  </label>
)

/* ─── Divider ────────────────────────────────────────────────────── */
export const Divider: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    style={{
      height: 1,
      background: 'var(--border-default)',
      margin: '16px 0',
      ...style,
    }}
  />
)
