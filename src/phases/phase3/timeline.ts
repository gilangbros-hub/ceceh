import { getAge } from '../../core/age';
import type { TimelineEntry } from '../../components/career/timeline';

// Dates per docs/phase-3/01-beat-sheet.md. Facts: BAF Dec 2022, first chat Fri 24 May 2024, jadian Sun 2 Jun 2024.
// Chapter months and the phone-call night are invented with Gilang's OK.
export const timeline: TimelineEntry[] = [
  { id: 'ch1', date: '2022-12-12', precision: 'month' },
  { id: 'ch2', date: '2023-06-15', precision: 'month' },
  { id: 'ch3', date: '2023-08-18', precision: 'month' },
  { id: 'ch4', date: '2023-11-22', precision: 'month' },
  { id: 'ch5', date: '2024-05-24', precision: 'day' },
  { id: 'nineDays', date: '2024-05-27', precision: 'day' },
];

/** Leaves BCA Finance in Phase 2. Age carried in from there. */
export const START_AGE = getAge('2022-12-01');

/** Jadian. The Risk Register is dated this day. */
export const END: TimelineEntry = { id: 'register', date: '2024-06-02', precision: 'day' };

/** Entry screen (JobStreet) date. */
export const START: TimelineEntry = { id: 'jobstreet', date: '2022-12-01', precision: 'month' };
