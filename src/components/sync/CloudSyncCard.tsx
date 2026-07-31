import React, { useState } from 'react'
import { formatDistanceToNow } from 'date-fns'
import { LogIn, UserPlus, RefreshCw, LogOut, Cloud } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { NeonButton } from '@/components/shared/NeonButton'
import { SyncStatusDot } from '@/components/sync/SyncStatusDot'

type Mode = 'signIn' | 'signUp'

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'var(--bg-input)',
  border: '1px solid var(--border-default)',
  borderRadius: 8,
  padding: '9px 12px',
  color: 'var(--text-primary)',
  fontFamily: 'var(--font-sans)',
  fontSize: 13,
  outline: 'none',
  transition: 'border-color 0.15s',
  boxSizing: 'border-box',
}

export const CloudSyncCard: React.FC = () => {
  const {
    configured, user, authLoading, authError,
    syncStatus, syncError, lastSyncedAt,
    signUp, signIn, signOut, syncNow, clearAuthError,
  } = useAuthStore()

  const [mode, setMode]         = useState<Mode>('signIn')
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [signedUpNotice, setSignedUpNotice] = useState(false)

  if (!configured) {
    return (
      <div style={{ padding: '14px 16px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <Cloud size={16} color="var(--text-muted)" style={{ marginTop: 1, flexShrink: 0 }} />
        <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
          Cloud Sync isn't configured. Follow <code style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>SYNC_SETUP.md</code> to connect a free Supabase project.
        </p>
      </div>
    )
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) return
    if (mode === 'signUp') {
      const ok = await signUp(email.trim(), password, rememberMe)
      if (ok) setSignedUpNotice(true)
    } else {
      await signIn(email.trim(), password, rememberMe)
    }
  }

  function switchMode(next: Mode) {
    setMode(next)
    setSignedUpNotice(false)
    clearAuthError()
  }

  if (!user) {
    return (
      <div style={{ padding: '14px 16px' }}>
        {/* Tab switcher */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
          {(['signUp', 'signIn'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '6px 12px',
                borderRadius: 7,
                border: `1px solid ${mode === m ? 'var(--accent-green-border)' : 'var(--border-default)'}`,
                background: mode === m ? 'var(--accent-green-dim)' : 'transparent',
                color: mode === m ? 'var(--accent-green)' : 'var(--text-muted)',
                fontSize: 12,
                fontWeight: 700,
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {m === 'signUp' ? <UserPlus size={13} /> : <LogIn size={13} />}
              {m === 'signUp' ? 'Create Account' : 'Log In'}
            </button>
          ))}
        </div>

        {signedUpNotice ? (
          <p style={{ fontSize: 13, color: 'var(--accent-green-text)', lineHeight: 1.5 }}>
            Account created! Check your email to confirm, then log in here.
          </p>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div>
              <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>
                Email
              </label>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 10, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 5 }}>
                Password
              </label>
              <input
                type="password"
                autoComplete={mode === 'signUp' ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                minLength={6}
                required
                style={inputStyle}
                onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
                onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')}
              />
            </div>

            {/* Remember me */}
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', userSelect: 'none' }}>
              <div
                onClick={() => setRememberMe((v) => !v)}
                style={{
                  width: 16, height: 16,
                  borderRadius: 4,
                  border: `2px solid ${rememberMe ? 'var(--accent-green)' : 'var(--border-muted)'}`,
                  background: rememberMe ? 'var(--accent-green)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0, transition: 'all 0.15s',
                }}
              >
                {rememberMe && (
                  <svg width="9" height="7" viewBox="0 0 9 7" fill="none">
                    <path d="M1 3.5L3 5.5L8 1" stroke="#0d1117" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Remember me</span>
            </label>

            {authError && (
              <p style={{ fontSize: 12, color: 'var(--accent-red)', margin: 0 }}>{authError}</p>
            )}

            <NeonButton type="submit" variant="primary" size="md" fullWidth loading={authLoading}>
              {mode === 'signUp' ? 'Create Account' : 'Log In'}
            </NeonButton>

            <p style={{ fontSize: 11, color: 'var(--text-dim)', lineHeight: 1.5 }}>
              Data stays local until you sign in — this adds backup + multi-device sync on top.
            </p>
          </form>
        )}
      </div>
    )
  }

  const statusLabel =
    syncStatus === 'syncing' ? 'Syncing…' :
    syncStatus === 'error'   ? (syncError ?? 'Sync failed') :
    lastSyncedAt ? `Synced ${formatDistanceToNow(new Date(lastSyncedAt), { addSuffix: true })}` :
    'Not synced yet'

  return (
    <div style={{ padding: '14px 16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <div
          style={{
            width: 36, height: 36,
            borderRadius: 10,
            background: 'var(--accent-green-dim)',
            border: '1px solid var(--accent-green-border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Cloud size={17} color="var(--accent-green)" />
        </div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 600 }}>{user.email}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: syncStatus === 'error' ? 'var(--accent-red)' : 'var(--text-muted)', marginTop: 2 }}>
            <SyncStatusDot status={syncStatus} />
            {statusLabel}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <NeonButton variant="outline" size="sm" onClick={() => syncNow()} loading={syncStatus === 'syncing'}>
          <RefreshCw size={12} style={{ marginRight: 5 }} />
          Sync now
        </NeonButton>
        <NeonButton variant="outline" size="sm" onClick={() => signOut()}>
          <LogOut size={12} style={{ marginRight: 5 }} />
          Sign out
        </NeonButton>
      </div>
    </div>
  )
}
