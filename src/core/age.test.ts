import { describe, expect, it } from 'vitest';
import { birthdayAt, formatDate, getAge, weekday } from './age';

describe('getAge', () => {
  it.each([
    ['2021-10-05', 22],
    ['2022-01-04', 22],
    ['2022-01-05', 23],
    ['2022-12-01', 23],
    ['2023-01-04', 23],
    ['2023-01-05', 24],
    ['2027-01-04', 27],
    ['2027-01-05', 28],
  ])('%s → %i', (date, age) => expect(getAge(date)).toBe(age));

  it('rejects malformed dates', () => expect(() => getAge('5/1/2022')).toThrow());
});

describe('dates', () => {
  it('knows the birthdays', () => {
    expect(birthdayAt(23)).toBe('2022-01-05');
    expect(birthdayAt(28)).toBe('2027-01-05');
  });
  it.each([
    ['1999-01-05', 2],
    ['2021-10-05', 2],
    ['2022-01-05', 3],
    ['2022-02-14', 1],
    ['2027-01-05', 2],
  ])('%s weekday %i', (date, day) => expect(weekday(date)).toBe(day));
  it('formats by precision', () => {
    expect(formatDate('2021-11-01', 'month')).toBe('Nov 2021');
    expect(formatDate('2022-02-14', 'day')).toBe('Senin, 14 Feb 2022');
  });
});
