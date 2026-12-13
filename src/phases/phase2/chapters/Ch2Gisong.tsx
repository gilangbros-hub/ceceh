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

/** Sheilla seen from above, dressed like her photo: auburn hair, blue cardigan with yellow flowers. Feet step. */
function SheillaTop() {
  return (
    <svg class="runner__svg" viewBox="0 0 48 56" aria-hidden="true">
      <ellipse class="runner__foot runner__foot--l" cx="18" cy="44" rx="4" ry="6" fill="#1b2a4a" />
      <ellipse class="runner__foot runner__foot--r" cx="30" cy="44" rx="4" ry="6" fill="#1b2a4a" />
      <ellipse class="runner__arm runner__arm--l" cx="6" cy="30" rx="4" ry="8" fill="#5a7bc0" />
      <ellipse class="runner__arm runner__arm--r" cx="42" cy="30" rx="4" ry="8" fill="#5a7bc0" />
      <ellipse cx="24" cy="30" rx="19" ry="12" fill="#6f93d9" />
      <path d="M20 19h8l2 22h-12z" fill="#1b2a4a" />
      {[[11, 28], [37, 31], [14, 36], [34, 24]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="2.2" fill="#e6c46a" />
      ))}
      <path d="M11 22c0-10 6-15 13-15s13 5 13 15c0 7-3 11-5 13H16c-2-2-5-6-5-13z" fill="#7a3e22" />
      <path d="M17 13q7-6 14 0M15 22q2 6 0 10M33 22q-2 6 0 10" fill="none" stroke="#9a5634" stroke-width="1.8" stroke-linecap="round" />
    </svg>
  );
}

/** One 48x160 slice of the office floor beside the walkway: desk, monitor, chair, then a plant or a printer. */
function SideTile({ id, extra }: { id: string; extra: 'plant' | 'printer' }) {
  return (
    <pattern id={id} width="48" height="160" patternUnits="userSpaceOnUse">
      <rect x="2" y="8" width="34" height="56" rx="3" fill="#c9a57a" />
      <rect x="4" y="22" width="5" height="28" rx="1" fill="#1b2a4a" />
      <rect x="12" y="30" width="12" height="7" rx="1.5" fill="#e9eef3" />
      <rect x="14" y="48" width="8" height="10" rx="1" fill="#fff" />
      <circle cx="42" cy="36" r="7" fill="#2e3a54" />
      <rect x="38" y="28" width="9" height="3" rx="1.5" fill="#1b2a4a" />
      {extra === 'plant' ? (
        <g transform="translate(22 112)">
          <circle r="11" fill="#d9b98c" />
          <circle cx="-4" cy="-3" r="6" fill="#2e9e6b" />
          <circle cx="4" cy="-2" r="6" fill="#3fb47c" />
          <circle cx="0" cy="4" r="6" fill="#2e9e6b" />
        </g>
      ) : (
        <g transform="translate(6 98)">
          <rect width="30" height="26" rx="3" fill="#e9eef3" stroke="#8494a8" stroke-width="1.5" />
          <rect x="5" y="4" width="20" height="4" rx="1" fill="#56637b" />
          <rect x="7" y="14" width="16" height="10" fill="#fff" stroke="#c4d2dc" />
        </g>
      )}
    </pattern>
  );
}

/** Lantai 3 scrolling past: carpet tiles in the middle, desks along both walls. */
function Floor({ still }: { still: boolean }) {
  return (
    <div class={`p2floor${still ? ' is-still' : ''}`} aria-hidden="true">
      <div class="p2floor__strip">
        <svg class="p2floor__side p2floor__side--l">
          <defs>
            <SideTile id="p2tile-l" extra="plant" />
          </defs>
          <rect width="100%" height="100%" fill="url(#p2tile-l)" />
        </svg>
        <svg class="p2floor__side p2floor__side--r">
          <defs>
            <SideTile id="p2tile-r" extra="printer" />
          </defs>
          <rect width="100%" height="100%" fill="url(#p2tile-r)" />
        </svg>
      </div>
    </div>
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
      <Floor still={paused || ask || won} />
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
