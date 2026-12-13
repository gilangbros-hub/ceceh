import { useRef, useState } from 'preact/hooks';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { copy } from '../copy';
import { HubWin } from '../HomeHub';
import { HIJAB, Person } from '../../phase3/chapters/People';

const SKIN = '#f3cfb0';
const HAIR = '#7a3e22';
const INK = '#2a1f1a';

/** Side-view jogger facing right, masked. The twins differ only by shirt colour. */
function Jogger({ top }: { top: string }) {
  return (
    <svg class="p5runner__svg" viewBox="0 0 40 64" aria-hidden="true">
      <g class="p5leg p5leg--b">
        <path d="M20 40l-2 11 -3 9" fill="none" stroke="#24304f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M13 59h6" stroke="#fff" stroke-width="4" stroke-linecap="round" />
      </g>
      <path class="p5arm p5arm--b" d="M20 25l-4 8 4 5" fill="none" stroke={SKIN} stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M8 10c-1 8 1 15 6 18l5-6c-3-2-4-6-3-11z" fill={HAIR} />
      <rect x="14" y="21" width="12" height="20" rx="5" fill={top} />
      <g class="p5leg p5leg--a">
        <path d="M20 40l2 11 -3 9" fill="none" stroke="#2e3b5e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M17 59h7" stroke="#fff" stroke-width="4" stroke-linecap="round" />
      </g>
      <circle cx="21" cy="13" r="8" fill={SKIN} />
      <path d="M13 13c0-7 5-10 10-9 4 1 6 3 6 6-4-1-8-1-11 2l-2 6z" fill={HAIR} />
      <path d="M21 14h8l-1 6c-2 1-5 1-7 0z" fill="#e9f3f8" stroke="#b9cbd6" stroke-width=".8" />
      <path d="M21 15l-4-1" stroke="#b9cbd6" stroke-width=".8" />
      <circle cx="25" cy="11" r="1" fill={INK} />
      <path class="p5arm p5arm--a" d="M20 25l5 7 5-3" fill="none" stroke={SKIN} stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

function Cat() {
  return (
    <svg class="p5obst__svg" viewBox="0 0 34 26" aria-hidden="true">
      <path d="M30 12c4-4 3-9 0-10" fill="none" stroke="#e08a2c" stroke-width="3" stroke-linecap="round" />
      <rect x="8" y="9" width="22" height="11" rx="5.5" fill="#f0a54a" />
      <path d="M14 10v9M19 10v9M24 10v9" stroke="#e08a2c" stroke-width="2" />
      <path d="M10 19v6M15 19v6M24 19v6M28 19v6" stroke="#f0a54a" stroke-width="3" stroke-linecap="round" />
      <circle cx="8" cy="8" r="6" fill="#f0a54a" />
      <path d="M3 5l1-5 4 3zM9 3l4-3 0 6z" fill="#f0a54a" />
      <circle cx="6" cy="7" r="1" fill={INK} />
      <path d="M2 10h3M2 12l3-1" stroke={INK} stroke-width=".6" />
    </svg>
  );
}

function Puddle() {
  return (
    <svg class="p5obst__svg" viewBox="0 0 48 14" aria-hidden="true">
      <path d="M3 8c0-4 9-6 20-6s23 1 23 5-8 6-21 6S3 12 3 8z" fill="#6fb5d6" />
      <path d="M12 6c5-1 10-1 14 0M30 9c3 0 6 0 8-1" stroke="#d7eef7" stroke-width="1.4" stroke-linecap="round" fill="none" />
    </svg>
  );
}

/** Night study: a window that turns to dawn, the twins behind one desk, a lamp, two open books. */
function StudyDesk() {
  return (
    <svg class="p5study__desk" viewBox="0 0 300 250" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect x="95" y="6" width="110" height="80" rx="4" fill="#3a4466" />
      <rect x="101" y="12" width="98" height="68" fill="#0f1733" />
      <rect class="p5study__dawn" x="101" y="12" width="98" height="68" fill="url(#p5-dawn)" />
      <defs>
        <linearGradient id="p5-dawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#7fa2d9" />
          <stop offset="1" stop-color="#ffc58a" />
        </linearGradient>
      </defs>
      <g class="p5study__night">
        <circle cx="178" cy="30" r="8" fill="#f4ecd0" />
        <circle cx="182" cy="27" r="7" fill="#0f1733" />
        <circle cx="120" cy="26" r="1.2" fill="#fff" />
        <circle cx="140" cy="48" r="1" fill="#fff" />
        <circle cx="160" cy="22" r="1" fill="#fff" />
      </g>
      <path d="M150 12v68M101 46h98" stroke="#3a4466" stroke-width="4" />
      <Person look="sheilla" box={[52, 96, 92, 104]} />
      <Person look="sheilly" box={[156, 96, 92, 104]} />
      <rect x="0" y="186" width="300" height="64" fill="#8a5a3c" />
      <rect x="0" y="186" width="300" height="6" fill="#a8734f" />
      <ellipse cx="70" cy="196" rx="80" ry="16" fill="rgba(255,214,120,0.28)" />
      <path d="M66 204l30-6 30 6v10l-30-5-30 5z" fill="#fff" />
      <path d="M96 198v11" stroke="#c9c2b4" />
      <path d="M176 204l30-6 30 6v10l-30-5-30 5z" fill="#fff6dc" />
      <path d="M206 198v11" stroke="#c9c2b4" />
      <path d="M72 205h18M72 208h16M182 205h18M182 208h16M212 205h16" stroke="#9aa3ad" stroke-width=".8" />
      <rect x="16" y="180" width="34" height="8" rx="3" fill="#2a3150" />
      <path d="M33 182l-6-48 26-14" fill="none" stroke="#2a3150" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M44 112l22 4-6 18-26-6z" fill="#F2B632" />
      <path d="M36 130c6 2 16 4 24 4" stroke="#fff3c4" stroke-width="3" stroke-linecap="round" />
      <rect x="256" y="170" width="20" height="18" rx="3" fill="#fff" />
      <path d="M276 175c6 0 6 9 0 9" fill="none" stroke="#fff" stroke-width="2.4" />
    </svg>
  );
}

/** Side-view rider on a bike facing right. Sheilla in her blue top, Bu Ance in hijab and dress. */
function Cyclist({ ance }: { ance?: boolean }) {
  const top = ance ? '#7a3f30' : '#6f93d9';
  const frame = ance ? '#e9dcc4' : '#2E9E6B';
  return (
    <svg class="p5cyclist__svg" viewBox="0 -14 64 66" aria-hidden="true">
      {[14, 50].map((x) => (
        <g key={x} transform={`translate(${x} 40)`}>
          <circle r="10" fill="none" stroke={INK} stroke-width="2.4" />
          <g class="p5wheel">
            <path d="M-9 0h18M0-9v18M-6-6l12 12M6-6l-12 12" stroke="#9aa3ad" stroke-width=".8" />
          </g>
        </g>
      ))}
      <path d="M14 40h16l-4-16zM26 24h20M30 40l16-16 4 16" fill="none" stroke={frame} stroke-width="2.6" stroke-linejoin="round" />
      <path d="M23 22h7M46 24l-2-6h4" fill="none" stroke={INK} stroke-width="2" stroke-linecap="round" />
      <path d="M27 20l9 8-6 14" fill="none" stroke={ance ? top : '#2e3b5e'} stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" />
      {ance ? <path d="M22 22c0-10 4-18 10-20l4 2 2 14c-3 3-8 5-16 4z" fill={top} /> : <path d="M25 21l7-15 6 2-4 14z" fill={top} />}
      <path d="M34 8l10 10" stroke={ance ? top : SKIN} stroke-width="3.2" stroke-linecap="round" />
      {ance ? (
        <>
          <path d="M28 -2c0-8 5-12 10-11 5 1 7 5 6 10l-2 5c-2 3-1 5 1 8l-15 0c-1-4-1-8 0-12z" fill={HIJAB} />
          <ellipse cx="40" cy="-4" rx="3.6" ry="5" fill={SKIN} />
          <circle cx="41.5" cy="-5" r=".9" fill={INK} />
        </>
      ) : (
        <>
          <path d="M29 -3c-3 6-2 11 2 13l4-4c-2-2-3-5-2-9z" fill={HAIR} />
          <circle cx="37" cy="-3" r="7" fill={SKIN} />
          <path d="M30 -3c0-7 5-9 9-8 3 1 5 3 5 5-4 0-7 0-10 2l-2 5z" fill={HAIR} />
          <circle cx="40.5" cy="-4" r="2.2" fill="none" stroke="#e8667f" stroke-width=".9" />
        </>
      )}
    </svg>
  );
}

const ITEM_ICON = [
  <svg viewBox="0 0 28 28" aria-hidden="true">
    <rect x="11" y="3" width="6" height="4" rx="1" fill="#2f5a8a" />
    <rect x="8" y="7" width="12" height="18" rx="4" fill="#8cc6e8" />
    <rect x="8" y="13" width="12" height="5" fill="#fff" opacity=".7" />
  </svg>,
  <svg viewBox="0 0 28 28" aria-hidden="true">
    <path d="M3 18l11 8 11-8z" fill="#e9dcc4" />
    <ellipse cx="10" cy="15" rx="6" ry="4" fill="#d7902f" />
    <ellipse cx="18" cy="13" rx="6" ry="4.5" fill="#e3a542" />
    <path d="M14 11l2 1M19 11l1 2M8 14l2 1" stroke="#b56e1c" stroke-width="1.2" stroke-linecap="round" />
  </svg>,
  <svg viewBox="0 0 28 28" aria-hidden="true">
    <path d="M14 14v12M14 21c3-1 5-3 5-5" stroke="#2E9E6B" stroke-width="2" fill="none" stroke-linecap="round" />
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse key={r} cx="14" cy="6" rx="3.4" ry="4.4" fill="#e8667f" transform={`rotate(${r} 14 11)`} />
    ))}
    <circle cx="14" cy="11" r="3" fill="#F2B632" />
  </svg>,
];

// B4 · Di Rumah Aja: four lockdown activities for HomeHub (room skin).

/** a. Samyang sama Dik: eat, drink before the spice bar tops out. */
export function Samyang({ difficulty, onWin, onLose }: GameProps) {
  const c = copy.samyang;
  const [eaten, setEaten] = useState(0);
  const [hot, setHot] = useState(0);
  const [won, setWon] = useState(false);
  const perBite = [16, 12, 9][difficulty];
  useLoop((dt) => setHot((h) => Math.max(0, h - dt * 4)), !won);

  const eat = () => {
    if (won) return;
    sfx.pop();
    const h = hot + perBite;
    if (h >= 100) return onLose();
    setHot(h);
    const e = eaten + 10;
    setEaten(e);
    if (e >= 100) {
      sfx.ding();
      setWon(true);
    }
  };

  return (
    <div class="arena p5spicy">
      <p class="p5spicy__sub scribble">{c.sub}</p>
      <label class="p5spicy__bar">
        {c.bar}
        <span class={`p5meter p5meter--red${hot > 70 ? ' is-hot' : ''}`}>
          <span style={{ transform: `scaleX(${hot / 100})` }} />
        </span>
      </label>
      <div class="p5spicy__table" aria-hidden="true">
        <Person look="sheilla" mood={hot > 70 ? 'sad' : 'smile'} />
        <Person look="sheilly" />
      </div>
      <button type="button" class="p5spicy__bowl" onClick={eat} aria-label={c.bowl}>
        <svg viewBox="0 -22 120 104" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <path key={i} class="p5steam" d={`M${40 + i * 20} 14c-6-8 6-10 0-18`} fill="none" stroke={hot > 70 ? '#ff8a3d' : '#fff'} stroke-width="2.6" stroke-linecap="round" style={{ animationDelay: `${i * 0.3}s`, opacity: hot / 100 + 0.3 }} />
          ))}
          <path d="M84 -18l-50 44M94 -14l-52 42" stroke="#c98d5c" stroke-width="3" stroke-linecap="round" />
          <path d="M8 30h104a52 44 0 0 1-104 0z" fill="#1B2A4A" />
          <path d="M20 46h80" stroke="#D62839" stroke-width="3" />
          <ellipse cx="60" cy="30" rx="52" ry="10" fill="#f4efe1" />
          <g style={{ opacity: Math.max(0, 1 - eaten / 100) }}>
            <ellipse cx="60" cy="30" rx="50" ry="9" fill="#e0482c" />
            <path d="M18 30c6-4 10 4 16 0s10 4 16 0 10 4 16 0 10 4 16 0 10 4 16 0M24 26c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 16 0M28 34c6-3 10 3 16 0s10 3 16 0 10 3 16 0 10 3 12 0" fill="none" stroke="#ff8a5c" stroke-width="2" stroke-linecap="round" />
            <circle cx="44" cy="28" r="1.4" fill="#1B2A4A" />
            <circle cx="72" cy="31" r="1.4" fill="#1B2A4A" />
          </g>
        </svg>
        <span>{c.bowl}</span>
      </button>
      <p class="p5spicy__eaten">
        {c.eaten} {eaten}%
      </p>
      <Button3D
        variant="secondary"
        onClick={() => {
          sfx.whoosh();
          setHot((h) => Math.max(0, h - 45));
        }}
      >
        {c.glass}
      </Button3D>
      {won && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}

interface Thing {
  id: number;
  x: number;
  kind: number;
  lane?: number;
  hit?: boolean;
}

/** b. Jogging sama Ajik: side-scroller, tap to jump over puddles and cats. Three trips = lose. */
export function Jogging({ difficulty, onWin, onLose }: GameProps) {
  const c = copy.jogging;
  const total = 8;
  const speed = [42, 34, 28][difficulty];
  const [things, setThings] = useState<Thing[]>([]);
  const [air, setAir] = useState(0);
  const [trips, setTrips] = useState(0);
  const [passed, setPassed] = useState(0);
  const [won, setWon] = useState(false);
  const [say, setSay] = useState(c.sub);
  const spawned = useRef(0);
  const nextAt = useRef(1.2);
  const t = useRef(0);

  useLoop((dt) => {
    t.current += dt;
    setAir((a) => Math.max(0, a - dt));
    let list = things;
    if (spawned.current < total && t.current >= nextAt.current) {
      spawned.current++;
      nextAt.current = t.current + 1.6 + Math.random() * 0.9;
      list = [...list, { id: spawned.current, x: 105, kind: Math.random() < 0.5 ? 0 : 1 }];
    }
    let gone = 0;
    let trip = false;
    const next = list
      .map((o) => {
        const x = o.x - dt * speed;
        if (!o.hit && x < 26 && x > 14 && air <= 0.05) {
          trip = true;
          return { ...o, x, hit: true };
        }
        return { ...o, x };
      })
      .filter((o) => {
        if (o.x < -10) {
          gone++;
          return false;
        }
        return true;
      });
    setThings(next);
    if (trip) {
      sfx.buzz();
      setSay(c.trip);
      if (trips + 1 >= 3) return onLose();
      setTrips(trips + 1);
    }
    if (gone) {
      const p = passed + gone;
      setPassed(p);
      if (p >= total) {
        sfx.ding();
        setWon(true);
      }
    }
  }, !won);

  const jump = () => {
    if (air > 0 || won) return;
    sfx.whoosh();
    setAir(0.75);
  };

  return (
    <div class="arena p5run" onPointerDown={jump}>
      <p class="p5say p5say--top">{say}</p>
      <div class={`p5run__road${won ? ' is-stop' : ''}`} aria-hidden="true" />
      <span class={`p5runner${air > 0 ? ' is-air' : ''}`} aria-hidden="true">
        <Jogger top="#6f93d9" />
      </span>
      <span class={`p5runner p5runner--ajik${air > 0 ? ' is-air' : ''}`} aria-hidden="true">
        <Jogger top="#e8667f" />
      </span>
      {things.map((o) => (
        <span key={o.id} class={`p5obst p5obst--${o.kind ? 'cat' : 'puddle'}`} style={{ transform: `translateX(${o.x}cqw)` }} aria-hidden="true">
          {o.kind ? <Cat /> : <Puddle />}
        </span>
      ))}
      <span class="p5lives p5run__lives">
        {[0, 1, 2].map((i) => (
          <i key={i} class={i < 3 - trips ? 'is-on' : ''} />
        ))}
      </span>
      {won && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}

/** c. Belajar malem sama Jik: the clock runs to 05.00, tap to keep the eyes open. Can't lose. */
export function Study({ onWin }: GameProps) {
  const c = copy.study;
  const [mins, setMins] = useState(21 * 60);
  const [lid, setLid] = useState(0);
  const [say, setSay] = useState(c.sub);
  const done = mins >= 29 * 60;
  useLoop((dt) => {
    setMins((m) => Math.min(29 * 60, m + dt * 30));
    const l = lid + dt * (18 + Math.random() * 14);
    if (l >= 100) {
      setSay(c.doze);
      setLid(0);
    } else setLid(l);
  }, !done);
  const h = Math.floor(mins / 60) % 24;
  const m = Math.floor(mins % 60);
  const clock = `${String(h).padStart(2, '0')}.${String(m).padStart(2, '0')}`;
  return (
    <div
      class={`arena p5study${h >= 4 && h < 12 ? ' is-dawn' : ''}`}
      onPointerDown={() => {
        if (done) return;
        sfx.tick();
        setLid((l) => Math.max(0, l - 40));
      }}
    >
      <p class="p5study__clock">{clock}</p>
      <StudyDesk />
      <div class="p5study__lid p5study__lid--t" style={{ transform: `scaleY(${lid / 200})` }} />
      <div class="p5study__lid p5study__lid--b" style={{ transform: `scaleY(${lid / 200})` }} />
      <p class="p5say">{done ? '' : lid > 50 ? c.tap : say}</p>
      {done && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}

/** d. Sepedaan sama Bu Ance: two lanes, tap to switch, collect things. Can't lose; ends after a short ride. */
export function Bike({ onWin }: GameProps) {
  const c = copy.bike;
  const [lane, setLane] = useState(1);
  const [things, setThings] = useState<Thing[]>([]);
  const [got, setGot] = useState(0);
  const [done, setDone] = useState(false);
  const t = useRef(0);
  const nextAt = useRef(0.8);
  const id = useRef(0);

  useLoop((dt) => {
    t.current += dt;
    if (t.current > 16 && things.length === 0) {
      sfx.ding();
      setDone(true);
      return;
    }
    let list = things;
    if (t.current < 14 && t.current >= nextAt.current) {
      nextAt.current = t.current + 1.1 + Math.random() * 0.6;
      id.current++;
      list = [...list, { id: id.current, x: 105, kind: id.current % c.items.length, lane: Math.random() < 0.5 ? 0 : 1 }];
    }
    let add = 0;
    setThings(
      list
        .map((o) => ({ ...o, x: o.x - dt * 36 }))
        .filter((o) => {
          if (!o.hit && o.x < 28 && o.x > 12 && o.lane === lane) {
            add++;
            return false;
          }
          return o.x > -10;
        }),
    );
    if (add) {
      sfx.pop();
      setGot(got + add);
    }
  }, !done);

  return (
    <div class={`arena p5bike${done ? ' is-stop' : ''}`} onPointerDown={() => !done && setLane((l) => 1 - l)}>
      <p class="p5say p5say--top">{c.sub}</p>
      <p class="p5bike__got">{c.got(got)}</p>
      <div class="p5bike__lanes" aria-hidden="true">
        <span />
        <span />
      </div>
      <span class={`p5cyclist p5cyclist--l${lane}`} aria-hidden="true">
        <Cyclist />
      </span>
      <span class={`p5cyclist p5cyclist--ance p5cyclist--l${1 - lane}`} aria-hidden="true">
        <Cyclist ance />
      </span>
      {things.map((o) => (
        <span key={o.id} class={`p5item p5item--l${o.lane}`} style={{ transform: `translateX(${o.x}cqw)` }} role="img" aria-label={c.items[o.kind]}>
          {ITEM_ICON[o.kind]}
        </span>
      ))}
      {done && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}
