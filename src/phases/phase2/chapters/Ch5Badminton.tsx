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

/** Top-down player with a racket. */
function Player({ me }: { me?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" class="player__svg" aria-hidden="true">
      <ellipse cx="24" cy="28" rx="16" ry="10" fill={me ? '#6f93d9' : '#1B2A4A'} />
      {me && <circle cx="14" cy="28" r="2" fill="#e6c46a" />}
      {me && <circle cx="33" cy="30" r="2" fill="#e6c46a" />}
      <circle cx="24" cy="22" r="9" fill={me ? '#7a3e22' : '#2b2522'} />
      <path d={me ? 'M38 26l6-10' : 'M10 26L4 36'} stroke="#56637b" stroke-width="2.5" stroke-linecap="round" />
      <ellipse cx={me ? 45 : 3} cy={me ? 12 : 40} rx="5" ry="6" fill="none" stroke="#56637b" stroke-width="2" />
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
  const inZone = st.phase === 'incoming' && st.t >= p.zone;

  return (
    <div class="arena arena--court" onPointerDown={swing}>
      <div class="court" aria-hidden="true">
        <span class="court__net" />
        <span class="court__line court__line--a" />
        <span class="court__line court__line--b" />
      </div>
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
      {visible && <span class="shuttle" style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%,-50%) scale(${0.7 + t * 0.6})` }} />}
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
