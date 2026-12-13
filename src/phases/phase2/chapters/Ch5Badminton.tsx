import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch5;
const FROM = { x: 50, y: 14 };
const RING_Y = 76;
const MISSES = 3;
const PARAMS = [
  { flight: 1.5, faster: 0.07, min: 0.85, zone: 0.74, need: 8 },
  { flight: 1.9, faster: 0.04, min: 1.1, zone: 0.66, need: 8 },
  { flight: 2.0, faster: 0.03, min: 1.2, zone: 0.62, need: 5 },
];
// taps a little before the ring still count; nobody sees the difference, everybody feels it
const GRACE = 0.12;

type Phase = 'serve' | 'incoming' | 'return' | 'missed';

// Court in arena %, drawn in perspective: the far baseline is narrower than the near one.
const NET = 40;
const side = (y: number) => 17 - (13 * (y - 3)) / 94;
const at = (u: number, y: number) => side(y) + u * (100 - 2 * side(y));
const far = (f: number) => NET - f * 37;
const near = (f: number) => NET + f * 57;
const across = (y: number, u0 = 0, u1 = 1) => `M${at(u0, y)} ${y}L${at(u1, y)} ${y}`;
const along = (u: number, y0: number, y1: number) => `M${at(u, y0)} ${y0}L${at(u, y1)} ${y1}`;
// real proportions: singles sideline 0.46/6.1 in, short service 1.98/6.7 from the net, doubles long service 0.76 m off the back
const LINES = [
  ...[0, 0.075, 0.925, 1].map((u) => along(u, 3, 97)),
  ...[far, near].flatMap((h) => [across(h(0.296)), across(h(0.887)), across(h(1)), along(0.5, h(0.296), h(1))]),
].join('');

function Court() {
  return (
    <svg class="court" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d={`M${at(0, 3)} 3L${at(1, 3)} 3L${at(1, 97)} 97L${at(0, 97)} 97z`} fill="#2f8a5e" />
      <path d={LINES} class="court__lines" />
      {/* net: mesh band standing up from the line, posts at both ends */}
      <path d={`M${at(0, NET) - 2} ${NET - 5}L${at(1, NET) + 2} ${NET - 5}L${at(1, NET) + 2} ${NET}L${at(0, NET) - 2} ${NET}z`} fill="rgba(20,30,40,0.35)" />
      <path d={Array.from({ length: 40 }, (_, i) => `M${at(0, NET) - 2 + (i * (at(1, NET) - at(0, NET) + 4)) / 39} ${NET - 5}v5`).join('')} class="court__mesh" />
      <path d={`M${at(0, NET) - 2} ${NET - 5}L${at(1, NET) + 2} ${NET - 5}`} class="court__tape" />
      <path d={`M${at(0, NET) - 2} ${NET}v-6M${at(1, NET) + 2} ${NET}v-6`} class="court__post" />
    </svg>
  );
}

/** Shuttlecock, cork at the bottom of its box. */
function Shuttle() {
  return (
    <svg viewBox="0 0 20 26" class="shuttle__svg">
      <path d="M2 2h16l-4 15H6z" fill="#fff" stroke="#9aa6b8" stroke-width="1" stroke-linejoin="round" />
      <path d="M6 2l2 15M10 2v15M14 2l-2 15M4 8h12" stroke="#c4cdd8" stroke-width="0.8" />
      <rect x="5.5" y="15.5" width="9" height="2.5" rx="1" fill="#d62839" />
      <circle cx="10" cy="21" r="4.5" fill="#f4ecdc" stroke="#1B2A4A" stroke-width="1.2" />
    </svg>
  );
}

/** Top-down. Sheilla has her back to us (ponytail), the opponent faces us. */
function Player({ me }: { me?: boolean }) {
  const shirt = me ? '#e0607a' : '#1B2A4A';
  const hair = me ? '#7a3e22' : '#1f1b19';
  return (
    <svg viewBox="0 0 56 56" class="player__svg" aria-hidden="true">
      <ellipse cx="28" cy="46" rx="18" ry="5" fill="rgba(0,0,0,0.22)" />
      <ellipse cx="9" cy="31" rx="4" ry="5" fill="#e9b48f" />
      <ellipse cx="47" cy="27" rx="4" ry="5" fill="#e9b48f" />
      <ellipse cx="28" cy="32" rx="17" ry="10" fill={shirt} />
      <path d="M20 26q8 4 16 0" stroke="rgba(255,255,255,0.5)" stroke-width="1.5" fill="none" />
      {/* racket up in the right hand */}
      <path d="M47 24l2-9" stroke="#1B2A4A" stroke-width="2.5" stroke-linecap="round" />
      <ellipse cx="50" cy="8" rx="5" ry="7" fill="rgba(255,255,255,0.25)" stroke="#1B2A4A" stroke-width="2" />
      <path d="M47 6h6M47 9h6M47 12h6M48 3v10M50 2v12M52 3v10" stroke="#fff" stroke-width="0.6" />
      <circle cx="28" cy="24" r="9" fill={me ? hair : '#e9b48f'} />
      {me ? (
        <>
          <path d="M28 31q-2 6 0 10q2-4 0-10z" fill={hair} stroke={hair} stroke-width="3" stroke-linejoin="round" />
          <circle cx="28" cy="31" r="1.8" fill="#ffd27a" />
        </>
      ) : (
        <path d="M19 23a9 9 0 0 1 18 0q-9-5-18 0z" fill={hair} />
      )}
    </svg>
  );
}

/** Ch5: rally. Tap when the shuttle is inside the green ring. */
export function Ch5Badminton({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const s = useRef({ phase: 'serve' as Phase, t: 0, wait: 0.8, flight: p.flight, tx: 50, hits: 0, misses: 0, done: false });
  const [, render] = useState(0);
  const [say, setSay] = useState<{ n: number; text: string; bad?: boolean } | null>(null);
  const [won, setWon] = useState(false);

  const serve = () => {
    const st = s.current;
    st.phase = 'incoming';
    st.t = 0;
    st.tx = 28 + Math.random() * 44;
  };

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    if (st.phase === 'serve' || st.phase === 'missed') {
      st.wait -= dt;
      if (st.wait <= 0) serve();
    } else if (st.phase === 'incoming') {
      st.t += dt / st.flight;
      if (st.t > 1.08) {
        st.misses += 1;
        sfx.buzz();
        setSay({ n: Date.now(), text: c.miss, bad: true });
        if (st.misses >= MISSES) {
          st.done = true;
          onLose();
          return;
        }
        st.phase = 'missed';
        st.wait = 0.9;
      }
    } else if (st.phase === 'return') {
      st.t -= dt / 0.45;
      if (st.t <= 0) {
        st.phase = 'serve';
        st.wait = 0.25;
      }
    }
    render((n) => n + 1);
  }, !paused && !won);

  const swing = () => {
    const st = s.current;
    if (st.done || paused || st.phase !== 'incoming' || st.t < p.zone - GRACE) return;
    st.hits += 1;
    st.phase = 'return';
    st.t = 1;
    st.flight = Math.max(p.min, st.flight - p.faster);
    sfx.pop();
    setSay({ n: Date.now(), text: c.hit[Math.min(c.hit.length - 1, Math.floor((st.hits - 1) / 3))] });
    if (st.hits >= p.need) {
      st.done = true;
      setWon(true);
      sfx.success();
      setTimeout(onWin, 2600);
    }
    render((n) => n + 1);
  };

  const st = s.current;
  const t = Math.max(0, Math.min(1.08, st.t));
  const visible = st.phase === 'incoming' || st.phase === 'return';
  const x = FROM.x + (st.tx - FROM.x) * t;
  const y = FROM.y + (RING_Y - FROM.y) * t;
  // cork leads: pointing at Sheilla on the way in, back at the net on the way out
  const tilt = (-Math.atan2(st.tx - FROM.x, RING_Y - FROM.y) * 180) / Math.PI + (st.phase === 'return' ? 180 : 0);
  const inZone = st.phase === 'incoming' && st.t >= p.zone;

  return (
    <div class="arena arena--court" onPointerDown={swing}>
      <Court />
      <span class="player player--opp" style={{ left: `${FROM.x}%`, top: `${FROM.y - 4}%` }}>
        <Player />
        <span class="player__tag">{c.opponent}</span>
      </span>
      {/* ring and Sheilla slide with transform on a full-width layer */}
      <span class="court-track" style={{ transform: `translateX(${st.tx}%)` }}>
        <span class={`ring${inZone ? ' is-hot' : ''}`} style={{ top: `${RING_Y}%` }} />
        <span class="player player--me" style={{ top: `${RING_Y + 10}%` }}>
          <Player me />
        </span>
      </span>
      {visible && (
        <span class="shuttle" style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) rotate(${tilt}deg) scale(${0.7 + t * 0.6})` }}>
          <Shuttle />
        </span>
      )}
      <p class="rally-count">
        {c.counter(st.hits, p.need)}
        <span class="lives" aria-label={`${MISSES - st.misses} nyawa`}>
          {Array.from({ length: MISSES }, (_, i) => (
            <span key={i} class={i < MISSES - st.misses ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      {say && (
        <span key={say.n} class={`rally-say${say.bad ? ' is-bad' : ''}`}>
          {say.text}
        </span>
      )}
      {won && (
        <div class="ch5__win">
          <p>{c.win}</p>
          <p class="scribble">{c.winCencih}</p>
        </div>
      )}
    </div>
  );
}
