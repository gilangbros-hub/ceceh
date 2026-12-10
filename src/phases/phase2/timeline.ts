import { getAge } from '../../core/age';
import type { TimelineEntry } from '../../components/career/timeline';

// Dates per docs/phase-2/01-beat-sheet.md. Facts: Nov 2021 start, Dec 2022 move to BAF. The rest is invented with Gilang's OK.
export const timeline: TimelineEntry[] = [
  { id: 'ch1', date: '2021-11-01', precision: 'month' },
  { id: 'ch2', date: '2021-12-17', precision: 'month' },
  { id: 'ch3', date: '2021-12-30', precision: 'month', label: 'Akhir Des 2021' },
  { id: 'ch4', date: '2022-02-14', precision: 'day' },
  { id: 'ch5', date: '2022-09-24', precision: 'month' },
];

/** Offer accepted in Phase 1. Age carried in from there. */
export const START_AGE = getAge('2021-10-05');

/** Leaves BCA Finance. Shown on the report card; Phase 3 starts from here. */
export const END: TimelineEntry = { id: 'rapor', date: '2022-12-01', precision: 'month' };
