import React from 'react'

interface MobileShellProps {
  children: React.ReactNode
}

export const MobileShell: React.FC<MobileShellProps> = ({ children }) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100dvh',
      width: '100%',
      background: 'var(--bg-base)',
      overflow: 'hidden',
      position: 'relative',
    }}
  >
    {children}
  </div>
)
