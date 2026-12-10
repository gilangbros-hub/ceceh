import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { shake } from '../../../core/motion';

const c = copy.ch2;
const SURVIVE = 25;
const LEVEL_EVERY = 5;
const PLAYER_Y = 0.84;
const PARAMS = [
  { lanes: 3, fall: 2.6, every: 0.95, hits: 3 },
  { lanes: 2, fall: 3.2, every: 1.4, hits: 3 },
  { lanes: 2, fall: 3.2, every: 1.5, hits: 5 },
];

interface Pop {
  id: number;
  lane: number;
  y: number;
  text: string;
}

/** Cartoon chat avatar. Two big front teeth, by request. */
export function GisongIcon() {
  return (
    <svg class="gisong-icon" viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#FFC53D" stroke="#1B2A4A" stroke-width="2" />
      <circle cx="11" cy="12" r="2" fill="#1B2A4A" />
      <circle cx="21" cy="12" r="2" fill="#1B2A4A" />
      <path d="M9 19 Q16 25 23 19" fill="none" stroke="#1B2A4A" stroke-width="2" stroke-linecap="round" />
      <rect x="12.5" y="19.5" width="3.2" height="5.5" rx="1" fill="#fff" stroke="#1B2A4A" stroke-width="1.2" />
      <rect x="16.3" y="19.5" width="3.2" height="5.5" rx="1" fill="#fff" stroke="#1B2A4A" stroke-width="1.2" />
    </svg>
  );
}

/** Drawn warning sign (no emoji). */
function WarnIcon() {
  return (
    <svg class="warn-icon" viewBox="0 0 20 18" aria-hidden="true">
      <path d="M10 1.5L19 16.5H1z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
      <path d="M10 6.5v4.5" stroke="#fff" stroke-width="2" stroke-linecap="round" />
      <circle cx="10" cy="13.8" r="1.1" fill="#fff" />
    </svg>
  );
}

/** Sheilla seen from above, dressed like her photo: auburn hair, blue cardigan with yellow flowers. */
function SheillaTop() {
  return (
    <svg class="runner__svg" viewBox="0 0 48 48" aria-hidden="true">
      <ellipse cx="24" cy="30" rx="20" ry="12" fill="#6f93d9" />
      <circle cx="12" cy="30" r="2.4" fill="#e6c46a" />
      <circle cx="36" cy="31" r="2.4" fill="#e6c46a" />
      <path d="M12 24c0-9 6-14 12-14s12 5 12 14c0 6-3 10-4 12H16c-1-2-4-6-4-12z" fill="#7a3e22" />
      <path d="M17 17q7-6 14 0" fill="none" stroke="#9a5634" stroke-width="2" stroke-linecap="round" />
    </svg>
  );
}

/** Ch2: lane runner. Dodge Gisong's chats while the antivirus panics harder and harder. */
export function Ch2Gisong({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const arena = useRef<HTMLDivElement>(null);
  const s = useRef({ t: 0, next: 0.8, id: 0, pops: [] as Pop[], lane: Math.floor(p.lanes / 2), hits: 0, safeUntil: 0, level: 0, asked: false, done: false, msg: 0 });
  const [, render] = useState(0);
  const [ask, setAsk] = useState(false);
  const [hitFloat, setHitFloat] = useState(0);
  const [won, setWon] = useState(false);

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.t += dt;
    const level = Math.min(4, Math.floor(st.t / LEVEL_EVERY));
    if (level !== st.level) {
      st.level = level;
      sfx.buzz();
      if (level === 3 && !st.asked) {
        st.asked = true;
        sfx.siren();
        setAsk(true);
      }
    }
    if (st.t >= st.next && st.t < SURVIVE - 1.5) {
      // never block every lane at once
      const lane = Math.floor(Math.random() * p.lanes);
      st.pops.push({ id: ++st.id, lane, y: -0.12, text: c.pops[st.msg++ % c.pops.length] });
      st.next = st.t + p.every * (0.75 + Math.random() * 0.5);
    }
    for (const o of st.pops) o.y += dt / p.fall;
    for (const o of st.pops) {
      if (o.lane === st.lane && Math.abs(o.y - PLAYER_Y) < 0.07 && st.t > st.safeUntil) {
        st.hits += 1;
        st.safeUntil = st.t + 1;
        o.y = 2;
        shake(arena.current);
        sfx.buzz();
        setHitFloat((n) => n + 1);
        if (st.hits >= p.hits) {
          st.done = true;
          onLose();
          return;
        }
      }
    }
    st.pops = st.pops.filter((o) => o.y < 1.15);
    if (st.t >= SURVIVE) {
      st.done = true;
      setWon(true);
      sfx.success();
      setTimeout(onWin, 3200);
    }
    render((n) => n + 1);
  }, !paused && !ask && !won);

  const steer = (e: PointerEvent) => {
    const st = s.current;
    if (st.done || ask || paused) return;
    const rect = arena.current!.getBoundingClientRect();
    const dir = e.clientX - rect.left < rect.width / 2 ? -1 : 1;
    st.lane = Math.max(0, Math.min(p.lanes - 1, st.lane + dir));
    sfx.tick();
    render((n) => n + 1);
  };

  const st = s.current;
  const lw = 100 / p.lanes;
  const av = st.level > 0 ? c.av[st.level - 1] : null;

  return (
    <div class={`arena arena--road${st.level >= 4 ? ' is-critical' : ''}`} ref={arena} onPointerDown={steer}>
      <div class={`av av--${av?.level ?? 'scan'}`}>
        <span class="av__bar">
          <span>Antivirus Hati</span>
          <span class="av__file">{c.file}</span>
        </span>
        <span class="av__text">
          {av && <WarnIcon />}
          {av?.text ?? c.scan}
        </span>
        {av?.sub && <span class="av__sub">{av.sub}</span>}
      </div>
      {Array.from({ length: p.lanes - 1 }, (_, i) => (
        <span key={i} class="lane-line" style={{ left: `${lw * (i + 1)}%` }} />
      ))}
      {st.pops.map((o) => (
        <div key={o.id} class="chat-pop" style={{ left: `${o.lane * lw + lw / 2}%`, top: `${o.y * 100}%`, width: `${lw - 4}%` }}>
          <GisongIcon />
          <span>{o.text}</span>
        </div>
      ))}
      {/* the track is as wide as the arena, so translateX(%) moves by arena width: no layout animation */}
      <div class="runner-track" style={{ transform: `translateX(${st.lane * lw + lw / 2}%)` }}>
        <div class={`runner${st.t < st.safeUntil ? ' is-hit' : ''}`} style={{ top: `${PLAYER_Y * 100}%` }}>
          <SheillaTop />
        </div>
      </div>
      {hitFloat > 0 && (
        <span key={hitFloat} class="hit-float">
          {c.hit}
        </span>
      )}
      <div class="lives ch2__lives" aria-label={`${p.hits - st.hits} nyawa`}>
        {Array.from({ length: p.hits }, (_, i) => (
          <span key={i} class={i < p.hits - st.hits ? 'is-on' : ''} />
        ))}
      </div>
      {ask && (
        <div class="ask" onPointerDown={(e) => e.stopPropagation()}>
          <div class="ask__card">
            <GisongIcon />
            <p class="ask__title">{c.ask.title}</p>
            <div class="ask__actions">
              <button type="button" class="ask__yes" onClick={(e) => shake(e.currentTarget as Element)}>
                {c.ask.yes}
              </button>
              <button type="button" class="ask__no" onClick={() => setAsk(false)}>
                {c.ask.no}
              </button>
            </div>
          </div>
        </div>
      )}
      {won && (
        <div class="firewall">
          <p class="firewall__title">{c.win.title}</p>
          <p class="firewall__sub">{c.win.sub}</p>
          <p class="scribble firewall__cencih">{c.win.cencih}</p>
        </div>
      )}
    </div>
  );
}
