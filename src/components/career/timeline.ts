import { birthdayAt, formatDate, getAge, parseYmd, type Precision } from '../../core/age';

// A phase's story is a list of dated entries. Age, the HUD date and level-ups are all derived from it.

export interface TimelineEntry {
  id: string;
  /** In-game date, 'YYYY-MM-DD'. With precision 'month' the day is only used for age maths. */
  date: string;
  precision: Precision;
  /** Overrides the generated HUD label, e.g. 'Akhir Des 2021'. */
  label?: string;
}

export type Step = { kind: 'chapter'; id: string; entry: TimelineEntry } | { kind: 'levelUp'; id: string; age: number; entry: TimelineEntry };

export const levelUpId = (age: number) => `levelUp-${age}`;

export function dateLabel(e: TimelineEntry): string {
  return e.label ?? formatDate(e.date, e.precision);
}

/**
 * Chapters in order, with a level-up inserted before the first chapter past each birthday.
 * startAge = age at the end of the previous phase, so a birthday between phases lands here.
 */
export function planSteps(entries: TimelineEntry[], startAge: number): Step[] {
  const steps: Step[] = [];
  let age = startAge;
  for (const entry of entries) {
    const target = getAge(entry.date);
    while (age < target) {
      age += 1;
      steps.push({ kind: 'levelUp', id: levelUpId(age), age, entry: { id: levelUpId(age), date: birthdayAt(age), precision: 'day' } });
    }
    steps.push({ kind: 'chapter', id: entry.id, entry });
  }
  return steps;
}

/** Problems with a timeline. Empty = fine. Run in unit tests, not on the phone. */
export function validateTimeline(entries: TimelineEntry[]): string[] {
  const errors: string[] = [];
  entries.forEach((e, i) => {
    try {
      parseYmd(e.date);
    } catch {
      errors.push(`${e.id}: bad date ${e.date}`);
      return;
    }
    if (i > 0 && e.date <= entries[i - 1].date) errors.push(`${e.id}: not after ${entries[i - 1].id}`);
    // "Jan 2022" could mean 22 or 23: a month-precision date in January is ambiguous.
    if (e.precision === 'month' && parseYmd(e.date).m === 1) errors.push(`${e.id}: month-only date in January is ambiguous`);
  });
  return errors;
}
