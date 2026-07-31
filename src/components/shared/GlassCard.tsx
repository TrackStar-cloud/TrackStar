import React from 'react'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
  onClick?: () => void
  variant?: 'default' | 'green' | 'yellow' | 'blue' | 'red' | 'purple'
  hoverable?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}

const variantStyles: Record<string, React.CSSProperties> = {
  default: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border-default)',
  },
  green: {
    background: 'rgba(0,210,106,0.05)',
    border: '1px solid var(--accent-green-border)',
  },
  yellow: {
    background: 'rgba(240,165,0,0.05)',
    border: '1px solid rgba(240,165,0,0.3)',
  },
  blue: {
    background: 'rgba(88,166,255,0.05)',
    border: '1px solid rgba(88,166,255,0.3)',
  },
  red: {
    background: 'rgba(248,81,73,0.05)',
    border: '1px solid rgba(248,81,73,0.3)',
  },
  purple: {
    background: 'rgba(188,140,255,0.05)',
    border: '1px solid rgba(188,140,255,0.3)',
  },
}

const paddingMap = {
  none: '0',
  sm: '12px 14px',
  md: '16px',
  lg: '20px 24px',
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  style,
  onClick,
  variant = 'default',
  hoverable = false,
  padding = 'md',
}) => {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        ...variantStyles[variant],
        borderRadius: 'var(--radius-lg)',
        padding: paddingMap[padding],
        transition: hoverable ? 'all 0.15s ease' : undefined,
        cursor: onClick ? 'pointer' : undefined,
        ...(hoverable && {
          ':hover': {
            borderColor: 'var(--border-muted)',
            background: 'var(--bg-card-hover)',
          },
        }),
        ...style,
      }}
    >
      {children}
    </div>
  )
}
