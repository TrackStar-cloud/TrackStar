import { supabase } from './supabase'
import { SYNC_STORE_KEYS, type SyncStoreKey, collectStoreData, applyStoreData } from './syncData'
import type { RealtimeChannel } from '@supabase/supabase-js'
import { useHabitStore } from '@/store/habitStore'
import { useWorkoutStore } from '@/store/workoutStore'
import { useCalorieStore } from '@/store/calorieStore'
import { useGoalStore } from '@/store/goalStore'
import { useUIStore } from '@/store/uiStore'

const TABLE = 'user_sync_data'
const META_KEY = 'trackstar-sync-meta'

/**
 * Sync strategy: last-write-wins, per store (not per-record). Each store key
 * has one row in the cloud with a `data` blob + `updated_at`. We keep a local
 * map of "the updated_at we last saw/sent for this key" so we can tell, on
 * pull, whether the cloud copy or the local copy is newer — and on every
 * local change, debounce-push the new blob up.
 *
 * This is intentionally simple: it's a great fit for "use it on your phone,
 * then later on your laptop" — not for editing the same store on two
 * devices in the same second. Good enough for a personal tracker.
 */

type SyncMeta = Partial<Record<SyncStoreKey, string>>

function loadMeta(): SyncMeta {
  try {
    return JSON.parse(localStorage.getItem(META_KEY) || '{}')
  } catch {
    return {}
  }
}

function saveMeta(meta: SyncMeta) {
  localStorage.setItem(META_KEY, JSON.stringify(meta))
}

function getMetaTimestamp(key: SyncStoreKey): string | null {
  return loadMeta()[key] ?? null
}

function setMetaTimestamp(key: SyncStoreKey, iso: string) {
  const meta = loadMeta()
  meta[key] = iso
  saveMeta(meta)
}

// Guard so that applying a remote update doesn't immediately trigger our own
// store-subscription listener and bounce the same data straight back up.
let applyingRemote = false

function applyRemote(key: SyncStoreKey, data: any, updatedAt: string) {
  applyingRemote = true
  try {
    applyStoreData(key, data)
    setMetaTimestamp(key, updatedAt)
  } finally {
    applyingRemote = false
  }
}

export async function pushStore(key: SyncStoreKey, userId: string): Promise<void> {
  if (!supabase) return
  const data = collectStoreData(key)
  const now = new Date().toISOString()
  const { error } = await supabase
    .from(TABLE)
    .upsert({ user_id: userId, store_key: key, data, updated_at: now }, { onConflict: 'user_id,store_key' })
  if (error) throw error
  setMetaTimestamp(key, now)
}

/**
 * Reconciles every store against the cloud: pulls + applies whichever side
 * is newer, key by key. Safe to call repeatedly (e.g. a manual "Sync now").
 */
export async function syncAll(userId: string): Promise<void> {
  if (!supabase) return

  const { data: rows, error } = await supabase
    .from(TABLE)
    .select('store_key, data, updated_at')
    .eq('user_id', userId)

  if (error) throw error

  for (const key of SYNC_STORE_KEYS) {
    const row = rows?.find((r) => r.store_key === key)
    const localTs = getMetaTimestamp(key)

    if (row && (!localTs || new Date(row.updated_at) > new Date(localTs))) {
      // Cloud is newer (or this is our first time syncing this key) — pull it down.
      applyRemote(key, row.data, row.updated_at)
    } else {
      // Local is newer, or there's no cloud row yet — push local up.
      await pushStore(key, userId)
    }
  }
}

// ── Auto-sync: debounced push on local change + realtime pull from other devices ──

const debounceTimers: Partial<Record<SyncStoreKey, ReturnType<typeof setTimeout>>> = {}
let storeUnsubscribers: Array<() => void> = []
let realtimeChannel: RealtimeChannel | null = null

function schedulePush(key: SyncStoreKey, userId: string) {
  if (applyingRemote) return // this change came FROM the cloud, don't echo it back
  if (debounceTimers[key]) clearTimeout(debounceTimers[key])
  debounceTimers[key] = setTimeout(() => {
    pushStore(key, userId).catch((err) => console.error(`[cloudSync] push "${key}" failed`, err))
  }, 1200)
}

function subscribeRealtime(userId: string) {
  if (!supabase) return
  realtimeChannel = supabase
    .channel(`sync-${userId}`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: TABLE, filter: `user_id=eq.${userId}` },
      (payload) => {
        const row = (payload.new ?? null) as { store_key: SyncStoreKey; data: any; updated_at: string } | null
        if (!row) return
        const localTs = getMetaTimestamp(row.store_key)
        if (!localTs || new Date(row.updated_at) > new Date(localTs)) {
          applyRemote(row.store_key, row.data, row.updated_at)
        }
      }
    )
    .subscribe()
}

/** Call once after sign-in: pushes local changes automatically + listens for changes from other devices. */
export function startAutoSync(userId: string) {
  stopAutoSync()
  storeUnsubscribers = [
    useHabitStore.subscribe(() => schedulePush('habits', userId)),
    useWorkoutStore.subscribe(() => schedulePush('workouts', userId)),
    useCalorieStore.subscribe(() => schedulePush('calories', userId)),
    useGoalStore.subscribe(() => schedulePush('goals', userId)),
    useUIStore.subscribe(() => schedulePush('profile', userId)),
  ]
  subscribeRealtime(userId)
}

/** Call on sign-out: stops pushing/listening so a signed-out session never leaks writes. */
export function stopAutoSync() {
  storeUnsubscribers.forEach((unsub) => unsub())
  storeUnsubscribers = []
  Object.values(debounceTimers).forEach((t) => t && clearTimeout(t))
  if (realtimeChannel && supabase) {
    supabase.removeChannel(realtimeChannel)
    realtimeChannel = null
  }
}
