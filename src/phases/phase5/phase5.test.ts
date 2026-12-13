import { describe, expect, it } from 'vitest';
import { formatDate, getAge, weekday } from '../../core/age';
import { planSteps, validateTimeline } from '../../components/career/timeline';
import { timelineA, timelineB, START_AGE, SCHOOL, TODAY } from './timeline';
import { copy, PAPER_TITLE } from './copy';
import { parseLetter, chosenLines } from './letter';
import { GRID, step, at, type Cell } from './games/MazeRoute';
import { hydrate } from './index';
import letterMd from './letter.md?raw';

const sources = import.meta.glob(['./**/*.ts', './**/*.tsx', '!./**/*.test.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

describe('phase 5 timeline', () => {
  it('validates', () => {
    expect(validateTimeline(timelineA)).toEqual([]);
    expect(validateTimeline(timelineB)).toEqual([]);
  });

  it('plans level up 27 right before the Mitsui offer', () => {
    const ids = planSteps(timelineA, START_AGE).map((s) => s.id);
    expect(ids).toEqual(['p5_0', 'levelUp-27', 'a1', 'a2', 'a3']);
  });

  it('keeps every age consistent with 5 Jan 1999', () => {
    expect(START_AGE).toBe(26);
    expect(getAge('2025-12-15')).toBe(26);
    expect(getAge('2026-01-05')).toBe(27);
    expect(getAge('2026-01-19')).toBe(27);
    expect(getAge('2026-10-22')).toBe(27);
    expect(getAge('1999-01-05')).toBe(0);
    expect(getAge(SCHOOL.sd.date)).toBe(6);
    expect(getAge(SCHOOL.smp.date)).toBe(12);
    expect(getAge(SCHOOL.sma.date)).toBe(15);
    expect(getAge('2021-10-05')).toBe(22);
    expect(getAge(TODAY.date)).toBe(28);
  });

  it('shows the right weekdays', () => {
    expect(formatDate('2026-10-22', 'day')).toBe('Kamis, 22 Okt 2026');
    expect(formatDate('1999-01-05', 'day')).toBe('Selasa, 5 Jan 1999');
    expect(formatDate('2027-01-05', 'day')).toBe('Selasa, 5 Jan 2027');
    expect(weekday('2021-10-05')).toBe(2);
  });
});

describe('phase 5 copy', () => {
  it('has the paper title exactly as Gilang wrote it', () => {
    expect(PAPER_TITLE).toBe(
      'Valuing Employee Stock Options (ESOs) for Stock Price which Considers the Existence of Dividend Payments and Non-Constant Interest Rates Using Lattice Method',
    );
    expect(copy.b3.awardTitle).toBe(PAPER_TITLE);
  });

  it('uses the non-IT job titles', () => {
    expect(copy.mitsui.role).toBe('Risk Management Specialist');
    expect(copy.bni.role).toBe('Op Risk Specialist');
    expect(JSON.stringify(copy)).not.toMatch(/\bIT\b/);
  });

  it('never shows a salary figure', () => {
    expect(JSON.stringify(copy.a1)).not.toMatch(/\d{1,3}[.,]\d{3}/);
  });

  it('has no em dash anywhere', () => {
    expect(JSON.stringify(copy)).not.toContain('—');
    expect(letterMd).not.toContain('—');
  });

  it('never asks for the microphone', () => {
    for (const [file, src] of Object.entries(sources)) expect(src, file).not.toMatch(/getUserMedia|mediaDevices/);
  });
});

describe('letter.md', () => {
  const l = parseLetter(letterMd);

  it('has both versions and picks one', () => {
    expect(Object.keys(l.versions).sort()).toEqual(['lengkap', 'pendek']);
    expect(['lengkap', 'pendek']).toContain(l.use);
    expect(chosenLines(l).length).toBeGreaterThan(10);
  });

  it('pauses right before "Aku bangga." in every version', () => {
    for (const lines of Object.values(l.versions)) {
      const i = lines.findIndex((x) => x.text === 'Aku bangga.');
      expect(i).toBeGreaterThan(0);
      expect(lines[i].pause).toBe(true);
      expect(lines.filter((x) => x.pause)).toHaveLength(1);
    }
  });

  it('parses gaps, pauses and comments', () => {
    const p = parseLetter('pakai: b\n<!-- x\n## a -->\n## a\nsatu\n## b\nsatu\n\n[jeda]\ndua\n');
    expect(p.use).toBe('b');
    expect(Object.keys(p.versions)).toEqual(['a', 'b']);
    expect(p.versions.b).toEqual([
      { text: 'satu', gap: false, pause: false },
      { text: 'dua', gap: true, pause: true },
    ]);
    expect(chosenLines(parseLetter('## x\nhalo'))[0].text).toBe('halo');
  });
});

describe('Jalan Tikus maze', () => {
  // breadth-first search over moves the player can make, tracking whether breakfast is bought
  const solvable = () => {
    const start: Cell = { x: 0, y: GRID.length - 1 };
    const seen = new Set<string>();
    const queue: [Cell, boolean][] = [[start, false]];
    while (queue.length) {
      const [c, ate] = queue.shift()!;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const n = { x: c.x + dx, y: c.y + dy };
        const r = step(c, n, ate);
        if (r === 'win') return true;
        if (r !== 'move' && r !== 'buy') continue;
        const k = `${n.x},${n.y},${ate || r === 'buy'}`;
        if (seen.has(k)) continue;
        seen.add(k);
        queue.push([n, ate || r === 'buy']);
      }
    }
    return false;
  };

  it('can be won without jams, school or overspending', () => {
    expect(solvable()).toBe(true);
  });

  it('punishes the traps', () => {
    expect(step({ x: 2, y: 0 }, { x: 3, y: 0 }, true)).toBe('jam');
    expect(step({ x: 2, y: 6 }, { x: 2, y: 5 }, true)).toBe('school');
    expect(step({ x: 4, y: 5 }, { x: 4, y: 4 }, false)).toBe('budget');
    expect(step({ x: 4, y: 5 }, { x: 4, y: 4 }, true)).toBe('move');
    expect(step({ x: 4, y: 1 }, { x: 4, y: 0 }, false)).toBe('hungry');
    expect(step({ x: 2, y: 0 }, { x: 3, y: 0 }, true, true)).toBe('blocked');
    expect(step({ x: 0, y: 6 }, { x: 1, y: 5 }, false)).toBe('blocked');
    expect(at({ x: 0, y: 6 })).toBe('H');
  });
});

describe('phase 5 save', () => {
  it('falls back to the first step on an empty, unknown or broken save', () => {
    const fresh = { step: 'p5_0', fails: {}, progress: {} };
    expect(hydrate(undefined)).toEqual(fresh);
    expect(hydrate({ step: 'ngaco' })).toEqual(fresh);
    expect(hydrate({ fails: null, progress: 'x' } as never)).toEqual(fresh);
    expect(hydrate({ step: 'c2', progress: { c2Line: 4 } })).toEqual({ step: 'c2', fails: {}, progress: { c2Line: 4 } });
  });
});
