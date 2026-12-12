import { describe, expect, it } from 'vitest';
import { planSteps, validateTimeline, dateLabel } from '../../components/career/timeline';
import { levelUpBonus } from '../../components/career/copy';
import type { LedgerEntry } from '../../components/career/ledger';
import { getAge } from '../../core/age';
import { timeline, START_AGE, END, CHAPTER_N } from './timeline';
import { copy, rewards } from './copy';
import { inWheelchair, relationship } from './status';
import { buildSong, SONG_LEN } from '../../components/rhythm/song';
import { jobstreet2024, jobstreet2025 } from './jobs';

describe('phase 4 timeline', () => {
  it('is valid and starts at 25', () => {
    expect(validateTimeline(timeline)).toEqual([]);
    expect(START_AGE).toBe(25);
  });

  it('plans the level up to 26 between Ch4 and Ch5', () => {
    expect(planSteps(timeline, START_AGE).map((s) => s.id)).toEqual(['ch1', 'ch2', 'ch3', 'ch4', 'levelUp-26', 'ch5', 'ch7', 'ch8', 'ch9', 'ch10', 'ch11']);
    expect(levelUpBonus[26]?.set?.mental).toBe(100);
  });

  it('shows the right weekday and age on every fact date', () => {
    const want: Record<string, [string, number]> = {
      ch2: ['Sabtu, 7 Sep 2024', 25],
      ch3: ['Minggu, 22 Sep 2024', 25],
      ch4: ['Minggu, 1 Des 2024', 25],
      ch5: ['Sabtu, 5 Apr 2025', 26],
      ch7: ['Selasa, 20 Mei 2025', 26],
      ch9: ['Sabtu, 29 Nov 2025', 26],
      ch10: ['Selasa, 2 Des 2025', 26],
      ch11: ['Senin, 8 Des 2025', 26],
    };
    for (const [id, [label, age]] of Object.entries(want)) {
      const e = timeline.find((x) => x.id === id)!;
      expect(dateLabel(e)).toBe(label);
      expect(getAge(e.date)).toBe(age);
    }
    expect(getAge('2025-01-04')).toBe(25);
    expect(getAge('2025-01-05')).toBe(26);
    expect(dateLabel(END)).toBe('Senin, 8 Des 2025');
  });

  it('numbers chapters with Ch6 folded into Ch7', () => {
    expect(CHAPTER_N.ch7).toBe(7);
    expect(Object.keys(rewards).every((id) => CHAPTER_N[id])).toBe(true);
  });
});

describe('relationship status', () => {
  it('only moves forward, and the wheelchair shows only between Ch7 and Ch8', () => {
    const order = ['ch1', 'ch2', 'ch3', 'ch4', 'levelUp-26', 'ch5', 'ch6', 'ch7', 'walk', 'ch8', 'ch9', 'ch10', 'ch11'];
    const ledger: LedgerEntry[] = [];
    const seen: string[] = [];
    const wheel: string[] = [];
    for (const id of order) {
      ledger.push({ id: id.startsWith('levelUp') ? id : `p4.${id}` });
      seen.push(relationship(ledger));
      if (inWheelchair(ledger)) wheel.push(id);
    }
    const rank = ['dating', 'proposed', 'engaged', 'married'];
    expect(seen.map((s) => rank.indexOf(s))).toEqual([...seen.map((s) => rank.indexOf(s))].sort((a, b) => a - b));
    expect(seen[0]).toBe('dating');
    expect(seen[1]).toBe('proposed');
    expect(seen[order.indexOf('ch5')]).toBe('engaged');
    expect(seen[order.indexOf('ch9')]).toBe('married');
    expect(wheel).toEqual(['ch7']);
    expect(relationship([])).toBe('dating');
  });

  it('has a label for every status', () => {
    expect(copy.rel).toEqual({ dating: 'Pacaran', proposed: 'Udah Dilamar Personal', engaged: 'Tunangan', married: 'Menikah' });
  });
});

describe('phase 4 copy guards', () => {
  it('uses the job titles Gilang gave', () => {
    expect(jobstreet2024.jobs[0].title).toBe('IT Op Risk Junior Specialist');
    expect(jobstreet2025.jobs[0].title).toBe('IT Op Risk Specialist');
    expect(copy.kreditplus.role).toBe('IT Op Risk Junior Specialist');
    expect(copy.bni.role).toBe('IT Op Risk Specialist');
  });

  it('keeps the penghulu anonymous: no names beyond the two titles', () => {
    const text = JSON.stringify(copy.ch8);
    expect(text).not.toMatch(/\bKUA\b|Kemenag|pungut|\buang\b|\bRp\b/i);
    const names = text.match(/\b[A-Z][a-z]+\b/g) ?? [];
    const allowed = new Set(['Boss', 'Fight', 'Penghulu', 'Misterius', 'Kepala', 'Pak', 'Odoy', 'Bapak', 'Tap', 'Pecahin', 'Kumpulin', 'Udah', 'Pas', 'Syarat', 'Berkas', 'Jadwal', 'Balik', 'Tanda', 'Tangkapan', 'Catatan', 'Bukti', 'Silakan', 'Form', 'Laporan', 'Jenis', 'Pelayanan', 'Persyaratan', 'Tanggal', 'November', 'Kirim', 'Beberapa', 'Gak', 'RPG', 'Mental', 'Pelapor', 'Teladan']);
    expect(names.filter((n) => !allowed.has(n))).toEqual([]);
  });

  it('leaves no religious ritual text in the wedding and parents chapters', () => {
    const text = JSON.stringify([copy.ch4, copy.ch5, copy.ch9]);
    expect(text).not.toMatch(/insya|bismillah|ijab|kabul|doa|ayat|alhamdulillah/i);
  });

  it('links Dara to Spotify and YouTube', () => {
    expect(copy.ch3.unlock.spotifyUrl).toMatch(/^https:\/\/open\.spotify\.com\//);
    expect(copy.ch3.unlock.youtubeUrl).toMatch(/^https:\/\/www\.youtube\.com\//);
  });
});

describe('rhythm chart', () => {
  it('has sorted notes inside the song, in range lanes, on every level', () => {
    for (const [lanes, density, every] of [
      [3, 0.28, 1],
      [3, 0.1, 1],
      [2, 0, 2],
    ]) {
      const { notes, sounds } = buildSong(lanes, density, every);
      expect(notes.length).toBeGreaterThan(20);
      expect(notes.every((n, i) => i === 0 || n.t >= notes[i - 1].t)).toBe(true);
      expect(notes.every((n) => n.t > 0 && n.t < SONG_LEN && n.lane >= 0 && n.lane < lanes)).toBe(true);
      // every note has a lead tone at the same time: the music plays what you tap
      expect(notes.every((n) => sounds.some((s) => s.kind === 'lead' && s.t === n.t))).toBe(true);
    }
  });
});
