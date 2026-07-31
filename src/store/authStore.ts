import { create } from 'zustand'
import type { User } from '@supabase/supabase-js'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { syncAll, startAutoSync, stopAutoSync } from '@/lib/cloudSync'

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'error'

const REMEMBER_KEY = 'trackstar-remember-me'
const SESSION_KEY  = 'trackstar-session-active'

interface AuthState {
  configured: boolean
  initialized: boolean
  user: User | null
  authLoading: boolean
  authError: string | null
  syncStatus: SyncStatus
  syncError: string | null
  lastSyncedAt: string | null

  init: () => Promise<void>
  signUp: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<boolean>
  signOut: () => Promise<void>
  syncNow: () => Promise<void>
  clearAuthError: () => void
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  configured: isSupabaseConfigured,
  initialized: false,
  user: null,
  authLoading: false,
  authError: null,
  syncStatus: 'idle',
  syncError: null,
  lastSyncedAt: null,

  init: async () => {
    if (!supabase) {
      set({ initialized: true })
      return
    }

    // "Remember me" — if user opted out, sign them out on every fresh app open
    const rememberMe = localStorage.getItem(REMEMBER_KEY)
    const sessionActive = sessionStorage.getItem(SESSION_KEY)
    if (rememberMe === 'false' && !sessionActive) {
      await supabase.auth.signOut()
    }
    sessionStorage.setItem(SESSION_KEY, 'true')

    const { data } = await supabase.auth.getSession()
    const user = data.session?.user ?? null
    set({ user, initialized: true })

    if (user) {
      startAutoSync(user.id)
      get().syncNow()
    }

    supabase.auth.onAuthStateChange((_event, session) => {
      const nextUser = session?.user ?? null
      const prevUserId = get().user?.id
      set({ user: nextUser })
      if (nextUser && nextUser.id !== prevUserId) {
        startAutoSync(nextUser.id)
        get().syncNow()
      } else if (!nextUser) {
        stopAutoSync()
        set({ syncStatus: 'idle', lastSyncedAt: null })
      }
    })
  },

  signUp: async (email, password, rememberMe = true) => {
    if (!supabase) return false
    set({ authLoading: true, authError: null })
    const { error } = await supabase.auth.signUp({ email, password })
    if (!error) {
      if (!rememberMe) localStorage.setItem(REMEMBER_KEY, 'false')
      else localStorage.removeItem(REMEMBER_KEY)
    }
    set({ authLoading: false, authError: error?.message ?? null })
    return !error
  },

  signIn: async (email, password, rememberMe = true) => {
    if (!supabase) return false
    set({ authLoading: true, authError: null })
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (!error) {
      if (!rememberMe) localStorage.setItem(REMEMBER_KEY, 'false')
      else localStorage.removeItem(REMEMBER_KEY)
    }
    set({ authLoading: false, authError: error?.message ?? null })
    return !error
  },

  signOut: async () => {
    if (!supabase) return
    stopAutoSync()
    localStorage.removeItem(REMEMBER_KEY)
    await supabase.auth.signOut()
    set({ user: null, syncStatus: 'idle', syncError: null, lastSyncedAt: null })
  },

  syncNow: async () => {
    const user = get().user
    if (!supabase || !user) return
    set({ syncStatus: 'syncing', syncError: null })
    try {
      await syncAll(user.id)
      set({ syncStatus: 'synced', lastSyncedAt: new Date().toISOString() })
    } catch (err: any) {
      set({ syncStatus: 'error', syncError: err?.message ?? 'Sync failed' })
    }
  },

  clearAuthError: () => set({ authError: null }),
}))
