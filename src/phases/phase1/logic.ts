// Pure Phase 1 logic: saved progress, resume rules and form validation. No DOM, unit-tested.

import { copy } from './copy';

export { AGE_NOW, GAME_DAY } from './facts';

export const ANSWER = { city: 'Bandung', day: 5, month: 1, year: 1999 } as const;

export const CITIES = [
  'Serang', 'Tangerang', 'Jakarta', 'Depok', 'Bogor', 'Bekasi', 'Sukabumi', 'Cimahi', 'Bandung',
  'Sumedang', 'Garut', 'Tasikmalaya', 'Cirebon', 'Semarang', 'Solo', 'Yogyakarta', 'Malang', 'Surabaya',
];

export const YEARS = Array.from({ length: 2010 - 1985 + 1 }, (_, i) => 1985 + i);

export type Milestone = 'start' | 'form' | 'punch' | 'story' | 'jobstreet' | 'offer';
export type Field = 'city' | 'date' | 'year';

export interface Saved {
  milestone: Milestone;
  radenErrorSeen: boolean;
  radenDodges: number;
  wrong: Record<Field, number>;
  dateJokes: number; // rotates the generic wrong-date joke
  jojoTrollSeen: boolean;
  pickedThreeJan: boolean;
  fakeWrongSeen: boolean;
  rejected: string[];
}

export const fresh = (): Saved => ({
  milestone: 'start',
  radenErrorSeen: false,
  radenDodges: 0,
  wrong: { city: 0, date: 0, year: 0 },
  dateJokes: 0,
  jojoTrollSeen: false,
  pickedThreeJan: false,
  fakeWrongSeen: false,
  rejected: [],
});

/** Merge whatever was stored with defaults, so older saves never crash newer code. */
export function hydrate(raw: Partial<Saved> | undefined): Saved {
  const base = fresh();
  if (!raw) return base;
  return { ...base, ...raw, wrong: { ...base.wrong, ...(raw.wrong ?? {}) }, rejected: raw.rejected ?? [] };
}

export type Screen = 'welcome' | 'identity' | 'form' | 'story' | 'jobstreet' | 'offer';

/** Where a reopened link lands. */
export function resumeScreen(s: Saved): Screen {
  switch (s.milestone) {
    case 'start':
      return 'welcome';
    case 'form':
    case 'punch':
      return 'form';
    case 'story':
      return 'story';
    case 'jobstreet':
      return 'jobstreet';
    case 'offer':
      return 'offer';
  }
}

export interface FormValue {
  city?: string;
  day?: number;
  month?: number;
  year?: number;
}

export const isComplete = (v: FormValue) => !!(v.city && v.day && v.month && v.year);

export const isJojoDate = (day?: number, month?: number) => day === ANSWER.day && month === ANSWER.month;

export interface Verdict {
  ok: boolean;
  wrongFields: Field[];
  /** The one joke shown, by priority: 3 Jan, city, other date, year. */
  joke?: string;
  /** Updated saved state (wrong counters etc.). */
  next: Saved;
}

export function check(v: FormValue, saved: Saved): Verdict {
  const wrongFields: Field[] = [];
  const next: Saved = { ...saved, wrong: { ...saved.wrong } };
  const cityWrong = v.city !== ANSWER.city;
  const dateWrong = v.day !== ANSWER.day || v.month !== ANSWER.month;
  const yearWrong = v.year !== ANSWER.year;
  if (cityWrong) wrongFields.push('city');
  if (dateWrong) wrongFields.push('date');
  if (yearWrong) wrongFields.push('year');
  for (const f of wrongFields) next.wrong[f] += 1;

  if (wrongFields.length === 0) return { ok: true, wrongFields, next };

  const threeJan = v.day === 3 && v.month === 1;
  if (threeJan) next.pickedThreeJan = true;

  let joke: string;
  if (threeJan) joke = copy.wrong.date.threeJan;
  else if (cityWrong) joke = copy.wrong.city[v.city!] ?? copy.wrong.city.generic;
  else if (dateWrong) joke = dateJoke(v, next);
  else joke = yearJoke(v.year!);

  return { ok: false, wrongFields, joke, next };
}

function dateJoke(v: FormValue, next: Saved): string {
  if (v.month === 1 && (v.day === 4 || v.day === 6)) return copy.wrong.date.near;
  if (v.month === 1 && v.day === 1) return copy.wrong.date.newYear;
  const list = copy.wrong.date.generic;
  const joke = list[next.dateJokes % list.length];
  next.dateJokes += 1;
  return joke;
}

function yearJoke(year: number): string {
  if (year === 1998) return copy.wrong.year.y1998;
  return year < ANSWER.year ? copy.wrong.year.older : copy.wrong.year.younger;
}

/** Hint under a field after 2 wrong tries; null otherwise. */
export function hintFor(field: Field, s: Saved): string | null {
  if (s.wrong[field] < 2) return null;
  if (field === 'city') return copy.hint.city;
  if (field === 'year') return copy.hint.year;
  return s.jojoTrollSeen ? copy.hint.date : copy.hint.dateNoTroll;
}

/** After 3 wrong tries the right option gets a dot in the picker. */
export const showDot = (field: Field, s: Saved) => s.wrong[field] >= 3;
