import { describe, expect, it } from 'vitest';
import { computeStats, record, subsidised, START } from './ledger';
import { planSteps, validateTimeline, dateLabel, type TimelineEntry } from './timeline';
import { timeline, START_AGE, END } from '../../phases/phase2/timeline';
import { getAge } from '../../core/age';

describe('ledger', () => {
  it('starts at the defaults', () => expect(computeStats([])).toEqual(START));
  it('records an id only once', () => {
    const a = record([], { id: 'x', deltas: { full: 10 } });
    expect(record(a, { id: 'x', deltas: { full: 10 } })).toBe(a);
    expect(computeStats(a).full).toBe(70);
  });
  it('clamps between 10 and 100 and knows what is subsidised', () => {
    const l = [{ id: 'a', deltas: { money: -80, mental: 90 } }];
    expect(computeStats(l)).toMatchObject({ money: 10, mental: 100 });
    expect(subsidised(l)).toEqual(['money']);
  });
  it('applies set after deltas', () => {
    expect(computeStats([{ id: 'l', deltas: { mental: -30 }, set: { mental: 100 } }]).mental).toBe(100);
  });
});

describe('timeline', () => {
  it('phase 2 timeline is valid', () => expect(validateTimeline(timeline)).toEqual([]));
  it('rejects month-only January and out-of-order dates', () => {
    const bad: TimelineEntry[] = [
      { id: 'a', date: '2022-03-01', precision: 'month' },
      { id: 'b', date: '2022-01-10', precision: 'month' },
    ];
    expect(validateTimeline(bad)).toHaveLength(2);
  });
  it('inserts level up 23 between ch3 and ch4 only', () => {
    expect(planSteps(timeline, START_AGE).map((s) => s.id)).toEqual(['ch1', 'ch2', 'ch3', 'levelUp-23', 'ch4', 'ch5']);
  });
  it('Sheilla joins at 22 and leaves at 23', () => {
    expect(START_AGE).toBe(22);
    expect(getAge(END.date)).toBe(23);
  });
  it('a timeline crossing two birthdays gets two level-ups', () => {
    const t: TimelineEntry[] = [{ id: 'x', date: '2023-02-01', precision: 'month' }];
    expect(planSteps(t, 22).map((s) => s.id)).toEqual(['levelUp-23', 'levelUp-24', 'x']);
  });
  it('labels', () => {
    expect(timeline.map(dateLabel)).toEqual(['Nov 2021', 'Des 2021', 'Akhir Des 2021', 'Senin, 14 Feb 2022', 'Sep 2022']);
  });
});
