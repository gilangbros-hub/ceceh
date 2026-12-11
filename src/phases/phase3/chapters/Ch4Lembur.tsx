import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch4;
const START = 18;
const CRY = 22;
const HOUR = 10; // seconds of play per in-game hour
const PILE = 6;
const PARAMS = [
  { every: 1.4, colored: false, lives: 5 },
  { every: 2.0, colored: true, lives: 5 },
  { every: 2.0, colored: true, lives: 8 },
];

type Kind = 'risk' | 'compliance';
interface File {
  id: number;
  kind: Kind;
  name: string;
}

let fileId = 0;
function newFile(): File {
  const kind: Kind = Math.random() < 0.5 ? 'risk' : 'compliance';
  const list = c.files[kind];
  return { id: ++fileId, kind, name: list[Math.floor(Math.random() * list.length)] };
}

interface Props extends GameProps {
  /** Hour to start from: 18, or the last whole hour reached before a loss. */
  startHour: number;
  /** Reports the last whole hour reached, just before onLose. */
  onCheckpoint: (hour: number) => void;
}

/** Ch4: overtime. Sort files left/right until 22.00, then the song, then the gang takes over. */
export function Ch4Lembur({ difficulty, paused, onWin, onLose, startHour, onCheckpoint }: Props) {
  const p = PARAMS[difficulty];
  const s = useRef({
    clock: startHour,
    spawn: 0.3,
    pile: [newFile()] as File[],
    wrong: 0,
    mental: 70,
    juice: 0 as number, // seconds left on screen, 0 = hidden
    juiceIn: 6,
    helped: new Set<number>(),
    done: false,
  });
  const [stage, setStage] = useState<'sort' | 'cry' | 'rescue' | 'won'>('sort');
  const [helper, setHelper] = useState<string | null>(null);
  const [flash, setFlash] = useState<string | null>(null);
  const [dx, setDx] = useState(0);
  const drag = useRef<number | null>(null);
  const [, render] = useState(0);

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.clock = Math.min(CRY, st.clock + dt / HOUR);
    st.mental = Math.max(10, st.mental - dt * 1.4);
    st.spawn -= dt;
    if (st.spawn <= 0 && st.pile.length < PILE) {
      st.pile.push(newFile());
      st.spawn = p.every;
    }
    st.juiceIn -= dt;
    if (st.juice > 0) st.juice = Math.max(0, st.juice - dt);
    if (st.juiceIn <= 0) {
      st.juice = 3;
      st.juiceIn = 8;
    }
    for (const h of c.help) {
      if (st.clock >= h.at && h.at > startHour && !st.helped.has(h.at)) {
        st.helped.add(h.at);
        st.pile.splice(0, 3);
        if (!st.pile.length) st.pile.push(newFile());
        setHelper(h.text);
        sfx.pop();
        setTimeout(() => setHelper(null), 2200);
      }
    }
    if (st.clock >= CRY) {
      st.done = true;
      setStage('cry');
    }
    render((n) => n + 1);
  }, !paused && stage === 'sort');

  const sort = (side: Kind) => {
    const st = s.current;
    if (st.done || paused || stage !== 'sort') return;
    const top = st.pile.shift();
    if (!top) return;
    if (!st.pile.length) st.pile.push(newFile());
    if (top.kind === side) {
      sfx.tick();
    } else {
      st.wrong += 1;
      sfx.buzz();
      setFlash(c.wrong);
      setTimeout(() => setFlash(null), 700);
      if (st.wrong >= p.lives) {
        st.done = true;
        onCheckpoint(Math.floor(st.clock));
        onLose();
        return;
      }
    }
    render((n) => n + 1);
  };

  const drink = () => {
    const st = s.current;
    if (!st.juice || paused) return;
    st.juice = 0;
    st.mental = Math.min(100, st.mental + 20);
    sfx.ding();
  };

  const onDown = (e: PointerEvent) => {
    if (stage !== 'sort') return;
    drag.current = e.clientX;
  };
  const onMove = (e: PointerEvent) => {
    if (drag.current === null) return;
    setDx(e.clientX - drag.current);
  };
  const onUp = () => {
    if (drag.current === null) return;
    drag.current = null;
    if (Math.abs(dx) > 60) sort(dx < 0 ? 'risk' : 'compliance');
    setDx(0);
  };

  const stopCrying = () => {
    if (stage !== 'cry') return;
    setStage('rescue');
    sfx.pop();
    setTimeout(() => {
      setStage('won');
      sfx.success();
      setTimeout(onWin, 2800);
    }, 2000);
  };

  const st = s.current;
  const hour = stage === 'won' ? 23 : Math.floor(st.clock);
  const top = st.pile[0];
  const night = Math.min(1, (st.clock - START) / (CRY - START));

  return (
    <div class="arena arena--overtime" style={{ '--night': String(night) }} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
      <div class="ot__top">
        <span class="ot__clock">{c.clock(hour)}</span>
        <span class="ot__mental">
          {c.mental}
          <span class="meter__bar">
            <span style={{ transform: `scaleX(${st.mental / 100})` }} />
          </span>
        </span>
        <span class="lives" aria-label={`${p.lives - st.wrong} nyawa`}>
          {Array.from({ length: p.lives }, (_, i) => (
            <span key={i} class={i < p.lives - st.wrong ? 'is-on' : ''} />
          ))}
        </span>
      </div>

      {stage === 'sort' && (
        <>
          <div class="ot__pile" aria-hidden="true">
            {st.pile.slice(1, 5).map((f, i) => (
              <span key={f.id} class="ot__under" style={{ transform: `translate(${i * 3}px, ${-(i + 1) * 5}px)` }} />
            ))}
          </div>
          {top && (
            <div
              key={top.id}
              class={`file${p.colored ? ` is-${top.kind}` : ''}`}
              style={{ transform: `translateX(calc(-50% + ${dx}px)) rotate(${dx / 12}deg)` }}
              onPointerDown={onDown}
            >
              <span class="file__tab" />
              <span class="file__name">{top.name}</span>
            </div>
          )}
          <div class="trays">
            <button type="button" class={`tray tray--risk${p.colored ? ' is-colored' : ''}`} onClick={() => sort('risk')}>
              ← {c.left}
            </button>
            <button type="button" class={`tray tray--compliance${p.colored ? ' is-colored' : ''}`} onClick={() => sort('compliance')}>
              {c.right} →
            </button>
          </div>
          {st.juice > 0 && (
            <button type="button" class="ot__juice" onClick={drink} aria-label={c.juice}>
              <svg viewBox="0 0 24 32" aria-hidden="true">
                <path d="M3 4h18l-2 26H5z" fill="#F0812F" stroke="#1B2A4A" stroke-width="1.5" />
                <path d="M3 4h18l-1 12H4z" fill="#FFC53D" />
                <path d="M15 0l-2 12" stroke="#D62839" stroke-width="2" />
              </svg>
            </button>
          )}
          {helper && <p class="ot__helper">{helper}</p>}
          {flash && <p class="quiz__say is-bad">{flash}</p>}
        </>
      )}

      {stage === 'cry' && (
        <button type="button" class="ot__cry" onClick={stopCrying}>
          <span class="ot__radio">{c.radio}</span>
          <svg viewBox="0 0 64 64" class="ot__face" aria-hidden="true">
            <path d="M10 40c-4-24 8-34 22-34s26 10 22 34c-2 10-6 16-8 20H18c-2-4-6-10-8-20z" fill="#7a3e22" />
            <circle cx="32" cy="32" r="14" fill="#f0c7a4" />
            <circle cx="26" cy="31" r="5" fill="none" stroke="#e88aa8" stroke-width="2" />
            <circle cx="38" cy="31" r="5" fill="none" stroke="#e88aa8" stroke-width="2" />
            <path d="M27 41c3-2 7-2 10 0" fill="none" stroke="#1B2A4A" stroke-width="1.6" stroke-linecap="round" />
            <path class="ot__tear" d="M24 36c-1.5 3-1.5 5 0 6 1.5-1 1.5-3 0-6z" fill="#6f93d9" />
          </svg>
          <span class="ot__card">{c.cry}</span>
          <span class="ot__hint">{c.cryHint}</span>
        </button>
      )}

      {stage === 'rescue' && <p class="ot__rescue">{c.rescue}</p>}

      {stage === 'won' && (
        <div class="ch-win">
          <p>{c.win}</p>
          <p class="scribble">{c.winCencih}</p>
        </div>
      )}
    </div>
  );
}
