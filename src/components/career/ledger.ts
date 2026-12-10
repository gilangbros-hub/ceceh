import { loadSlot, saveSlot } from '../../core/storage';

// Career data that crosses phases: status bars and stickers.
// Bars are never stored as numbers. They are replayed from the ledger, and an entry id is recorded
// at most once, so a refresh right after a reward can never apply it twice.

export type Stat = 'full' | 'money' | 'mental';
export type Stats = Record<Stat, number>;

export interface LedgerEntry {
  id: string;
  deltas?: Partial<Stats>;
  /** Absolute values, applied after deltas (e.g. level-up "Mental full"). */
  set?: Partial<Stats>;
  badge?: string;
  assisted?: boolean;
}

export interface CareerSlot {
  ledger: LedgerEntry[];
}

export const START: Stats = { full: 60, money: 50, mental: 70 };
export const MIN = 10;
export const MAX = 100;
export const STATS: Stat[] = ['full', 'money', 'mental'];

const clamp = (n: number) => Math.min(MAX, Math.max(MIN, n));

export function computeStats(ledger: LedgerEntry[]): Stats {
  const s = { ...START };
  for (const e of ledger) {
    for (const k of STATS) {
      if (e.deltas?.[k] !== undefined) s[k] = clamp(s[k] + e.deltas[k]!);
      if (e.set?.[k] !== undefined) s[k] = clamp(e.set[k]!);
    }
  }
  return s;
}

/** Which stats are pinned at the floor only because of the clamp (raw total would go below). */
export function subsidised(ledger: LedgerEntry[]): Stat[] {
  const raw = { ...START };
  for (const e of ledger) for (const k of STATS) {
    if (e.deltas?.[k] !== undefined) raw[k] += e.deltas[k]!;
    if (e.set?.[k] !== undefined) raw[k] = e.set[k]!;
  }
  return STATS.filter((k) => raw[k] < MIN);
}

export function record(ledger: LedgerEntry[], entry: LedgerEntry): LedgerEntry[] {
  return ledger.some((e) => e.id === entry.id) ? ledger : [...ledger, entry];
}

const SLOT = 'career';

export function loadCareer(): CareerSlot {
  const s = loadSlot<CareerSlot>(SLOT);
  return { ledger: Array.isArray(s?.ledger) ? s!.ledger : [] };
}

export function saveCareer(c: CareerSlot) {
  saveSlot(SLOT, c);
}
