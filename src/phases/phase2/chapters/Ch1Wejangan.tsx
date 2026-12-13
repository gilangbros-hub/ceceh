import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { Person } from '../../phase3/chapters/People';

const c = copy.ch1;
const DURATION = 30;
const JUMBO_AT = 25;
const PARAMS = [
  { every: 1.05, rise: 4.2, limit: 5, jumboTaps: 3 },
  { every: 1.5, rise: 5.8, limit: 5, jumboTaps: 1 },
  { every: 1.7, rise: 6.5, limit: 8, jumboTaps: 1 },
];
const TOP = 4;
const BOTTOM = 78;

interface Bubble {
  id: number;
  x: number;
  y: number;
  text: string;
  from: 'pak' | 'bu';
  repeat: boolean;
  stuck: boolean;
}

interface Reply {
  id: number;
  x: number;
  y: number;
  text: string;
}

/** Jakarta skyline strip, drawn twice so it can scroll without a seam. */
function Skyline({ y, h, fill }: { y: number; h: number; fill: string }) {
  const blocks = [
    [0, 34, 18], [20, 52, 14], [36, 26, 22], [60, 44, 12], [74, 62, 16], [92, 30, 20],
    [114, 48, 14], [130, 22, 18], [150, 56, 12], [164, 36, 22], [188, 28, 16], [206, 46, 14],
  ];
  return (
    <g fill={fill}>
      {[0, 220].map((dx) =>
        blocks.map(([x, bh, w]) => <rect key={`${dx}-${x}`} x={x + dx} y={y + h - (bh * h) / 62} width={w} height={(bh * h) / 62} rx="1" />),
      )}
    </g>
  );
}

/** Opening: the drive to Lebak Bulus, seen from the roadside. 6 s, tap to skip. */
export function Ch1Opening({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 6000);
    return () => clearTimeout(t);
  }, []);
  return (
    <button type="button" class="opening" onClick={onDone}>
      <svg class="p2drive" viewBox="0 0 320 180" aria-hidden="true">
        <defs>
          {/* side windows, front to back; Pak Odoy drives on the far (right) side */}
          <clipPath id="p2drive-front">
            <path d="M168 86V64h26l22 22z" />
          </clipPath>
          <clipPath id="p2drive-back">
            <path d="M116 86l4-22h40v22z" />
          </clipPath>
        </defs>
        <rect width="320" height="180" fill="#d7ecf3" />
        <circle cx="262" cy="34" r="14" fill="#fff4dc" />
        <g class="p2drive__far">
          <Skyline y={60} h={62} fill="#b9cfdc" />
        </g>
        <g class="p2drive__near">
          <Skyline y={84} h={44} fill="#9fb6c6" />
        </g>
        <rect y="128" width="320" height="52" fill="#56637b" />
        <rect y="126" width="320" height="4" fill="#c4d2dc" />
        <path class="p2drive__dash" d="M0 156H340" stroke="#fff" stroke-width="3" stroke-dasharray="20 16" />
        <g class="p2drive__sign">
          <rect x="0" y="0" width="4" height="96" fill="#56637b" />
          <rect x="-42" y="10" width="88" height="26" rx="3" fill="#2e9e6b" stroke="#fff" stroke-width="1.5" />
          <text x="2" y="27" text-anchor="middle" class="p2drive__signtext">{c.sign}</text>
        </g>
        <g class="p2drive__car">
          <ellipse cx="160" cy="132" rx="78" ry="5" fill="rgba(27,42,74,0.18)" />
          {/* body: the family's white Polo, a hatchback facing right; no badge */}
          <path d="M96 122V98c0-8 10-30 20-38 3-3 6-4 10-4h67c6 0 10 2 14 6l24 24 22 6c6 2 9 6 9 12v18z" fill="#fbfcfd" stroke="#1b2a4a" stroke-width="3" stroke-linejoin="round" />
          <path d="M104 90q4-14 10-22l2 22z" fill="#9fb4c6" />
          <path d="M102 104h158" stroke="#d5dde5" stroke-width="2" />
          {/* windows with the family inside */}
          <path d="M116 86l4-22h40v22z" fill="#cfe5ee" />
          <path d="M168 86V64h26l22 22z" fill="#cfe5ee" />
          <g clip-path="url(#p2drive-back)">
            <Person look="sheilla" box={[118, 58, 36, 40]} />
          </g>
          <g clip-path="url(#p2drive-front)">
            <Person look="odoy" box={[196, 62, 26, 29]} />
            <Person look="ance" box={[172, 60, 32, 36]} />
          </g>
          <path d="M116 86l4-22h40v22zM168 86V64h26l22 22z" fill="none" stroke="#1b2a4a" stroke-width="3" stroke-linejoin="round" />
          <path d="M164 58v62" stroke="#1b2a4a" stroke-width="2" />
          <rect x="140" y="92" width="12" height="3" rx="1.5" fill="#1b2a4a" />
          <rect x="196" y="92" width="12" height="3" rx="1.5" fill="#1b2a4a" />
          <path d="M260 98h8" stroke="#ffc53d" stroke-width="5" stroke-linecap="round" />
          <rect x="96" y="98" width="6" height="8" rx="2" fill="#d62839" />
          {[130, 230].map((x) => (
            <g key={x} transform={`translate(${x} 122)`}>
              <circle r="15" fill="#1b2a4a" />
              <g class="p2drive__wheel">
                <circle r="8" fill="#c4d2dc" />
                <path d="M0-8V8M-8 0H8" stroke="#8494a8" stroke-width="2" />
              </g>
            </g>
          ))}
        </g>
      </svg>
      <p class="opening__line">{c.opening[0]}</p>
      <p class="opening__line opening__line--2">{c.opening[1]}</p>
      <span class="opening__skip">tap buat skip</span>
    </button>
  );
}

/**
 * The view from the back seat: windshield onto the road to Lebak Bulus, Pak Odoy driving on the
 * right (his eyes in the rear-view mirror), Bu Ance turned round over her seat to give advice.
 */
function Cabin() {
  return (
    <svg class="p2cabin" viewBox="0 0 300 480" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <clipPath id="p2cabin-glass">
          <path d="M22 34Q150 14 278 34L292 214Q150 226 8 214z" />
        </clipPath>
        <clipPath id="p2cabin-mirror">
          <rect x="112" y="32" width="76" height="22" rx="8" />
        </clipPath>
      </defs>
      {/* roof lining */}
      <rect width="300" height="480" fill="#3b4252" />
      {/* outside: sky, skyline, toll road with lanes rushing at us */}
      <g clip-path="url(#p2cabin-glass)">
        <rect width="300" height="230" fill="#cfe8f2" />
        <Skyline y={78} h={50} fill="#a9c1d1" />
        <rect y="126" width="300" height="104" fill="#b9d8a8" />
        <path d="M138 126h24l130 104H8z" fill="#8a96a8" />
        <path class="p2cabin__lane" d="M150 128L150 230" stroke="#fff" stroke-width="4" stroke-dasharray="14 12" />
        <path class="p2cabin__lane" d="M144 128L70 230M156 128L230 230" stroke="#e9eef3" stroke-width="2" stroke-dasharray="10 10" />
        {/* car ahead */}
        <g transform="translate(160 146)">
          <rect x="-16" y="0" width="32" height="18" rx="5" fill="#d62839" />
          <rect x="-11" y="-6" width="22" height="9" rx="3" fill="#a81f2d" />
          <rect x="-14" y="8" width="5" height="3" rx="1" fill="#ffc53d" />
          <rect x="9" y="8" width="5" height="3" rx="1" fill="#ffc53d" />
          <rect x="-15" y="17" width="6" height="4" rx="1" fill="#1b2a4a" />
          <rect x="9" y="17" width="6" height="4" rx="1" fill="#1b2a4a" />
        </g>
        {/* overhead sign on a gantry */}
        <rect x="178" y="64" width="4" height="64" fill="#56637b" />
        <rect x="270" y="64" width="4" height="64" fill="#56637b" />
        <rect x="176" y="70" width="100" height="5" fill="#56637b" />
        <rect x="186" y="56" width="80" height="30" rx="3" fill="#2e9e6b" stroke="#fff" stroke-width="1.5" />
        <text x="226" y="76" text-anchor="middle" class="p2cabin__signtext">{c.sign}</text>
      </g>
      {/* pillars and the top edge of the glass */}
      <path d="M22 34Q150 14 278 34L292 214Q150 226 8 214z" fill="none" stroke="#2a303c" stroke-width="10" stroke-linejoin="round" />
      {/* rear-view mirror: Pak Odoy keeps an eye on the back seat */}
      <rect x="146" y="18" width="8" height="14" fill="#2a303c" />
      <rect x="108" y="28" width="84" height="30" rx="11" fill="#2a303c" />
      <rect x="112" y="32" width="76" height="22" rx="8" fill="#e3eef4" />
      <g clip-path="url(#p2cabin-mirror)">
        <Person look="odoy" box={[114, 6, 72, 81]} />
      </g>
      {/* dashboard */}
      <path d="M0 206Q150 186 300 206V290H0z" fill="#2e3a54" />
      <path d="M0 206Q150 186 300 206" fill="none" stroke="#45526e" stroke-width="3" />
      <rect x="128" y="214" width="44" height="12" rx="4" fill="#1b2a4a" />
      <path d="M134 220h32" stroke="#45526e" stroke-width="2" stroke-dasharray="3 3" />
      <rect x="20" y="218" width="40" height="10" rx="4" fill="#1b2a4a" />
      <circle cx="214" cy="226" r="14" fill="#1b2a4a" />
      <path d="M206 228a8 8 0 0 1 16 0" fill="none" stroke="#ffc53d" stroke-width="2" />
      {/* steering wheel, right-hand drive */}
      <circle cx="222" cy="266" r="48" fill="none" stroke="#1b2a4a" stroke-width="11" />
      {/* Pak Odoy from behind: black hair over the headrest, batik shoulders either side of his seat */}
      <path d="M176 330c4-26 22-38 46-38s42 12 46 38z" fill="#1f2330" />
      <path d="M182 318c3-2 6 2 9 0M254 318c3-2 6 2 9 0" stroke="#e9e6df" stroke-width="1.4" fill="none" stroke-linecap="round" />
      <rect x="211" y="268" width="22" height="30" rx="6" fill="#e2b08c" />
      <circle cx="196" cy="248" r="7" fill="#e2b08c" />
      <circle cx="248" cy="248" r="7" fill="#e2b08c" />
      <ellipse cx="222" cy="240" rx="27" ry="31" fill="#241f1c" stroke="#5a504a" stroke-width="1.5" />
      <path d="M204 226c6-9 30-9 36 0M208 240c4-4 24-4 28 0" fill="none" stroke="#4a423d" stroke-width="2.5" stroke-linecap="round" />
      {/* seats */}
      <g fill="#5d6675">
        <rect x="190" y="270" width="64" height="40" rx="14" />
        <rect x="178" y="306" width="88" height="200" rx="26" />
        <rect x="36" y="306" width="88" height="200" rx="26" />
      </g>
      <g fill="none" stroke="#4b5363" stroke-width="2">
        <path d="M222 318v170M194 330v150M250 330v150" />
        <path d="M80 360v130M52 372v110M108 372v110" />
      </g>
      {/* Bu Ance, turned round over her seat */}
      <Person look="ance" box={[30, 214, 100, 112]} />
      <rect x="36" y="306" width="88" height="22" rx="11" fill="#5d6675" />
      <ellipse cx="108" cy="310" rx="9" ry="6" fill="#f3cfb0" />
      <path d="M102 308h12" stroke="#e2b08c" stroke-width="1.2" />
    </svg>
  );
}

/** Ch1: tap the advice bubbles ("Iya, Pak") before they pile up at the top. */
export function Ch1Wejangan({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const s = useRef({ t: 0, nextSpawn: 0.4, id: 0, bubbles: [] as Bubble[], seen: {} as Record<string, number>, jumbo: false, jumboLeft: p.jumboTaps, done: false, order: 0 });
  const [, render] = useState(0);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [ending, setEnding] = useState(false);

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.t += dt;
    if (st.t < JUMBO_AT && st.t >= st.nextSpawn) {
      const text = c.bubbles[st.order % c.bubbles.length];
      const from: Bubble['from'] = Math.random() < 0.5 ? 'pak' : 'bu';
      st.order += 1 + (Math.random() < 0.35 ? 1 : 0);
      st.seen[text] = (st.seen[text] ?? 0) + 1;
      // Indonesian cars: driver on the right. Pak Odoy drives, Bu Ance sits left.
      const x = from === 'pak' ? 34 + Math.random() * 8 : 2 + Math.random() * 20;
      st.bubbles.push({ id: ++st.id, x, y: BOTTOM, text, from, repeat: st.seen[text] >= 3, stuck: false });
      st.nextSpawn = st.t + p.every * (0.8 + Math.random() * 0.4);
    }
    if (st.t >= JUMBO_AT && !st.jumbo) st.jumbo = true;
    const speed = (BOTTOM - TOP) / p.rise;
    for (const b of st.bubbles) {
      if (b.stuck) continue;
      b.y -= speed * dt;
      if (b.y <= TOP) {
        b.y = TOP;
        b.stuck = true;
        sfx.tick();
      }
    }
    if (st.bubbles.filter((b) => b.stuck).length >= p.limit) {
      st.done = true;
      onLose();
      return;
    }
    render((n) => n + 1);
  }, !paused && !ending);

  const pop = (b: Bubble) => {
    const st = s.current;
    if (st.done) return;
    st.bubbles = st.bubbles.filter((x) => x !== b);
    sfx.pop();
    const r = { id: b.id, x: b.x, y: b.y, text: c.reply[b.from] };
    setReplies((rs) => [...rs, r]);
    setTimeout(() => setReplies((rs) => rs.filter((x) => x !== r)), 900);
    render((n) => n + 1);
  };

  const tapJumbo = () => {
    const st = s.current;
    if (st.done || !st.jumbo) return;
    st.jumboLeft -= 1;
    sfx.pop();
    if (st.jumboLeft > 0) return render((n) => n + 1);
    st.done = true;
    st.bubbles = [];
    setEnding(true);
    sfx.ding();
    setTimeout(onWin, 2200);
  };

  const st = s.current;
  const stuck = st.bubbles.filter((b) => b.stuck).length;
  const progress = ending ? 1 : Math.min(1, st.t / DURATION);

  return (
    <div class="arena arena--car">
      <Cabin />
      <div class="ch1__meter">
        <span class="ch1__label">{c.progress}</span>
        <span class="ch1__track">
          <span class="ch1__fill" style={{ width: `${progress * 100}%` }} />
        </span>
        <span class={`ch1__stack${stuck >= p.limit - 1 ? ' is-danger' : ''}`}>
          {stuck}/{p.limit}
        </span>
      </div>
      {st.bubbles.map((b) => (
        <button
          type="button"
          key={b.id}
          class={`bubble bubble--${b.from}${b.stuck ? ' is-stuck' : ''}`}
          style={{ left: `${b.x}%`, top: `${b.y}%` }}
          onPointerDown={() => pop(b)}
        >
          {b.text}
          {b.repeat && <span class="bubble__repeat">{c.repeat}</span>}
        </button>
      ))}
      {replies.map((r) => (
        <span key={r.id} class="reply" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
          {r.text}
        </span>
      ))}
      {st.jumbo && !ending && (
        <button type="button" class="bubble bubble--jumbo" onPointerDown={tapJumbo}>
          {c.jumbo}
          <span class="bubble__hint">
            {c.jumboHint} {st.jumboLeft > 1 ? `×${st.jumboLeft}` : ''}
          </span>
        </button>
      )}
      {ending && (
        <div class="ch1__end">
          <p class="ch1__reply">{c.jumboReply}</p>
          <p class="scribble">{c.win}</p>
        </div>
      )}
    </div>
  );
}
