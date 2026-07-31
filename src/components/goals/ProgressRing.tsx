import React from 'react'

interface ProgressRingProps {
  size?: number
  stroke?: number
  progress: number        // 0–1
  color?: string
  trackColor?: string
  children?: React.ReactNode
  style?: React.CSSProperties
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  size = 80,
  stroke = 7,
  progress,
  color = 'var(--accent-green)',
  trackColor = 'rgba(255,255,255,0.07)',
  children,
  style,
}) => {
  const r = (size - stroke) / 2
  const circ = 2 * Math.PI * r
  const filled = circ * Math.min(Math.max(progress, 0), 1)

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        style={{ position: 'absolute', transform: 'rotate(-90deg)' }}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${filled} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        {children}
      </div>
    </div>
  )
}
