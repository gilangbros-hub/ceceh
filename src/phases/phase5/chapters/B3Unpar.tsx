import { useEffect, useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { Stamp } from '../../../ui/Stamp';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';
import { copy } from '../copy';
import { FriendCards } from './Friends';

const c = copy.b3;
export type UnparPart = 'friends' | 'lattice' | 'award';

/** B3: four friends, the LatticeBuilder, then the Paper Award with the full title. Sincere, no losing. */
export function B3Unpar({ onWin, start, onCheckpoint }: GameProps & { start: UnparPart; onCheckpoint: (p: UnparPart) => void }) {
  const [part, setPart] = useState<UnparPart>(start);
  const [met, setMet] = useState(false);
  const go = (p: UnparPart) => {
    onCheckpoint(p);
    setPart(p);
  };

  if (part === 'friends')
    return (
      <div class="arena p5uni">
        <p class="p5uni__intro">{c.intro}</p>
        <FriendCards friends={c.friends} onAll={() => setMet(true)} />
        {!met && <p class="p5say">{c.friendsHint}</p>}
        <Button3D block disabled={!met} onClick={() => go('lattice')}>
          {c.next}
        </Button3D>
      </div>
    );

  if (part === 'lattice') return <LatticeBuilder onDone={() => go('award')} />;

  return (
    <div class="arena p5uni">
      <Award />
      <p class="scribble p5uni__cencih">{c.awardCencih}</p>
      <Button3D block onClick={onWin}>
        {c.next}
      </Button3D>
    </div>
  );
}

/** Node (col, row): col 0..3, row 0..col. Tapping a frontier node grows its up and down branches. */
export function LatticeBuilder({ onDone }: { onDone: () => void }) {
  const [grown, setGrown] = useState<string[]>([]);
  const [say, setSay] = useState(c.latticeHowto);
  const col = [0, 1, 2].find((k) => Array.from({ length: k + 1 }, (_, r) => `${k}-${r}`).some((id) => !grown.includes(id))) ?? 3;
  const done = col === 3;
  const X = (k: number) => 14 + k * 24;
  const Y = (k: number, r: number) => 50 + (k / 2 - r) * 22;

  const tap = (k: number, r: number) => {
    const id = `${k}-${r}`;
    if (done || grown.includes(id)) return;
    if (k !== col) {
      setSay(c.nudge);
      return sfx.buzz();
    }
    sfx.pop();
    const next = [...grown, id];
    setGrown(next);
    setSay('');
    if (next.length === 6) {
      sfx.ding();
      setSay(c.latticeDone);
    }
  };

  return (
    <div class="arena p5lattice">
      <p class="p5lattice__title">{c.latticeTitle}</p>
      <p class="p5lattice__step">{c.step(Math.min(col + 1, 3))}</p>
      <svg viewBox="0 0 100 100" class="p5lattice__svg">
        {grown.map((id) => {
          const [k, r] = id.split('-').map(Number);
          return (
            <g key={id} class="p5lattice__edge">
              <line x1={X(k)} y1={Y(k, r)} x2={X(k + 1)} y2={Y(k + 1, r)} />
              <line x1={X(k)} y1={Y(k, r)} x2={X(k + 1)} y2={Y(k + 1, r + 1)} />
            </g>
          );
        })}
        {[0, 1, 2, 3].flatMap((k) =>
          Array.from({ length: k + 1 }, (_, r) => {
            const id = `${k}-${r}`;
            const reachable = k === 0 || grown.some((g) => {
              const [gk, gr] = g.split('-').map(Number);
              return gk === k - 1 && (gr === r || gr === r - 1);
            });
            if (!reachable) return null;
            const live = k === col && !grown.includes(id);
            return (
              <g key={id} class={`p5lattice__node${live ? ' is-live' : ''}${grown.includes(id) || k === 3 ? ' is-done' : ''}`} onClick={() => tap(k, r)}>
                <circle cx={X(k)} cy={Y(k, r)} r="9" class="p5lattice__hit" />
                <circle cx={X(k)} cy={Y(k, r)} r="4.5" />
              </g>
            );
          }),
        )}
      </svg>
      <p class="p5say">{say}</p>
      {done && (
        <Button3D block onClick={onDone}>
          {c.next}
        </Button3D>
      )}
    </div>
  );
}

function Award() {
  useEffect(() => {
    celebrate();
    sfx.success();
  }, []);
  return (
    <article class="p5cert">
      <p class="p5cert__label">{c.awardLabel}</p>
      <p class="p5cert__to">{c.awardTo}</p>
      <p class="p5cert__title">{c.awardTitle}</p>
      <div class="p5cert__seal">
        <Stamp text="Unpar" tone="yellow" size="m" rotate={-8} />
      </div>
    </article>
  );
}
