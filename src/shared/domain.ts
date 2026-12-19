// Pure, deterministic domain logic shared by the API and the client.
// No religious content or rulings are computed here — only planning and scheduling arithmetic.

export const ALLOWED_INTERVALS = [1, 2, 3, 5, 7, 10, 14, 21, 30] as const
export const DEFAULT_INTERVALS = [1, 3, 7, 14]
export const MAX_INTERVALS = 6
export const MAX_NOTE_LENGTH = 280
export const MAX_UNIT_LABEL = 80

export const DAY_NAMES_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
export const DAY_SHORT_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab']

/** UTC calendar date as YYYY-MM-DD. The product treats a "day" as a UTC date and says so in the UI. */
export function toDateString(d: Date | string): string {
  const date = typeof d === 'string' ? new Date(d) : d
  return date.toISOString().slice(0, 10)
}

export function isValidDateString(s: unknown): s is string {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const d = new Date(`${s}T00:00:00.000Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
}

export function addDays(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00.000Z`)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}

export function dayOfWeek(dateStr: string): number {
  return new Date(`${dateStr}T00:00:00.000Z`).getUTCDay() // 0 = Sunday
}

export function diffDays(from: string, to: string): number {
  const a = Date.parse(`${from}T00:00:00.000Z`)
  const b = Date.parse(`${to}T00:00:00.000Z`)
  return Math.round((b - a) / 86_400_000)
}

/** Monday-based start of week for a YYYY-MM-DD date. */
export function weekStart(dateStr: string): string {
  const dow = dayOfWeek(dateStr)
  const offset = (dow + 6) % 7 // Monday = 0
  return addDays(dateStr, -offset)
}

export function isPlannedDay(daysPerWeek: number[], dateStr: string): boolean {
  return daysPerWeek.includes(dayOfWeek(dateStr))
}

/** Next planned weekday (0..6) starting from dateStr, inclusive. */
export function nextPlannedDay(daysPerWeek: number[], dateStr: string): string | null {
  if (!daysPerWeek.length) return null
  for (let i = 0; i < 8; i++) {
    const candidate = addDays(dateStr, i)
    if (daysPerWeek.includes(dayOfWeek(candidate))) return candidate
  }
  return null
}

/** Transparent schedule explanation for the next plan slot. Never a learning promise. */
export function describeCadence(daysPerWeek: number[], minutesPerSession: number): string {
  const names = [...daysPerWeek].sort((a, b) => ((a + 6) % 7) - ((b + 6) % 7)).map(d => DAY_SHORT_ID[d]).join(', ')
  const total = daysPerWeek.length * minutesPerSession
  return `${daysPerWeek.length} hari per minggu (${names}) · ${minutesPerSession} menit per sesi · total ${total} menit/minggu`
}

/**
 * Experimental default review cadence.
 * A new card is created at level 0 with interval intervals[0].
 * Completing a card at `currentLevel` advances to nextLevel = currentLevel + 1 and schedules the
 * next review at today + intervals[min(nextLevel, last)]. The final interval then repeats.
 * This is a transparent product default, not a validated learning method.
 */
export function nextReviewDue(currentLevel: number, intervals: number[], today: string): { dueDate: string; intervalDays: number; nextLevel: number } {
  const list = intervals.length ? intervals : DEFAULT_INTERVALS
  const nextLevel = currentLevel + 1
  const interval = list[Math.min(nextLevel, list.length - 1)]
  return { dueDate: addDays(today, interval), intervalDays: interval, nextLevel }
}

export function initialReviewDue(intervals: number[], today: string): { dueDate: string; intervalDays: number } {
  const list = intervals.length ? intervals : DEFAULT_INTERVALS
  const interval = list[0]
  return { dueDate: addDays(today, interval), intervalDays: interval }
}

export function sanitizeNote(raw: unknown): string {
  if (typeof raw !== 'string') return ''
  return raw.replace(/\s+/g, ' ').trim().slice(0, MAX_NOTE_LENGTH)
}

export function isDue(dueDate: string, today: string): boolean {
  return dueDate <= today
}

/** Build last N week buckets (oldest first) with session counts keyed by week start. */
export function weeklyBuckets(sessionDates: string[], today: string, weeks = 8): { weekStart: string; sessions: number }[] {
  const buckets: { weekStart: string; sessions: number }[] = []
  const currentStart = weekStart(today)
  for (let i = weeks - 1; i >= 0; i--) {
    buckets.push({ weekStart: addDays(currentStart, -7 * i), sessions: 0 })
  }
  const index = new Map(buckets.map((b, i) => [b.weekStart, i]))
  for (const d of sessionDates) {
    const idx = index.get(weekStart(d))
    if (idx !== undefined) buckets[idx].sessions += 1
  }
  return buckets
}

/** Returns a forgiving message after a lapse. Never guilt or shame. */
export function lapseMessage(daysSinceLast: number | null): string {
  if (daysSinceLast === null) return 'Belum ada sesi tercatat. Satu langkah kecil sudah cukup untuk memulai.'
  if (daysSinceLast <= 1) return 'Ritme terjaga. Lanjutkan dengan tenang.'
  if (daysSinceLast <= 6) return 'Ada jeda beberapa hari. Riwayatmu tetap tersimpan — mulai lagi dari langkah yang paling ringan.'
  return 'Sudah cukup lama sejak sesi terakhir. Tidak ada penalti: sesuaikan ritme atau mulai kembali dengan satu langkah kecil.'
}
