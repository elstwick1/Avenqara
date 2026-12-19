import { describe, expect, it } from 'vitest'
import {
  addDays,
  describeCadence,
  diffDays,
  initialReviewDue,
  isDue,
  isValidDateString,
  lapseMessage,
  nextPlannedDay,
  nextReviewDue,
  sanitizeNote,
  toDateString,
  weekStart,
  weeklyBuckets,
} from '../src/shared/domain'

describe('date helpers (UTC calendar days)', () => {
  it('formats and validates YYYY-MM-DD', () => {
    expect(toDateString(new Date('2026-12-19T23:59:59.000Z'))).toBe('2026-12-19')
    expect(isValidDateString('2026-12-19')).toBe(true)
    expect(isValidDateString('2026-02-30')).toBe(false)
    expect(isValidDateString('19-12-2026')).toBe(false)
    expect(isValidDateString(20261219)).toBe(false)
  })

  it('adds days across month and year boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28')
    expect(diffDays('2026-12-19', '2026-12-26')).toBe(7)
  })

  it('computes Monday-based week starts', () => {
    // 2026-12-19 is a Saturday → Monday is 2026-12-14
    expect(weekStart('2026-12-19')).toBe('2026-12-14')
    expect(weekStart('2026-12-14')).toBe('2026-12-14')
    expect(weekStart('2026-12-20')).toBe('2026-12-14') // Sunday belongs to the same week
  })
})

describe('planning', () => {
  it('finds the next planned day including today', () => {
    // 2026-12-19 = Saturday (day 6)
    expect(nextPlannedDay([1, 3, 5], '2026-12-19')).toBe('2026-12-21') // Monday
    expect(nextPlannedDay([6], '2026-12-19')).toBe('2026-12-19')
    expect(nextPlannedDay([], '2026-12-19')).toBeNull()
  })

  it('describes cadence in a transparent way', () => {
    const text = describeCadence([1, 3, 5], 15)
    expect(text).toContain('3 hari per minggu')
    expect(text).toContain('15 menit')
    expect(text).toContain('45 menit/minggu')
  })
})

describe('review cadence (experimental, transparent)', () => {
  it('schedules the first review at the first interval', () => {
    expect(initialReviewDue([1, 3, 7, 14], '2026-12-19')).toEqual({ dueDate: '2026-12-20', intervalDays: 1 })
  })

  it('advances through intervals and repeats the last one', () => {
    const intervals = [1, 3, 7, 14]
    // new card created at level 0 with interval 1 → completed at level 0 → next is level 1, interval 3
    expect(nextReviewDue(0, intervals, '2026-12-20')).toEqual({ dueDate: '2026-12-23', intervalDays: 3, nextLevel: 1 })
    expect(nextReviewDue(1, intervals, '2026-12-23')).toEqual({ dueDate: '2026-12-30', intervalDays: 7, nextLevel: 2 })
    expect(nextReviewDue(2, intervals, '2026-12-30')).toEqual({ dueDate: '2027-01-13', intervalDays: 14, nextLevel: 3 })
    // final interval repeats for higher levels
    expect(nextReviewDue(3, intervals, '2027-01-13')).toEqual({ dueDate: '2027-01-27', intervalDays: 14, nextLevel: 4 })
    expect(nextReviewDue(9, intervals, '2027-01-27').intervalDays).toBe(14)
  })

  it('falls back to default intervals when the list is empty', () => {
    expect(nextReviewDue(0, [], '2026-12-19').intervalDays).toBe(3)
  })

  it('treats due dates on or before today as due', () => {
    expect(isDue('2026-12-19', '2026-12-19')).toBe(true)
    expect(isDue('2026-12-18', '2026-12-19')).toBe(true)
    expect(isDue('2026-12-20', '2026-12-19')).toBe(false)
  })
})

describe('weekly buckets', () => {
  it('counts sessions per week and ignores dates outside the window', () => {
    const buckets = weeklyBuckets(['2026-12-19', '2026-12-14', '2026-12-16', '2026-01-01'], '2026-12-19', 4)
    expect(buckets).toHaveLength(4)
    expect(buckets[buckets.length - 1].weekStart).toBe('2026-12-14')
    expect(buckets[buckets.length - 1].sessions).toBe(3)
    expect(buckets.reduce((n, b) => n + b.sessions, 0)).toBe(3)
  })
})

describe('notes and messages', () => {
  it('normalizes notes and enforces the length limit', () => {
    expect(sanitizeNote('  hello   world \n ')).toBe('hello world')
    expect(sanitizeNote('x'.repeat(500)).length).toBe(280)
    expect(sanitizeNote(undefined)).toBe('')
    expect(sanitizeNote(123 as unknown)).toBe('')
  })

  it('never uses guilt or shame language after a lapse', () => {
    for (const d of [null, 0, 1, 4, 40]) {
      const msg = lapseMessage(d)
      expect(msg.length).toBeGreaterThan(10)
      expect(msg.toLowerCase()).not.toMatch(/gagal|malas|dosa|hukuman|menyesal/)
    }
  })
})
