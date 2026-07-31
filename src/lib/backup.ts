import { SYNC_STORE_KEYS, type SyncStoreKey, collectAllStoreData, applyStoreData } from './syncData'
import { useCalorieStore } from '@/store/calorieStore'

const BACKUP_VERSION = 1

interface BackupFile {
  app: 'trackstar'
  version: number
  exportedAt: string
  data: Record<SyncStoreKey, Record<string, unknown>>
}

function downloadBlob(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** Downloads a single JSON file with every store's data — a full local backup, no account needed. */
export function exportBackupJSON(): void {
  const backup: BackupFile = {
    app: 'trackstar',
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    data: collectAllStoreData(),
  }
  const date = new Date().toISOString().slice(0, 10)
  downloadBlob(`trackstar-backup-${date}.json`, JSON.stringify(backup, null, 2), 'application/json')
}

export class BackupImportError extends Error {}

/** Parses + validates a backup file. Does NOT apply it — call applyBackup() after confirming with the user. */
export async function readBackupFile(file: File): Promise<BackupFile> {
  const text = await file.text()
  let parsed: any
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new BackupImportError('That file isn\u2019t valid JSON.')
  }
  if (parsed?.app !== 'trackstar' || !parsed?.data || typeof parsed.data !== 'object') {
    throw new BackupImportError('That doesn\u2019t look like a TrackStar backup file.')
  }
  return parsed as BackupFile
}

/** Replaces local store data with everything in the backup. This overwrites current local data. */
export function applyBackup(backup: BackupFile): void {
  for (const key of SYNC_STORE_KEYS) {
    if (backup.data[key]) applyStoreData(key, backup.data[key])
  }
}

function csvEscape(value: unknown): string {
  const str = String(value ?? '')
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

/** Downloads a flat CSV of the calorie/food log — the "Download CSV" button in Settings. */
export function exportCaloriesCSV(): void {
  const { entries, weightLog } = useCalorieStore.getState()

  const rows: string[] = []
  rows.push(['Date', 'Meal', 'Food', 'Calories', 'Protein (g)', 'Carbs (g)', 'Fat (g)'].join(','))
  for (const e of [...entries].sort((a, b) => a.dateKey.localeCompare(b.dateKey))) {
    rows.push(
      [e.dateKey, e.meal, csvEscape(e.name), e.calories, e.protein, e.carbs, e.fat].join(',')
    )
  }

  rows.push('')
  rows.push(['Date', 'Weight (kg)'].join(','))
  for (const w of [...weightLog].sort((a, b) => a.dateKey.localeCompare(b.dateKey))) {
    rows.push([w.dateKey, w.weight].join(','))
  }

  const date = new Date().toISOString().slice(0, 10)
  downloadBlob(`trackstar-calories-${date}.csv`, rows.join('\n'), 'text/csv')
}
