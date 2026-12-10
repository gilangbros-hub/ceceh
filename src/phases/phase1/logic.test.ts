import { describe, expect, it } from 'vitest';
import { AGE_NOW, ANSWER, check, fresh, hintFor, hydrate, isJojoDate, resumeScreen, showDot } from './logic';
import { copy } from './copy';

const right = { city: 'Bandung', day: 5, month: 1, year: 1999 };

describe('facts', () => {
  it('turns 28 on 5 January 2027', () => {
    expect(AGE_NOW).toBe(28);
    expect(ANSWER.year).toBe(1999);
    expect(new Date(2027, 0, 5).getDay()).toBe(2); // Tuesday
    expect(new Date(2021, 9, 5).getDay()).toBe(2); // JobStreet date is a Tuesday
  });
});

describe('check', () => {
  it('accepts Bandung, 5 Januari 1999', () => {
    const v = check(right, fresh());
    expect(v.ok).toBe(true);
    expect(v.next.wrong).toEqual({ city: 0, date: 0, year: 0 });
  });

  it('3 Januari beats every other joke and is remembered', () => {
    const v = check({ city: 'Jakarta', day: 3, month: 1, year: 2001 }, fresh());
    expect(v.ok).toBe(false);
    expect(v.joke).toBe(copy.wrong.date.threeJan);
    expect(v.wrongFields).toEqual(['city', 'date', 'year']);
    expect(v.next.pickedThreeJan).toBe(true);
  });

  it('city joke comes before date and year jokes', () => {
    expect(check({ ...right, city: 'Sumedang', year: 1990 }, fresh()).joke).toBe(copy.wrong.city.Sumedang);
    expect(check({ ...right, city: 'Depok' }, fresh()).joke).toBe(copy.wrong.city.generic);
  });

  it('near dates and year buckets', () => {
    expect(check({ ...right, day: 6 }, fresh()).joke).toBe(copy.wrong.date.near);
    expect(check({ ...right, day: 1 }, fresh()).joke).toBe(copy.wrong.date.newYear);
    expect(check({ ...right, year: 1998 }, fresh()).joke).toBe(copy.wrong.year.y1998);
    expect(check({ ...right, year: 1990 }, fresh()).joke).toBe(copy.wrong.year.older);
    expect(check({ ...right, year: 2002 }, fresh()).joke).toBe(copy.wrong.year.younger);
  });

  it('counts wrong tries per field and gives hints at 2, dots at 3', () => {
    let s = fresh();
    for (let i = 0; i < 2; i++) s = check({ ...right, year: 2000 }, s).next;
    expect(hintFor('year', s)).toBe(copy.hint.year);
    expect(hintFor('city', s)).toBeNull();
    expect(showDot('year', s)).toBe(false);
    s = check({ ...right, year: 2000 }, s).next;
    expect(showDot('year', s)).toBe(true);
  });

  it('date hint depends on whether the Jojo troll ran', () => {
    const s = { ...fresh(), wrong: { city: 0, date: 2, year: 0 } };
    expect(hintFor('date', s)).toBe(copy.hint.dateNoTroll);
    expect(hintFor('date', { ...s, jojoTrollSeen: true })).toBe(copy.hint.date);
  });

  it('the Jojo troll fires on the real birthday, any year', () => {
    expect(isJojoDate(5, 1)).toBe(true);
    expect(isJojoDate(3, 1)).toBe(false);
  });
});

describe('resume', () => {
  it('maps milestones to screens', () => {
    expect(resumeScreen(fresh())).toBe('welcome');
    expect(resumeScreen({ ...fresh(), milestone: 'punch' })).toBe('form');
    expect(resumeScreen({ ...fresh(), milestone: 'offer' })).toBe('offer');
  });

  it('hydrates partial or missing saves', () => {
    expect(hydrate(undefined)).toEqual(fresh());
    const h = hydrate({ milestone: 'jobstreet', wrong: { city: 2 } } as never);
    expect(h.wrong).toEqual({ city: 2, date: 0, year: 0 });
    expect(h.rejected).toEqual([]);
  });
});
