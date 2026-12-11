import { describe, expect, it } from 'vitest';
import { getAge } from '../../core/age';
import { planSteps, validateTimeline, dateLabel } from '../../components/career/timeline';
import { levelUpBonus } from '../../components/career/copy';
import { timeline, START_AGE, END } from './timeline';
import { copy } from './copy';

describe('phase 3 timeline', () => {
  it('is valid', () => expect(validateTimeline([...timeline, END])).toEqual([]));

  it('starts at the age Phase 2 ended with', () => expect(START_AGE).toBe(23));

  it('inserts level-ups 24 and 25 in the right places', () => {
    expect(planSteps(timeline, START_AGE).map((s) => s.id)).toEqual(['ch1', 'levelUp-24', 'ch2', 'ch3', 'ch4', 'levelUp-25', 'ch5', 'nineDays']);
  });

  it('has a bonus for every level-up it plans', () => {
    expect(levelUpBonus[24]).toBeDefined();
    expect(levelUpBonus[25]).toBeDefined();
  });

  it('ages around the birthdays and the real dates', () => {
    expect(getAge('2023-01-04')).toBe(23);
    expect(getAge('2023-01-05')).toBe(24);
    expect(getAge('2024-05-24')).toBe(25);
    expect(getAge('2024-06-02')).toBe(25);
  });

  it('labels the first chat and jadian with the right weekday', () => {
    expect(dateLabel(timeline.find((e) => e.id === 'ch5')!)).toBe('Jumat, 24 Mei 2024');
    expect(dateLabel(END)).toBe('Minggu, 2 Jun 2024');
  });
});

describe('phase 3 real lines (ASLI)', () => {
  it('rebuilds the first WhatsApp message exactly', () => {
    expect(copy.ch5.pieces.join(' ')).toBe(
      'hi mas Gilang, aku Sheilla dari RMC timnya Ka There. Sorry menghubungi via WA dan diluar jam kerja yaa, kuliat mas teamsnya lagi on leave, izin aku dapet nomor mas dari grup English Class yang dulu 🙏',
    );
  });

  it('keeps both replies word for word', () => {
    expect(copy.ch5.replyGilang).toEqual({ text: "Hi mba Sheilla, it's okay mba. Ada yang bisa dibantu kah mba?", at: '20.44' });
    expect(copy.ch5.replySheilla).toEqual({ text: 'tadinya mo nanya sertif english class dimana tapi gajadi urgent mas senin ajaaa hahaha makasii', at: '20.45' });
  });

  it("ends the quiz on Bro Yuls's real acronym", () => {
    const last = copy.ch1.questions[copy.ch1.questions.length - 1];
    expect(last.abbr).toBe('BAF');
    expect(last.choices[0]).toBe('Bismillah Amanah Fatonah');
  });

  it("serves Sheilla mango with carrot every round", () => {
    for (const round of copy.ch3.rounds) {
      const me = round.find((o) => o.who === 'Sheilla')!;
      expect([...me.fruits].sort()).toEqual(['mangga', 'wortel']);
    }
  });
});
