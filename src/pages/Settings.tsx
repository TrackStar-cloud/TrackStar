import React, { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Download, Archive, Upload, Trash2, Shield, Smartphone, Cloud, LogIn } from 'lucide-react'
import { useUIStore }     from '@/store/uiStore'
import { useHabitStore }  from '@/store/habitStore'
import { useCalorieStore } from '@/store/calorieStore'
import { useGoalStore }   from '@/store/goalStore'
import { useWorkoutStore } from '@/store/workoutStore'
import { useAuthStore }   from '@/store/authStore'
import { ProfileCard, SettingsSection, SettingsItem } from '@/components/settings/ProfileCard'
import { Toggle } from '@/components/shared/GlowBackground'
import { NeonButton } from '@/components/shared/NeonButton'
import { CloudSyncCard } from '@/components/sync/CloudSyncCard'
import { InstallAppCard } from '@/components/install/InstallAppCard'
import { exportBackupJSON, exportCaloriesCSV, readBackupFile, applyBackup, BackupImportError } from '@/lib/backup'

export default function Settings() {
  const navigate     = useNavigate()
  const { profile, setProfile, resetAll } = useUIStore()
  const setCalorieGoal = useCalorieStore((s) => s.setCalorieGoal)
  const calorieGoal    = useCalorieStore((s) => s.calorieGoal)
  const setHabits      = useHabitStore((s) => s.setHabits)
  const { user }       = useAuthStore()

  const [name, setName]                 = useState(profile.name)
  const [showLeaderboard, setShowLeaderboard] = useState(profile.showOnLeaderboard)
  const [goal, setGoal]                 = useState(calorieGoal)
  const [saved, setSaved]               = useState(false)
  const [showConfirm, setShowConfirm]   = useState(false)
  const fileInputRef                    = useRef<HTMLInputElement>(null)
  const [pendingBackup, setPendingBackup] = useState<Awaited<ReturnType<typeof readBackupFile>> | null>(null)
  const [backupError, setBackupError]   = useState<string | null>(null)

  function handleSave() {
    const initials = name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('') || '??'
    setProfile({ name, initials, showOnLeaderboard: showLeaderboard, calorieGoal: goal })
    setCalorieGoal(goal)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  function handleReset() {
    setHabits([])
    resetAll()
    navigate('/')
  }

  async function handleBackupFilePicked(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBackupError(null)
    try {
      const backup = await readBackupFile(file)
      setPendingBackup(backup)
    } catch (err) {
      setBackupError(err instanceof BackupImportError ? err.message : 'Could not read that file.')
    }
  }

  function confirmRestore() {
    if (!pendingBackup) return
    applyBackup(pendingBackup)
    setPendingBackup(null)
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', background: 'var(--bg-input)', border: '1px solid var(--border-default)',
    borderRadius: 8, padding: '9px 12px', color: 'var(--text-primary)',
    fontFamily: 'var(--font-sans)', fontSize: 14, outline: 'none',
    transition: 'border-color 0.15s', boxSizing: 'border-box',
  }
  const labelStyle: React.CSSProperties = {
    display: 'block', fontSize: 11, color: 'var(--text-muted)', fontWeight: 700,
    textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6,
  }

  return (
    <div className="page-enter" style={{ padding: '24px var(--page-padding) 40px', maxWidth: 600, margin: '0 auto' }}>

      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, letterSpacing: '-0.02em' }}>Settings</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 3 }}>Manage your profile and preferences</p>
      </div>

      {/* Profile */}
      <SettingsSection title="Profile">
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <ProfileCard name={profile.name} initials={profile.initials} />
        </div>
        <div style={{ padding: '14px 16px' }}>
          <label style={labelStyle}>Display Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')} />
        </div>
      </SettingsSection>

      {/* Account / Auth */}
      {!user && (
        <SettingsSection title="Account">
          <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 2 }}>Sign in to sync</div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Keep data safe across all your devices</div>
            </div>
            <NeonButton variant="primary" size="sm" onClick={() => navigate('/auth')}>
              <LogIn size={13} style={{ marginRight: 6 }} />
              Sign In
            </NeonButton>
          </div>
        </SettingsSection>
      )}

      {/* Install */}
      <SettingsSection title="Install App">
        <InstallAppCard />
      </SettingsSection>

      {/* Cloud Sync */}
      <SettingsSection title="Cloud Sync">
        <CloudSyncCard />
      </SettingsSection>

      {/* Calorie goal */}
      <SettingsSection title="Calorie Goal">
        <div style={{ padding: '14px 16px' }}>
          <label style={labelStyle}>Daily Calorie Target</label>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <input type="number" value={goal} onChange={(e) => setGoal(parseInt(e.target.value) || 2000)}
              style={{ ...inputStyle, fontFamily: 'var(--font-mono)', fontSize: 18, fontWeight: 700 }}
              onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
              onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')} />
            <span style={{ color: 'var(--text-muted)', fontSize: 13, whiteSpace: 'nowrap' }}>kcal / day</span>
          </div>
        </div>
      </SettingsSection>

      {/* Privacy */}
      <SettingsSection title="Privacy">
        <SettingsItem label="Show on public leaderboard" description="Your scores are visible to all users" control={<Toggle checked={showLeaderboard} onChange={setShowLeaderboard} />} />
      </SettingsSection>

      {/* Backup */}
      <SettingsSection title="Data & Backup">
        <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>Export your calorie log as a CSV file.</p>
          <NeonButton variant="outline" size="sm" onClick={exportCaloriesCSV}>
            <Download size={13} style={{ marginRight: 6 }} /> Download CSV
          </NeonButton>
        </div>
        <div style={{ padding: '14px 16px' }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
            Full backup of all your data — habits, workouts, calories, goals, and profile.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <NeonButton variant="outline" size="sm" onClick={exportBackupJSON}>
              <Archive size={13} style={{ marginRight: 6 }} /> Download Backup
            </NeonButton>
            <NeonButton variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              <Upload size={13} style={{ marginRight: 6 }} /> Restore Backup
            </NeonButton>
            <input ref={fileInputRef} type="file" accept="application/json" onChange={handleBackupFilePicked} style={{ display: 'none' }} />
          </div>
          {backupError && <p style={{ fontSize: 12, color: 'var(--accent-red)', marginTop: 8 }}>{backupError}</p>}
          {pendingBackup && (
            <div style={{ marginTop: 10, padding: '12px', background: 'rgba(240,165,0,0.05)', border: '1px solid rgba(240,165,0,0.3)', borderRadius: 8 }}>
              <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginBottom: 10 }}>
                Replace current data with backup from {new Date(pendingBackup.exportedAt).toLocaleString()}? This can't be undone.
              </p>
              <div style={{ display: 'flex', gap: 8 }}>
                <NeonButton variant="yellow" size="sm" onClick={confirmRestore}>Restore</NeonButton>
                <NeonButton variant="outline" size="sm" onClick={() => setPendingBackup(null)}>Cancel</NeonButton>
              </div>
            </div>
          )}
        </div>
      </SettingsSection>

      {/* Danger */}
      <SettingsSection title="Danger Zone">
        <div style={{ padding: '14px 16px' }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 12 }}>Permanently delete all local data.</p>
          {!showConfirm ? (
            <NeonButton variant="danger" size="sm" onClick={() => setShowConfirm(true)}>
              <Trash2 size={13} style={{ marginRight: 6 }} /> Clear All Data
            </NeonButton>
          ) : (
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <span style={{ fontSize: 13, color: 'var(--accent-red)' }}>This can't be undone.</span>
              <NeonButton variant="danger" size="sm" onClick={handleReset}>Yes, clear everything</NeonButton>
              <NeonButton variant="outline" size="sm" onClick={() => setShowConfirm(false)}>Cancel</NeonButton>
            </div>
          )}
        </div>
      </SettingsSection>

      <NeonButton variant="primary" size="lg" fullWidth onClick={handleSave} style={{ marginTop: 8 }}>
        {saved ? 'Saved!' : 'Save Settings'}
      </NeonButton>
    </div>
  )
}
