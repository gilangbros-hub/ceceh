import { getAge } from '../../core/age';
import type { TimelineEntry } from '../../components/career/timeline';
import { END as PHASE4_END } from '../phase4/timeline';

// Dates per docs/phase-5/02-state-machine.md. Day-precision dates in A and the B birth/JobStreet dates are facts.

/** Babak A: runs through planSteps, so levelUp-27 lands before a1. */
export const timelineA: TimelineEntry[] = [
  { id: 'p5_0', date: '2025-12-15', precision: 'month' },
  // Mitsui offer: January 2026, after the birthday. Day precision keeps validateTimeline happy, label hides the day.
  { id: 'a1', date: '2026-01-19', precision: 'day', label: 'Jan 2026' },
  { id: 'a2', date: '2026-04-10', precision: 'month' },
  { id: 'a3', date: '2026-10-22', precision: 'day' },
];
export const START_AGE = getAge(PHASE4_END.date);

/** Babak B: flashback. Never through planSteps (no level-up per childhood year). */
export const timelineB: TimelineEntry[] = [
  { id: 'b1', date: '1999-01-05', precision: 'day' },
  { id: 'b2', date: '2005-07-18', precision: 'month' },
  { id: 'b3', date: '2018-09-10', precision: 'month' },
  { id: 'b4', date: '2020-07-15', precision: 'month', label: 'Jul 2020 – 2021' },
  { id: 'b5', date: '2021-08-10', precision: 'month' },
  { id: 'circle', date: '2021-10-05', precision: 'day' },
];

/** Yearbook pages move the HUD date. */
export const SCHOOL: Record<string, TimelineEntry> = {
  sd: { id: 'b2', date: '2005-07-18', precision: 'month' },
  smp: { id: 'b2', date: '2011-07-18', precision: 'month' },
  sma: { id: 'b2', date: '2014-07-14', precision: 'month' },
};

/** Birthday. */
export const TODAY: TimelineEntry = { id: 'c1', date: '2027-01-05', precision: 'day' };

export const CHAPTER_N: Record<string, number> = { a1: 1, a2: 2, a3: 3, b1: 4, b2: 5, b3: 6, b4: 7, b5: 8 };
