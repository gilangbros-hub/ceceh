import { getAge } from '../../core/age';
import type { TimelineEntry } from '../../components/career/timeline';

// Dates per docs/phase-4/01-beat-sheet.md. Day-precision entries are facts from Gilang.
// Ch1 and Ch8 days are invented inside the months he gave. Ch6 has no entry: it is Ch7's opening (same day).
export const timeline: TimelineEntry[] = [
  { id: 'ch1', date: '2024-07-13', precision: 'month' },
  { id: 'ch2', date: '2024-09-07', precision: 'day' },
  { id: 'ch3', date: '2024-09-22', precision: 'day' },
  { id: 'ch4', date: '2024-12-01', precision: 'day' },
  { id: 'ch5', date: '2025-04-05', precision: 'day' },
  { id: 'ch7', date: '2025-05-20', precision: 'day' },
  { id: 'ch8', date: '2025-11-10', precision: 'month' },
  { id: 'ch9', date: '2025-11-29', precision: 'day' },
  { id: 'ch10', date: '2025-12-02', precision: 'day' },
  { id: 'ch11', date: '2025-12-08', precision: 'day' },
];

/** Kreditplus, Jun 2024. */
export const START: TimelineEntry = { id: 'jobstreet', date: '2024-06-03', precision: 'month' };
export const START_AGE = getAge(START.date);

/** First Monday at BNI Finance. The Rapor is dated this day. */
export const END: TimelineEntry = { id: 'rapor', date: '2025-12-08', precision: 'day' };

/** Chapter numbers as shown on title cards: Ch6 lives inside Ch7. */
export const CHAPTER_N: Record<string, number> = { ch1: 1, ch2: 2, ch3: 3, ch4: 4, ch5: 5, ch7: 7, ch8: 8, ch9: 9, ch10: 10, ch11: 11 };

/** Honeymoon dates the HUD walks through during Ch10. */
export const HONEYMOON = { sg: '2025-12-02', my: '2025-12-03', back: '2025-12-06' };
