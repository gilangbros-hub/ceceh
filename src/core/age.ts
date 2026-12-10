// The one place age is computed. Every phase calls getAge with the in-game date of the moment.
// Dates are plain 'YYYY-MM-DD' strings parsed by hand: no Date objects, so no timezone can shift a day.

export const BIRTH = '1999-01-05';

export interface Ymd {
  y: number;
  m: number;
  d: number;
}

export function parseYmd(iso: string): Ymd {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) throw new Error(`Bad date: ${iso}`);
  return { y: Number(match[1]), m: Number(match[2]), d: Number(match[3]) };
}

export function getAge(iso: string, birth = BIRTH): number {
  const t = parseYmd(iso);
  const b = parseYmd(birth);
  const hadBirthday = t.m > b.m || (t.m === b.m && t.d >= b.d);
  return t.y - b.y - (hadBirthday ? 0 : 1);
}

/** The date of a given birthday, e.g. birthdayAt(23) → '2022-01-05'. */
export function birthdayAt(age: number, birth = BIRTH): string {
  const b = parseYmd(birth);
  return `${b.y + age}-${String(b.m).padStart(2, '0')}-${String(b.d).padStart(2, '0')}`;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const DAYS = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

/** Day of week, 0 = Sunday (Zeller-style, pure arithmetic). */
export function weekday(iso: string): number {
  let { y, m, d } = parseYmd(iso);
  if (m < 3) {
    m += 12;
    y -= 1;
  }
  const k = y % 100;
  const j = Math.floor(y / 100);
  const h = (d + Math.floor((13 * (m + 1)) / 5) + k + Math.floor(k / 4) + Math.floor(j / 4) + 5 * j) % 7;
  return (h + 6) % 7;
}

export type Precision = 'day' | 'month';

/** HUD label. A month-precision date never shows a day. */
export function formatDate(iso: string, precision: Precision): string {
  const { y, m, d } = parseYmd(iso);
  if (precision === 'month') return `${MONTHS[m - 1]} ${y}`;
  return `${DAYS[weekday(iso)]}, ${d} ${MONTHS[m - 1]} ${y}`;
}
