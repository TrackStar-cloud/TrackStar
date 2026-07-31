import React, { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
  maxWidth?: number
}

export const Modal: React.FC<ModalProps> = ({
  open, onClose, title, children, maxWidth = 480,
}) => {
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 20,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className="animate-scaleIn"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: 'var(--radius-xl)',
          padding: '24px',
          width: '100%',
          maxWidth,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <h2 style={{ fontSize: 17, fontWeight: 600 }}>{title}</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              fontSize: 18,
              lineHeight: 1,
              padding: '2px 6px',
              borderRadius: 4,
              transition: 'color 0.15s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
            onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
          >
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>
  )
}

/* ─── FormGroup ───────────────────────────────────────────────────── */
export const FormGroup: React.FC<{
  label: string
  children: React.ReactNode
  style?: React.CSSProperties
}> = ({ label, children, style }) => (
  <div style={{ marginBottom: 14, ...style }}>
    <label
      style={{
        display: 'block',
        fontSize: 11,
        color: 'var(--text-muted)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.07em',
        marginBottom: 5,
      }}
    >
      {label}
    </label>
    {children}
  </div>
)

/* ─── Input ───────────────────────────────────────────────────────── */
export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>((props, ref) => (
  <input
    ref={ref}
    {...props}
    style={{
      background: 'var(--bg-input)',
      border: '1px solid var(--border-default)',
      borderRadius: 7,
      padding: '8px 12px',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      width: '100%',
      transition: 'border-color 0.15s',
      outline: 'none',
      ...props.style,
    }}
    onFocus={(e) => {
      e.currentTarget.style.borderColor = 'var(--accent-green)'
      props.onFocus?.(e)
    }}
    onBlur={(e) => {
      e.currentTarget.style.borderColor = 'var(--border-default)'
      props.onBlur?.(e)
    }}
  />
))
Input.displayName = 'Input'

/* ─── Select ──────────────────────────────────────────────────────── */
export const Select = React.forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>((props, ref) => (
  <select
    ref={ref}
    {...props}
    style={{
      background: 'var(--bg-input)',
      border: '1px solid var(--border-default)',
      borderRadius: 7,
      padding: '8px 12px',
      color: 'var(--text-primary)',
      fontFamily: 'var(--font-sans)',
      fontSize: 13,
      width: '100%',
      cursor: 'pointer',
      outline: 'none',
      ...props.style,
    }}
  />
))
Select.displayName = 'Select'
