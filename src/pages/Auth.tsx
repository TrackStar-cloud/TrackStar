import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LogIn, UserPlus, ArrowRight, Cloud } from 'lucide-react'
import { useAuthStore } from '@/store/authStore'
import { NeonButton } from '@/components/shared/NeonButton'
import logoSrc from '@/assets/TrackStar_Logo.png'

type Mode = 'signIn' | 'signUp'

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: 10,
  padding: '12px 14px',
  color: '#e6edf3',
  fontFamily: 'Space Grotesk, sans-serif',
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.15s, background 0.15s',
  boxSizing: 'border-box',
}

export default function Auth() {
  const navigate = useNavigate()
  const { configured, signUp, signIn, authLoading, authError, clearAuthError } = useAuthStore()

  const [mode, setMode] = useState<Mode>('signUp')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [signedUpNotice, setSignedUpNotice] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim() || !password) return
    if (mode === 'signUp') {
      const ok = await signUp(email.trim(), password, rememberMe)
      if (ok) setSignedUpNotice(true)
    } else {
      const ok = await signIn(email.trim(), password, rememberMe)
      if (ok) navigate('/')
    }
  }

  function switchMode(next: Mode) {
    setMode(next)
    setSignedUpNotice(false)
    clearAuthError()
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0d1117',
        padding: '24px 20px',
        fontFamily: 'Space Grotesk, sans-serif',
      }}
    >
      <div style={{ width: '100%', maxWidth: 400 }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <img
            src={logoSrc}
            alt="TrackStar"
            style={{ width: 72, height: 72, objectFit: 'contain', marginBottom: 14 }}
          />
          <h1
            style={{
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #00d4c8, #00d26a)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: 6,
            }}
          >
            TrackStar
          </h1>
          <p style={{ fontSize: 13, color: '#7d8590', lineHeight: 1.5 }}>
            {configured
              ? 'Create an account to sync your progress across all your devices.'
              : 'Your fitness tracker for habits, workouts, and nutrition.'}
          </p>
        </div>

        {/* Card */}
        <div
          style={{
            background: '#161b22',
            border: '1px solid #30363d',
            borderRadius: 16,
            overflow: 'hidden',
          }}
        >
          {configured ? (
            <>
              {/* Tab switcher */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  borderBottom: '1px solid #21262d',
                }}
              >
                {(['signUp', 'signIn'] as Mode[]).map((m) => (
                  <button
                    key={m}
                    onClick={() => switchMode(m)}
                    style={{
                      padding: '14px',
                      background: mode === m ? 'rgba(0,210,106,0.08)' : 'transparent',
                      border: 'none',
                      borderBottom: mode === m ? '2px solid #00d26a' : '2px solid transparent',
                      color: mode === m ? '#00d26a' : '#7d8590',
                      fontSize: 13,
                      fontWeight: 700,
                      fontFamily: 'Space Grotesk, sans-serif',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 7,
                      transition: 'all 0.15s',
                    }}
                  >
                    {m === 'signUp'
                      ? <><UserPlus size={14} /> Create Account</>
                      : <><LogIn size={14} /> Log In</>
                    }
                  </button>
                ))}
              </div>

              <div style={{ padding: '24px' }}>
                {signedUpNotice ? (
                  <div
                    style={{
                      padding: '14px',
                      background: 'rgba(0,210,106,0.08)',
                      border: '1px solid rgba(0,210,106,0.25)',
                      borderRadius: 10,
                      fontSize: 13,
                      color: '#4ade80',
                      lineHeight: 1.6,
                    }}
                  >
                    Account created! Check your email to confirm, then log in.
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#7d8590', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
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
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00d26a'
                          e.currentTarget.style.background = 'rgba(0,210,106,0.04)'
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                          e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: '#7d8590', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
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
                        onFocus={(e) => {
                          e.currentTarget.style.borderColor = '#00d26a'
                          e.currentTarget.style.background = 'rgba(0,210,106,0.04)'
                        }}
                        onBlur={(e) => {
                          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                          e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                        }}
                      />
                    </div>

                    {/* Remember me */}
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        cursor: 'pointer',
                        userSelect: 'none',
                      }}
                    >
                      <div
                        onClick={() => setRememberMe((v) => !v)}
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 5,
                          border: `2px solid ${rememberMe ? '#00d26a' : '#484f58'}`,
                          background: rememberMe ? '#00d26a' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          transition: 'all 0.15s',
                        }}
                      >
                        {rememberMe && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 6.5L9 1" stroke="#0d1117" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </div>
                      <span style={{ fontSize: 13, color: '#b1bac4' }}>Remember me</span>
                    </label>

                    {authError && (
                      <p style={{ fontSize: 12, color: '#f85149', margin: 0 }}>{authError}</p>
                    )}

                    <button
                      type="submit"
                      disabled={authLoading}
                      style={{
                        width: '100%',
                        padding: '12px',
                        background: authLoading ? 'rgba(0,210,106,0.4)' : 'linear-gradient(135deg, #00d4c8, #00d26a)',
                        border: 'none',
                        borderRadius: 10,
                        color: '#0d1117',
                        fontSize: 14,
                        fontWeight: 700,
                        fontFamily: 'Space Grotesk, sans-serif',
                        cursor: authLoading ? 'not-allowed' : 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 8,
                        transition: 'opacity 0.15s',
                      }}
                    >
                      {authLoading ? 'Please wait…' : mode === 'signUp' ? 'Create Account' : 'Log In'}
                    </button>
                  </form>
                )}
              </div>
            </>
          ) : (
            <div style={{ padding: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(88,166,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Cloud size={18} color="#58a6ff" />
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700 }}>Cloud Sync not configured</div>
                  <div style={{ fontSize: 12, color: '#7d8590' }}>App works fully offline</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: '#7d8590', lineHeight: 1.6 }}>
                To enable cloud sync, follow the <strong style={{ color: '#b1bac4' }}>SYNC_SETUP.md</strong> guide in your project folder and add your Supabase keys.
              </p>
            </div>
          )}
        </div>

        {/* Skip */}
        <button
          onClick={() => navigate('/')}
          style={{
            marginTop: 20,
            width: '100%',
            background: 'none',
            border: 'none',
            color: '#484f58',
            fontSize: 13,
            fontFamily: 'Space Grotesk, sans-serif',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '10px',
            borderRadius: 8,
            transition: 'color 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#7d8590')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#484f58')}
        >
          Skip for now — use offline
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  )
}
