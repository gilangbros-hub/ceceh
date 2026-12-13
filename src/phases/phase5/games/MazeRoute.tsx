import { useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { copy } from '../copy';
import { HubWin } from '../HomeHub';

// A2d · Jalan Tikus. Top-down grid, tap a neighbouring cell to move.
// Legend: . road  # building  H home  O office  B Perempatan Bangke  S Sekolah Pembangunan Jaya  0-3 breakfast stall.
export const GRID = ['2..BO', '.#.#.', '...S.', '#.#..', '0...3', '.#S#.', 'H...1'];
export const BUDGET = 10000;

export type Cell = { x: number; y: number };
export type Outcome = 'move' | 'blocked' | 'jam' | 'school' | 'budget' | 'buy' | 'hungry' | 'win';

export const at = (c: Cell) => GRID[c.y]?.[c.x] ?? '#';

/** What stepping from `from` to `to` does. `ate` = breakfast already bought. `soft` = danger cells act as walls (easiest). */
export function step(from: Cell, to: Cell, ate: boolean, soft = false): Outcome {
  if (Math.abs(from.x - to.x) + Math.abs(from.y - to.y) !== 1) return 'blocked';
  const k = at(to);
  if (k === '#') return 'blocked';
  if (k === 'B') return soft ? 'blocked' : 'jam';
  if (k === 'S') return soft ? 'blocked' : 'school';
  if (/\d/.test(k) && !ate) return copy.maze.breakfast[Number(k)].price > BUDGET ? (soft ? 'blocked' : 'budget') : 'buy';
  if (k === 'O') return ate ? 'win' : 'hungry';
  return 'move';
}

let loss = copy.maze.loseJam;
/** Why the last run was lost, for the hub's lose screen. */
export const lastLoss = () => loss;

/** Soft hyphens for the two long place names. */
const soften = (s: string) => s.replace('Perempatan', 'Perem\u00adpatan').replace('Pembangunan', 'Pem\u00adbangunan');

export function MazeRoute({ difficulty, onWin, onLose }: GameProps) {
  const c = copy.maze;
  const [me, setMe] = useState<Cell>({ x: 0, y: GRID.length - 1 });
  const [ate, setAte] = useState<string | null>(null);
  const [say, setSay] = useState(`${c.budget}. ${c.avoid2}: ${c.avoid2Sub.toLowerCase()}.`);
  const [won, setWon] = useState(false);
  const soft = difficulty >= 2;

  const go = (to: Cell) => {
    if (won) return;
    const r = step(me, to, !!ate, soft);
    if (r === 'blocked') return;
    if (r === 'jam' || r === 'school' || r === 'budget') {
      setMe(to);
      loss = r === 'jam' ? c.loseJam : r === 'school' ? c.loseSchool : c.loseBudget;
      setSay(loss);
      return setTimeout(onLose, 700);
    }
    if (r === 'hungry') {
      sfx.buzz();
      return setSay(c.noBreakfast);
    }
    sfx.tick();
    setMe(to);
    if (r === 'buy') {
      const b = c.breakfast[Number(at(to))];
      setAte(b.name);
      sfx.pop();
      setSay(c.bought(b.name));
    }
    if (r === 'win') {
      sfx.ding();
      setWon(true);
    }
  };

  return (
    <div class="arena p5maze">
      <p class="p5maze__say">{say}</p>
      <div class="p5maze__grid" style={{ gridTemplateColumns: `repeat(${GRID[0].length}, 1fr)` }}>
        {GRID.flatMap((row, y) =>
          [...row].map((k, x) => {
            const here = me.x === x && me.y === y;
            const near = Math.abs(me.x - x) + Math.abs(me.y - y) === 1 && k !== '#';
            const stall = /\d/.test(k) ? c.breakfast[Number(k)] : null;
            return (
              <button
                type="button"
                key={`${x}${y}`}
                class={`p5maze__cell p5maze__cell--${k === '.' ? 'road' : k === '#' ? 'wall' : /\d/.test(k) ? 'stall' : k}${near ? ' is-near' : ''}`}
                disabled={!near}
                onClick={() => go({ x, y })}
              >
                {k === 'H' && <small>{c.home}</small>}
                {k === 'O' && <small>{c.office}</small>}
                {k === 'B' && <small>{soften(c.avoid1)}</small>}
                {k === 'S' && <small>{soften(c.avoid2)}</small>}
                {stall && (
                  <small>
                    {stall.name}
                    <br />
                    <b class={stall.price > BUDGET ? 'is-over' : ''}>{c.rp(stall.price)}</b>
                  </small>
                )}
                {here && <span class="p5maze__me" aria-label="Sheilla" />}
              </button>
            );
          }),
        )}
      </div>
      {won && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}
