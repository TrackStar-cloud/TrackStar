import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

/**
 * Cloud Sync is entirely optional. If the env vars aren't set, TrackStar
 * just runs offline-only (the same as before this feature existed) — no
 * crashes, no network calls, no prompts beyond a quiet note in Settings.
 */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        storageKey: 'trackstar-auth',
      },
    })
  : null
