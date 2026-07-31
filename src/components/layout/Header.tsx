import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Settings, RefreshCw } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { SyncStatusDot } from '@/components/sync/SyncStatusDot'
import logoSrc from '@/assets/TrackStar_Logo.png'

export const Header: React.FC = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { configured, user, syncStatus, syncNow } = useAuthStore()

  const dotStatus = !configured ? 'offline' : !user ? 'idle' : syncStatus
  const syncLabel =
    !configured      ? 'Set up sync'   :
    !user            ? 'Sign in'        :
    syncStatus === 'syncing' ? 'Syncing…' :
    syncStatus === 'error'   ? 'Error'    : 'Synced'

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 'var(--header-height)',
        padding: '0 18px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(13,17,23,0.95)',
        backdropFilter: 'blur(12px)',
        flexShrink: 0,
        zIndex: 10,
        gap: 10,
      }}
    >
      {/* Logo */}
      <button
        onClick={() => navigate('/')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 9,
          flexShrink: 0,
        }}
      >
        <img
          src={logoSrc}
          alt="TrackStar"
          style={{ width: 30, height: 30, objectFit: 'contain' }}
        />
        <span
          style={{
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '-0.01em',
            background: 'linear-gradient(135deg, #00d4c8, #00d26a)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontFamily: 'var(--font-sans)',
          }}
        >
          TrackStar
        </span>
      </button>

      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
        {/* Sync pill */}
        <button
          onClick={() => user ? syncNow() : navigate('/auth')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 11px',
            borderRadius: 'var(--radius-full)',
            border: `1px solid ${
              syncStatus === 'error'  ? 'var(--accent-red)'          :
              user && syncStatus === 'synced' ? 'var(--accent-green-border)' :
              'var(--border-default)'
            }`,
            background:
              syncStatus === 'error'  ? 'var(--accent-red-dim)'   :
              user && syncStatus === 'synced' ? 'var(--accent-green-dim)' :
              'rgba(255,255,255,0.03)',
            color:
              syncStatus === 'error'  ? 'var(--accent-red)'   :
              user && syncStatus === 'synced' ? 'var(--accent-green)' :
              'var(--text-muted)',
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--font-sans)',
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
        >
          <SyncStatusDot status={dotStatus} />
          {syncLabel}
          {user && syncStatus === 'idle' && <RefreshCw size={11} />}
        </button>

        {/* Settings icon button */}
        <button
          onClick={() => navigate('/settings')}
          style={{
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 8,
            background: pathname === '/settings' ? 'var(--accent-green-dim)' : 'transparent',
            border: `1px solid ${pathname === '/settings' ? 'var(--accent-green-border)' : 'var(--border-default)'}`,
            color: pathname === '/settings' ? 'var(--accent-green)' : 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'all 0.15s',
          }}
        >
          <Settings size={15} />
        </button>
      </div>
    </header>
  )
}
