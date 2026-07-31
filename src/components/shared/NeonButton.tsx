import React from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger' | 'yellow' | 'blue'
type ButtonSize = 'xs' | 'sm' | 'md' | 'lg'

interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  fullWidth?: boolean
  loading?: boolean
}

const variantStyles: Record<ButtonVariant, React.CSSProperties> = {
  primary: {
    background: 'var(--accent-green)',
    color: '#000',
    border: 'none',
    fontWeight: 600,
  },
  outline: {
    background: 'transparent',
    color: 'var(--text-primary)',
    border: '1px solid var(--border-default)',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--text-muted)',
    border: 'none',
  },
  danger: {
    background: 'rgba(248,81,73,0.12)',
    color: 'var(--accent-red)',
    border: '1px solid rgba(248,81,73,0.3)',
  },
  yellow: {
    background: 'rgba(240,165,0,0.12)',
    color: 'var(--accent-yellow)',
    border: '1px solid rgba(240,165,0,0.3)',
  },
  blue: {
    background: 'rgba(88,166,255,0.12)',
    color: 'var(--accent-blue)',
    border: '1px solid rgba(88,166,255,0.3)',
  },
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  xs: { padding: '3px 8px', fontSize: '11px', borderRadius: '5px' },
  sm: { padding: '5px 11px', fontSize: '12px', borderRadius: '6px' },
  md: { padding: '8px 16px', fontSize: '13px', borderRadius: '7px' },
  lg: { padding: '11px 20px', fontSize: '14px', borderRadius: '8px' },
}

export const NeonButton: React.FC<NeonButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  loading = false,
  style,
  disabled,
  ...props
}) => {
  return (
    <button
      {...props}
      disabled={disabled || loading}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        transition: 'all 0.15s ease',
        whiteSpace: 'nowrap',
        width: fullWidth ? '100%' : undefined,
        opacity: disabled ? 0.5 : 1,
        ...variantStyles[variant],
        ...sizeStyles[size],
        ...style,
      }}
    >
      {loading ? (
        <span
          style={{
            width: 12,
            height: 12,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            display: 'inline-block',
            animation: 'spin 0.7s linear infinite',
          }}
        />
      ) : leftIcon}
      {children}
      {!loading && rightIcon}
    </button>
  )
}
