import React from 'react'
import type { SyncStatus } from '@/store/authStore'

type DotStatus = SyncStatus | 'offline'

const COLOR_MAP: Record<DotStatus, string> = {
  idle: 'var(--text-dim)',
  syncing: 'var(--accent-yellow)',
  synced: 'var(--accent-green)',
  error: 'var(--accent-red)',
  offline: 'var(--text-dim)',
}

export const SyncStatusDot: React.FC<{ status: DotStatus }> = ({ status }) => (
  <span
    className={status === 'syncing' ? 'animate-pulse' : undefined}
    style={{
      display: 'inline-block',
      width: 7,
      height: 7,
      borderRadius: '50%',
      flexShrink: 0,
      background: COLOR_MAP[status],
      boxShadow: status === 'synced' ? '0 0 6px rgba(0,210,106,0.6)' : undefined,
    }}
  />
)
