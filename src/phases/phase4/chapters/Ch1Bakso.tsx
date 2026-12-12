import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch1;
const N = 10;
// interval between spoons, travel time to the bowl, wiggle warning before moving, steals to lose, chew time
const PARAMS = [
  { interval: 2.4, travel: 1.5, warn: 0.35, limit: 3, chew: 0.55 },
  { interval: 3.6, travel: 2.1, warn: 0.75, limit: 3, chew: 0.45 },
  { interval: 4.6, travel: 2.8, warn: 0.9, limit: 5, chew: 0.35 },
];

interface Ball {
  id: number;
  x: number; // % of the bowl box
  y: number;
  gone: boolean;
}
interface Spoon {
  id: number;
  target: number;
  from: { x: number; y: number };
  t: number; // seconds since spawn
  swatted: number; // seconds since swat, -1 = not swatted
}

const balls0 = (): Ball[] =>
  Array.from({ length: N }, (_, i) => {
    const ring = i < 7 ? 1 : 0.42;
    const a = (i < 7 ? i / 7 : (i - 7) / 3) * Math.PI * 2 + (i < 7 ? 0.2 : 0.9);
    return { id: i, x: 50 + Math.cos(a) * 25 * ring, y: 50 + Math.sin(a) * 25 * ring, gone: false };
  });

/** Ch1: eat the bakso before Cencih's spoon gets it. Tap bakso to eat, tap the spoon to swat it. */
export function Ch1Bakso({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const [balls, setBalls] = useState(balls0);
  const [spoons, setSpoons] = useState<Spoon[]>([]);
  const [stolen, setStolen] = useState(0);
  const [say, setSay] = useState<string | null>(null);
  const [chewing, setChewing] = useState(0);
  const [over, setOver] = useState<'won' | 'lost' | null>(null);
  const clock = useRef({ next: 1.2, id: 0 });

  const left = balls.filter((b) => !b.gone);

  const end = (r: 'won' | 'lost') => {
    if (over) return;
    setOver(r);
    if (r === 'won') {
      sfx.success();
      setTimeout(onWin, 2000);
    } else setTimeout(onLose, 900);
  };

  useLoop((dt) => {
    if (over) return;
    if (chewing > 0) setChewing(Math.max(0, chewing - dt));
    const k = clock.current;
    k.next -= dt;
    let sp = spoons.map((s) => ({ ...s, t: s.t + dt, swatted: s.swatted >= 0 ? s.swatted + dt : -1 }));
    if (k.next <= 0 && left.length) {
      k.next = p.interval;
      const target = left[Math.floor(Math.random() * left.length)].id;
      const a = Math.random() * Math.PI * 2;
      sp.push({ id: ++k.id, target, from: { x: 50 + Math.cos(a) * 75, y: 50 + Math.sin(a) * 75 }, t: 0, swatted: -1 });
    }
    let steals = 0;
    const taken: number[] = [];
    sp = sp.filter((s) => {
      if (s.swatted >= 0) return s.swatted < 0.4;
      const b = balls.find((x) => x.id === s.target);
      if (!b || b.gone) {
        // its bakso got eaten: Cencih pretends nothing happened and leaves
        return false;
      }
      if (s.t >= p.warn + p.travel) {
        taken.push(s.target);
        steals += 1;
        return false;
      }
      return true;
    });
    setSpoons(sp);
    if (steals) {
      sfx.buzz();
      setBalls((bs) => bs.map((b) => (taken.includes(b.id) ? { ...b, gone: true } : b)));
      const n = stolen + steals;
      setStolen(n);
      setSay(c.steal);
      setTimeout(() => setSay(null), 1200);
      if (n >= p.limit) end('lost');
    }
  }, !paused && !over);

  useEffect(() => {
    if (!over && left.length === 0 && stolen < p.limit) end('won');
  }, [left.length]);

  const eat = (id: number) => {
    if (paused || over || chewing > 0) return;
    setBalls((bs) => bs.map((b) => (b.id === id ? { ...b, gone: true } : b)));
    setChewing(p.chew);
    sfx.pop();
  };

  const swat = (id: number) => {
    if (paused || over) return;
    setSpoons((sp) => sp.map((s) => (s.id === id && s.swatted < 0 ? { ...s, swatted: 0 } : s)));
    sfx.tick();
    setSay(c.swat);
    setTimeout(() => setSay(null), 500);
  };

  return (
    <div class="arena arena--bakso">
      <p class="quiz__counter">
        {c.stolen(stolen, p.limit)}
        <span class="lives" aria-hidden="true">
          {Array.from({ length: p.limit }, (_, i) => (
            <span key={i} class={i < p.limit - stolen ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      <div class="mangkok">
        <svg class="mangkok__svg" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" fill="#f4f1e6" stroke="#1B2A4A" stroke-width="1.5" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="#2E7DCF" stroke-width="1.2" stroke-dasharray="3 3" />
          <circle cx="50" cy="50" r="38" fill="#c98a4b" />
          <circle cx="50" cy="50" r="38" fill="url(#kuah)" />
          <defs>
            <radialGradient id="kuah">
              <stop offset="0.6" stop-color="#d9a066" stop-opacity="0" />
              <stop offset="1" stop-color="#a86a32" stop-opacity="0.6" />
            </radialGradient>
          </defs>
          {[20, 34, 66, 78].map((x, i) => (
            <circle key={x} cx={x} cy={i % 2 ? 72 : 30} r="1.6" fill="#3f8f3a" />
          ))}
        </svg>
        <span class="mangkok__steam" aria-hidden="true" />
        {balls.map((b) =>
          b.gone ? null : (
            <button type="button" key={b.id} class={`bakso${chewing > 0 ? ' is-wait' : ''}`} style={{ left: `${b.x}%`, top: `${b.y}%` }} onPointerDown={() => eat(b.id)} aria-label="bakso" />
          ),
        )}
        {spoons.map((s) => {
          const b = balls.find((x) => x.id === s.target)!;
          const moving = Math.max(0, s.t - p.warn) / p.travel;
          const f = s.swatted >= 0 ? Math.max(0, 1 - s.swatted * 4) * 0.4 : Math.min(1, moving);
          const x = s.from.x + (b.x - s.from.x) * f;
          const y = s.from.y + (b.y - s.from.y) * f;
          const ang = (Math.atan2(b.y - s.from.y, b.x - s.from.x) * 180) / Math.PI;
          const wiggle = s.t < p.warn && s.swatted < 0;
          return (
            <button
              type="button"
              key={s.id}
              class={`spoon${wiggle ? ' is-warn' : ''}${s.swatted >= 0 ? ' is-swat' : ''}`}
              style={{ left: `${x}%`, top: `${y}%`, transform: `translate(-50%, -50%) rotate(${ang}deg)` }}
              onPointerDown={() => swat(s.id)}
              aria-label="sendok Cencih"
            >
              <svg viewBox="0 0 80 24" aria-hidden="true">
                <rect x="0" y="9" width="52" height="6" rx="3" fill="#b9c2cf" stroke="#6c7889" stroke-width="1" />
                <ellipse cx="64" cy="12" rx="14" ry="10" fill="#d6dde6" stroke="#6c7889" stroke-width="1" />
              </svg>
            </button>
          );
        })}
      </div>
      <p class="bakso__sub scribble">{c.sub}</p>
      {say && <p class={`quiz__say${say === c.steal ? ' is-bad' : ''}`}>{say}</p>}
      {over === 'won' && (
        <div class="ch-win">
          <p>{c.win}</p>
        </div>
      )}
    </div>
  );
}
