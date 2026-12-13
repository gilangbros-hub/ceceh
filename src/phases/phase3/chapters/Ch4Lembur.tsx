import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { Person } from './People';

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

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

// x, width, height of the towers outside the office window
const TOWERS = [[0, 34, 70], [38, 26, 92], [68, 40, 56], [112, 30, 100], [146, 44, 74], [194, 28, 88], [226, 38, 62], [268, 32, 96]] as const;

/** Office window: dusk at 18.00 turning to night by 22.00 (sky colour follows --night in CSS). */
function Skyline() {
  return (
    <svg class="ot__window" viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <pattern id="p3-lit" width="10" height="12" patternUnits="userSpaceOnUse">
          <rect x="2" y="3" width="3" height="4" fill="#ffd27a" />
          <rect x="6" y="3" width="3" height="4" fill="#3b4866" />
          <rect x="2" y="9" width="3" height="3" fill="#3b4866" />
          <rect x="6" y="9" width="3" height="3" fill="#ffd27a" />
        </pattern>
      </defs>
      <rect width="300" height="120" class="ot__sky" />
      <circle cx="244" cy="26" r="11" fill="#f4ecd2" class="ot__moon" />
      {TOWERS.map(([x, w, h]) => (
        <g key={x}>
          <rect x={x} y={120 - h} width={w} height={h} fill="#26314c" />
          <rect x={x + 3} y={124 - h} width={w - 6} height={h - 4} fill="url(#p3-lit)" class="ot__lights" />
        </g>
      ))}
      <path d="M100 0v120M200 0v120M0 60h300" stroke="#c9d3e3" stroke-width="4" />
      <rect x="2" y="2" width="296" height="116" rx="6" fill="none" stroke="#c9d3e3" stroke-width="5" />
    </svg>
  );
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
          <Skyline />
          <svg class="ot__desk" viewBox="0 0 300 90" aria-hidden="true">
            <defs>
              <pattern id="p3-keys" width="12" height="10" patternUnits="userSpaceOnUse">
                <rect x="1" y="1" width="10" height="8" rx="1.5" fill="#e4e8ef" />
              </pattern>
            </defs>
            <rect x="60" y="30" width="150" height="46" rx="6" fill="#c3cad6" />
            <rect x="66" y="35" width="138" height="36" fill="url(#p3-keys)" />
            <ellipse cx="236" cy="56" rx="11" ry="15" fill="#c3cad6" />
            <path d="M236 41v8" stroke="#8f99aa" stroke-width="1.5" />
            <rect x="12" y="34" width="28" height="34" rx="4" fill="#f4f1e6" />
            <path d="M40 42h6a6 6 0 0 1 0 12h-6" fill="none" stroke="#f4f1e6" stroke-width="4" />
            <rect x="15" y="40" width="22" height="6" fill="#6b4226" />
            <rect x="256" y="26" width="30" height="28" fill="#ffd27a" transform="rotate(8 271 40)" />
            <path d="M262 36h18M262 42h14" stroke="#b5892c" stroke-width="1.5" transform="rotate(8 271 40)" />
          </svg>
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
              <Chevron dir="left" />
              {c.left}
            </button>
            <button type="button" class={`tray tray--compliance${p.colored ? ' is-colored' : ''}`} onClick={() => sort('compliance')}>
              {c.right}
              <Chevron dir="right" />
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
          <span class="ot__radio">
            <svg viewBox="0 0 120 64" aria-hidden="true">
              <path d="M84 4l18 10" stroke="#9aa7bd" stroke-width="2" stroke-linecap="round" />
              <rect x="4" y="14" width="112" height="46" rx="8" fill="#c9502f" />
              <rect x="10" y="20" width="44" height="34" rx="4" fill="#8a3520" />
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M14 ${25 + i * 6}h36`} stroke="#5e2414" stroke-width="2" />
              ))}
              <circle cx="100" cy="45" r="7" fill="#f4f1e6" />
              <circle cx="82" cy="45" r="5" fill="#f4f1e6" />
            </svg>
            <span class="ot__lcd">{c.radio}</span>
          </span>
          <Person look="sheilla" mood="sad" class="ot__face" />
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
