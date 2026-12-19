import { describe, expect, it } from 'vitest';
import { createReviewItems, dueDateFrom, getDueReviews, makeDailyTasks, makePlan, type LocalState, type Preferences, type Session } from './domain';
import { eraseState, exportState, isLocalState, readState, writeState } from './storage';

const preferences: Preferences = { stage: 'baru', minutesPerSession: 15, daysPerWeek: [1, 3, 5], goal: 'Rutinitas kecil', consentLocal: true };

describe('learning planner', () => {
  it('builds a transparent plan from selected practice days', () => {
    const plan = makePlan(preferences, new Date('2026-12-19T04:00:00.000Z'));
    expect(plan.weeklyTarget).toBe(3);
    expect(plan.active).toBe(true);
    expect(makeDailyTasks(preferences, new Date('2026-12-19T04:00:00.000Z'))).toHaveLength(3);
  });
  it('spaces follow-up cards by the declared experimental intervals', () => {
    const session: Session = { id: 's-1', completedAt: '2026-12-19T10:00:00.000Z', kind: 'baru', minutes: 15, note: '', title: 'Latihan mandiri · 19 Des' };
    const cards = createReviewItems(session);
    expect(cards.map(card => card.dueAt)).toEqual([1, 3, 7].map(day => dueDateFrom(new Date(session.completedAt), day)));
    expect(getDueReviews(cards, new Date('2026-12-20T13:00:00.000Z'))).toHaveLength(1);
    expect(getDueReviews(cards, new Date('2026-12-19T23:59:00.000Z'))).toHaveLength(0);
  });
});

describe('local demo data boundary', () => {
  it('validates and restores local state; rejects malformed versions', () => {
    const state = readState(undefined);
    expect(isLocalState(state)).toBe(true);
    expect(isLocalState({ ...state, schema: 99 })).toBe(false);
  });
  it('exports data without making a network request and erases local state', () => {
    const memory = new Map<string, string>();
    const storage = {
      getItem: (key: string) => memory.get(key) ?? null,
      setItem: (key: string, value: string) => { memory.set(key, value); },
      removeItem: (key: string) => { memory.delete(key); },
    } as unknown as Storage;
    const state: LocalState = { ...readState(undefined), preferences, plan: makePlan(preferences) };
    expect(writeState(state, storage)).toBe(true);
    expect(readState(storage).plan?.weeklyTarget).toBe(3);
    expect(exportState(state)).toContain('AVENQARA local demo');
    expect(eraseState(storage)).toBe(true);
    expect(readState(storage).plan).toBeNull();
  });
});
