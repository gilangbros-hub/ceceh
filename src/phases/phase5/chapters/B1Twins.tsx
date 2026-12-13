import { useEffect, useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { copy } from '../copy';

const c = copy.b1;
type Phase = 'show' | 'shuffle' | 'pick' | 'reveal' | 'won';

/** B1 ShellGame: two identical baby baskets swap places, faster each round. Two wrong picks = lose. */
export function B1Twins({ difficulty, paused, onWin, onLose }: GameProps) {
  const [round, setRound] = useState(1);
  const [wrong, setWrong] = useState(0);
  // slot[i] = where baby i sits. Baby 0 is Sheilla.
  const [slot, setSlot] = useState([0, 1]);
  const [phase, setPhase] = useState<Phase>('show');
  const [say, setSay] = useState(c.intro);
  const swaps = [3, 5, 7][round - 1];
  const ms = [460, 380, 300][round - 1] + difficulty * 160;

  useEffect(() => {
    if (paused) return;
    if (phase === 'show') {
      const t = setTimeout(() => {
        setSay(c.watch);
        setPhase('shuffle');
      }, 1500);
      return () => clearTimeout(t);
    }
    if (phase !== 'shuffle') return;
    let n = 0;
    const id = setInterval(() => {
      sfx.whoosh();
      setSlot(([a, b]) => [b, a]);
      if (++n >= swaps) {
        clearInterval(id);
        setTimeout(() => {
          setSay(c.pick);
          setPhase('pick');
        }, ms);
      }
    }, ms);
    return () => clearInterval(id);
  }, [phase, paused, round]);

  const pick = (baby: number) => {
    if (phase !== 'pick') return;
    setPhase('reveal');
    if (baby === 0) {
      sfx.ding();
      setSay(c.right);
      setTimeout(() => {
        if (round >= 3) {
          setSay(c.win);
          setPhase('won');
          return;
        }
        setRound(round + 1);
        setSay(c.intro);
        setPhase('show');
      }, 900);
    } else {
      sfx.buzz();
      setSay(c.wrong);
      if (wrong + 1 >= 2) {
        setTimeout(onLose, 900);
        return;
      }
      setWrong(wrong + 1);
      setTimeout(() => {
        setSay(c.intro);
        setPhase('show');
      }, 1100);
    }
  };

  const showRibbon = phase === 'show' || phase === 'reveal' || phase === 'won';
  return (
    <div class="arena p5twins">
      <p class="p5twins__round">{c.round(round)}</p>
      <p class="p5twins__sub">{c.sub}</p>
      <div class="p5twins__row">
        {[0, 1].map((baby) => (
          <button
            type="button"
            key={baby}
            class={`p5basket${phase === 'pick' ? ' is-pickable' : ''}`}
            style={{ transform: `translateX(${slot[baby] * 100}%)`, transitionDuration: `${ms * 0.8}ms` }}
            onClick={() => pick(baby)}
            aria-label={c.pick}
          >
            <Baby />
            {baby === 0 && showRibbon && <span class="p5basket__ribbon" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <p class="p5say">{say}</p>
      <span class="p5lives p5twins__lives">
        {[0, 1].map((i) => (
          <i key={i} class={i < 2 - wrong ? 'is-on' : ''} />
        ))}
      </span>
      {phase === 'won' && (
        <div class="p5win">
          <p class="p5win__text">{c.win}</p>
          <Button3D onClick={onWin}>{copy.hub.next}</Button3D>
        </div>
      )}
    </div>
  );
}

function Baby() {
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true">
      <path d="M8 46h84l-8 36H16z" fill="#c98f5a" />
      <path d="M8 46h84" stroke="#a8743f" stroke-width="4" />
      <path d="M14 54h72M18 66h64" stroke="#a8743f" stroke-width="2" />
      <ellipse cx="50" cy="44" rx="34" ry="12" fill="#fbf4e6" />
      <circle cx="50" cy="30" r="16" fill="#f3c9a8" />
      <path d="M36 24c4-10 24-10 28 0" fill="#7a4a35" />
      <circle cx="44" cy="31" r="1.8" fill="#1B2A4A" />
      <circle cx="56" cy="31" r="1.8" fill="#1B2A4A" />
      <path d="M46 37c2 2 6 2 8 0" fill="none" stroke="#1B2A4A" stroke-width="1.6" stroke-linecap="round" />
    </svg>
  );
}
