import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { shake } from '../../../core/motion';

const c = copy.ch3;
const NEED = 5;
const CATCH_Y = 0.84;
const PARAMS = [
  { fall: 3.0, every: 0.62, bad: 0.3, bowl: 0.26, limit: 4 },
  { fall: 4.0, every: 0.75, bad: 0.22, bowl: 0.36, limit: 4 },
  { fall: 4.2, every: 0.8, bad: 0.1, bowl: 0.38, limit: 4 },
];

type Kind = 'kecap' | 'kerupuk' | 'daun' | 'ayam' | 'sawi' | 'pangsit';
const NEUTRAL: Kind[] = ['ayam', 'sawi', 'pangsit'];

interface Item {
  id: number;
  kind: Kind;
  x: number;
  y: number;
}

/** Little drawings instead of emoji. */
export function Topping({ kind }: { kind: Kind }) {
  switch (kind) {
    case 'kecap':
      return (
        <svg viewBox="0 0 20 40" class="topping topping--tall" aria-hidden="true">
          <rect x="7" y="2" width="6" height="7" rx="1.5" fill="#D62839" />
          <path d="M6 9h8l2 6v21a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V15z" fill="#2a1a12" />
          <rect x="5" y="20" width="10" height="9" rx="1" fill="#FFC53D" />
        </svg>
      );
    case 'kerupuk':
      return (
        <svg viewBox="0 0 40 40" class="topping" aria-hidden="true">
          <path d="M20 3l4 4 6-1 1 6 6 3-3 5 3 5-6 3-1 6-6-1-4 4-4-4-6 1-1-6-6-3 3-5-3-5 6-3 1-6 6 1z" fill="#FBE7B5" stroke="#C98F00" stroke-width="1.5" />
          <circle cx="15" cy="16" r="1.5" fill="#E7C46C" />
          <circle cx="24" cy="23" r="1.5" fill="#E7C46C" />
        </svg>
      );
    case 'daun':
      return (
        <svg viewBox="0 0 40 40" class="topping" aria-hidden="true">
          <circle cx="13" cy="15" r="7" fill="none" stroke="#2E9E6B" stroke-width="4" />
          <circle cx="27" cy="13" r="6" fill="none" stroke="#5CC48D" stroke-width="4" />
          <circle cx="20" cy="27" r="7" fill="none" stroke="#2E9E6B" stroke-width="4" />
        </svg>
      );
    case 'ayam':
      return (
        <svg viewBox="0 0 40 40" class="topping" aria-hidden="true">
          <rect x="8" y="10" width="22" height="18" rx="5" fill="#B5702E" transform="rotate(-10 20 20)" />
        </svg>
      );
    case 'sawi':
      return (
        <svg viewBox="0 0 40 40" class="topping" aria-hidden="true">
          <path d="M20 4C8 12 8 28 20 36 32 28 32 12 20 4z" fill="#7CC36A" />
          <path d="M20 8v26" stroke="#E9F6D9" stroke-width="2" />
        </svg>
      );
    case 'pangsit':
      return (
        <svg viewBox="0 0 40 40" class="topping" aria-hidden="true">
          <path d="M5 30L20 6l15 24z" fill="#F2C879" stroke="#C98F00" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
      );
  }
}

/** The classic mie ayam bowl: white, blue rim, red rooster. Soup darkens with every kecap. */
function RoosterBowl({ kecap, kerupuk }: { kecap: number; kerupuk: number }) {
  const soup = `hsl(28 ${40 + kecap * 8}% ${62 - kecap * 7}%)`;
  return (
    <svg class="bowl__svg" viewBox="0 -14 120 78" aria-hidden="true">
      {/* caught kerupuk stick up out of the bowl, one per catch */}
      {[24, 84, 42, 70, 56].slice(0, kerupuk).map((x, i) => (
        <path key={x} d="M0-11l3 3 4-1 1 4 4 2-2 4 2 4-4 2-1 4-4-1-3 3-3-3-4 1-1-4-4-2 2-4-2-4 4-2 1-4 4 1z" transform={`translate(${x} 1) rotate(${i * 17 - 30})`} fill="#FBE7B5" stroke="#C98F00" stroke-width="1" />
      ))}
      <ellipse cx="60" cy="10" rx="56" ry="8" fill={soup} stroke="#1B2A4A" stroke-width="3" />
      <path d="M22 10q6-5 12 0t12 0 12 0 12 0 12 0 12 0M30 13q6-4 12 0t12 0 12 0 12 0 12 0" fill="none" stroke="#f0c55a" stroke-width="2.2" stroke-linecap="round" />
      <rect x="50" y="5" width="7" height="5" rx="1.5" fill="#8a4f1d" />
      <rect x="62" y="8" width="6" height="4" rx="1.5" fill="#8a4f1d" />
      <path d="M4 10c4 30 24 48 56 48s52-18 56-48" fill="#fff" stroke="#1B2A4A" stroke-width="3" stroke-linejoin="round" />
      <path d="M8 16c6 4 98 4 104 0" fill="none" stroke="#2f6db5" stroke-width="2.5" />
      <rect x="44" y="56" width="32" height="6" rx="2" fill="#fff" stroke="#1B2A4A" stroke-width="2.5" />
      <g transform="translate(46 22)">
        <path d="M6 16c0-8 6-12 12-10 3-4 8-3 9 1-4 0-5 3-4 6 1 6-4 10-10 10-4 0-7-3-7-7z" fill="#D62839" />
        <path d="M18 4l2-4 2 3 2-3 1 4" fill="#D62839" />
        <path d="M6 14c-5-2-7-8-4-12 1 4 3 6 6 7" fill="#2E9E6B" />
        <path d="M13 26v4M17 26v4" stroke="#C98F00" stroke-width="1.8" stroke-linecap="round" />
        <circle cx="22" cy="8" r="1" fill="#1B2A4A" />
        <path d="M27 9l3 1-3 1" fill="#C98F00" />
      </g>
    </svg>
  );
}

/** Ch3: slide the bowl; kecap & kerupuk in, daun bawang out. */
export function Ch3MieAyam({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const arena = useRef<HTMLDivElement>(null);
  const s = useRef({ t: 0, next: 0.5, id: 0, items: [] as Item[], bowl: 0.5, kecap: 0, kerupuk: 0, bad: 0, done: false });
  const [, render] = useState(0);
  const [miss, setMiss] = useState<{ n: number; text: string } | null>(null);
  const [won, setWon] = useState(false);

  const spawnKind = (): Kind => {
    const st = s.current;
    const r = Math.random();
    if (r < p.bad) return 'daun';
    if (r < p.bad + 0.2) return NEUTRAL[Math.floor(Math.random() * NEUTRAL.length)];
    if (st.kecap >= NEED) return 'kerupuk';
    if (st.kerupuk >= NEED) return 'kecap';
    return Math.random() < 0.5 ? 'kecap' : 'kerupuk';
  };

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.t += dt;
    if (st.t >= st.next) {
      st.items.push({ id: ++st.id, kind: spawnKind(), x: 0.08 + Math.random() * 0.84, y: -0.1 });
      st.next = st.t + p.every * (0.8 + Math.random() * 0.4);
    }
    for (const it of st.items) {
      const before = it.y;
      it.y += dt / p.fall;
      if (before < CATCH_Y && it.y >= CATCH_Y && Math.abs(it.x - st.bowl) < p.bowl / 2) {
        it.y = 9; // caught: drop it
        if (it.kind === 'kecap' && st.kecap < NEED) st.kecap++, sfx.pop();
        else if (it.kind === 'kerupuk' && st.kerupuk < NEED) st.kerupuk++, sfx.pop();
        else if (it.kind === 'daun') {
          st.bad++;
          sfx.buzz();
          shake(arena.current?.querySelector('.bowl') ?? null);
          setMiss({ n: st.bad, text: c.miss[(st.bad - 1) % c.miss.length] });
          if (st.bad >= p.limit) {
            st.done = true;
            onLose();
            return;
          }
        }
      }
    }
    st.items = st.items.filter((it) => it.y < 1.1);
    if (st.kecap >= NEED && st.kerupuk >= NEED) {
      st.done = true;
      setWon(true);
      sfx.success();
      setTimeout(onWin, 1600);
    }
    render((n) => n + 1);
  }, !paused && !won);

  const move = (e: PointerEvent) => {
    if (paused) return;
    const rect = arena.current!.getBoundingClientRect();
    const half = p.bowl / 2;
    s.current.bowl = Math.max(half, Math.min(1 - half, (e.clientX - rect.left) / rect.width));
  };

  const st = s.current;
  return (
    <div class="arena arena--warung" ref={arena} onPointerDown={move} onPointerMove={move}>
      <span class="p2awning" aria-hidden="true" />
      {/* order slip and meters share one wrapping row: side by side on wide phones, stacked on an SE */}
      <div class="p2warung__hud">
        <div class="order">
          <p class="order__title">{c.order.title}</p>
          {c.order.lines.map((l, i) => (
            <p key={i} class={i === 3 ? 'order__no' : ''}>
              {l}
            </p>
          ))}
        </div>
        <div class="p2meters">
          {(['kecap', 'kerupuk'] as const).map((k) => (
            <div class="p2meter" key={k}>
              <span>{c.meter[k]}</span>
              <span class="p2meter__dots">
                {Array.from({ length: NEED }, (_, i) => (
                  <span key={i} class={i < st[k] ? 'is-on' : ''} />
                ))}
              </span>
            </div>
          ))}
          <div class="p2meter p2meter--bad">
            <span>Daun bawang</span>
            <span>
              {st.bad}/{p.limit}
            </span>
          </div>
        </div>
      </div>
      {st.items.map((it) => (
        <span key={it.id} data-kind={it.kind} class="falling" style={{ left: `${it.x * 100}%`, top: `${it.y * 100}%` }}>
          <Topping kind={it.kind} />
        </span>
      ))}
      <div class="bowl" style={{ left: `${st.bowl * 100}%`, width: `${p.bowl * 100}%`, top: `${CATCH_Y * 100}%` }}>
        <RoosterBowl kecap={st.kecap} kerupuk={st.kerupuk} />
      </div>
      {miss && (
        <p key={miss.n} class="scribble miss-note">
          {miss.text}
        </p>
      )}
      {won && <p class="ch3__win">{c.win}</p>}
    </div>
  );
}
