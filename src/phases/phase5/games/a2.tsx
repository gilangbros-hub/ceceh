import { useRef, useState } from 'preact/hooks';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { shake } from '../../../core/motion';
import { copy } from '../copy';
import { HubWin } from '../HomeHub';

// A2 · Hari-Hari Kita: the five phone apps. Each is a GameProps mini-game for HomeHub.

const shuffle = <T,>(a: T[]): T[] => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

/** a. GoMakan: one item at a time, cart or trash. Three junk in the cart = lose. */
export function GoMakan({ onWin, onLose }: GameProps) {
  const c = copy.gofood;
  const [queue, setQueue] = useState(() => shuffle([...c.menu, ...c.junk]));
  const [got, setGot] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [say, setSay] = useState('');
  const [won, setWon] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const item = queue[0];

  const choose = (toCart: boolean) => {
    if (won || !item) return;
    const fav = c.menu.includes(item);
    let rest = queue.slice(1);
    if (toCart && fav) {
      sfx.pop();
      setSay('');
      if (got + 1 >= 3) {
        setWon(true);
        sfx.ding();
      }
      setGot(got + 1);
    } else if (toCart) {
      shake(card.current);
      sfx.buzz();
      setSay(c.wrong);
      if (wrong + 1 >= 3) return onLose();
      setWrong(wrong + 1);
    } else if (fav) {
      setSay(c.tossed);
      rest = [...rest, item];
    } else {
      sfx.whoosh();
      setSay('');
    }
    setQueue(rest.length ? rest : shuffle([...c.menu, ...c.junk]));
  };

  return (
    <div class="arena p5food">
      <div class="p5food__bars">
        <span>{c.counter(got)}</span>
        <span class="p5lives">
          {[0, 1, 2].map((i) => (
            <i key={i} class={i < 3 - wrong ? 'is-on' : ''} />
          ))}
        </span>
      </div>
      <div class="p5food__meters">
        <label>
          Saldo <span class="p5meter"><span style={{ transform: `scaleX(${1 - got * 0.25})` }} /></span>
        </label>
        <label>
          Kenyang <span class="p5meter p5meter--green"><span style={{ transform: `scaleX(${got / 3})` }} /></span>
        </label>
      </div>
      {item && !won && (
        <div class="p5food__card" ref={card} key={queue.length + item}>
          <span class="p5food__plate" aria-hidden="true" />
          <p>{item}</p>
        </div>
      )}
      <p class="p5say">{say}</p>
      {!won && (
        <div class="p5food__btns">
          <Button3D variant="secondary" onClick={() => choose(false)}>
            {c.trash}
          </Button3D>
          <Button3D onClick={() => choose(true)}>{c.cart}</Button3D>
        </div>
      )}
      {won && <HubWin text={c.win} cencih={c.delta} onWin={onWin} />}
    </div>
  );
}

/** b. Nonton: pick a film, set snacks, then the Ngantuk bar wins. No losing. */
/** Made-up covers for the three made-up films, and the three snacks. */
const FILM_ART = [
  <svg viewBox="0 0 40 52" aria-hidden="true">
    <rect width="40" height="52" fill="#2d2470" />
    <rect x="13" y="10" width="14" height="32" rx="5" fill="#1B2A4A" stroke="#fff" stroke-width="1.5" />
    <circle cx="20" cy="17" r="2.6" fill="#D62839" />
    <path d="M17 25h6M17 30h6M17 35h6" stroke="#fff" stroke-width="1.6" />
    <text x="30" y="12" fill="#FFC53D" font-size="10" font-weight="700">?</text>
  </svg>,
  <svg viewBox="0 0 40 52" aria-hidden="true">
    <rect width="40" height="52" fill="#7a1622" />
    <path d="M24 10a10 10 0 1 0 6 18 12 12 0 0 1-6-18z" fill="#FFC53D" />
    <path d="M8 38h8l-8 6h8" fill="none" stroke="#fff" stroke-width="1.6" />
  </svg>,
  <svg viewBox="0 0 40 52" aria-hidden="true">
    <rect width="40" height="52" fill="#1d6b45" />
    <path d="M20 22c-6-7-14-1-8 6l8 7 8-7c6-7-2-13-8-6z" fill="#E8667F" />
    <circle cx="30" cy="40" r="6" fill="#fff" />
    <path d="M30 36v4h3" stroke="#1B2A4A" stroke-width="1.4" fill="none" />
  </svg>,
];

export function Movie({ onWin }: GameProps) {
  const c = copy.movie;
  const [part, setPart] = useState<'pick' | 'snack' | 'watch' | 'end'>('pick');
  const [film, setFilm] = useState('');
  const [snacks, setSnacks] = useState<string[]>([]);
  const [sleepy, setSleepy] = useState(0);
  useLoop((dt) => {
    setSleepy((s) => {
      const n = s + dt * 9;
      if (n >= 100) setPart('end');
      return Math.min(100, n);
    });
  }, part === 'watch');

  return (
    <div class={`arena p5movie${part === 'watch' || part === 'end' ? ' is-dark' : ''}`} onClick={() => part === 'watch' && setSleepy((s) => Math.max(0, s - 6))}>
      {part === 'pick' && (
        <div class="p5movie__shelf">
          <p class="p5movie__q">{c.pick}</p>
          {c.shelf.map((f, i) => (
            <button
              type="button"
              key={f}
              class={`p5movie__tape p5movie__tape--${i}`}
              onClick={() => {
                sfx.pop();
                setFilm(f);
                setPart('snack');
              }}
            >
              {FILM_ART[i]}
              <span>{f}</span>
            </button>
          ))}
        </div>
      )}
      {part === 'snack' && (
        <div class="p5movie__shelf">
          <p class="p5movie__q">{c.snack}</p>
          {c.snacks.map((s) => (
            <button
              type="button"
              key={s}
              class={`p5chip${snacks.includes(s) ? ' is-on' : ''}`}
              onClick={() => {
                if (snacks.includes(s)) return;
                sfx.pop();
                const next = [...snacks, s];
                setSnacks(next);
                if (next.length === c.snacks.length) setTimeout(() => setPart('watch'), 400);
              }}
            >
              {s}
            </button>
          ))}
        </div>
      )}
      {(part === 'watch' || part === 'end') && (
        <>
          <div class="p5movie__tv">
            <span>{film}</span>
          </div>
          <svg class="p5movie__couch" viewBox="0 0 300 140" aria-hidden="true">
            <g class={`p5head${sleepy > 70 ? ' is-nod' : ''}`}>
              <path d="M84 74c-4 10-6 22-4 34h60c2-12 0-24-4-34z" fill="#7a3e22" />
              <path d="M70 140c2-36 18-56 40-56s38 20 40 56z" fill="#6f93d9" />
              <circle cx="110" cy="54" r="24" fill="#7a3e22" />
              <path d="M88 60c-4 14-4 26 0 34M132 60c4 14 4 26 0 34" stroke="#5e2d18" stroke-width="2" fill="none" />
            </g>
            <g class={`p5head p5head--b${sleepy > 50 ? ' is-nod' : ''}`}>
              <path d="M150 140c2-36 18-56 40-56s38 20 40 56z" fill="#3d5f8f" />
              <rect x="182" y="70" width="16" height="16" fill="#e2b08c" />
              <circle cx="190" cy="56" r="21" fill="#241d1a" />
              <path d="M170 60a20 20 0 0 0 40 0" fill="#2e2622" />
            </g>
            <rect x="14" y="104" width="272" height="36" rx="12" fill="#8a5a3c" />
            <rect x="0" y="94" width="34" height="46" rx="14" fill="#7a4d33" />
            <rect x="266" y="94" width="34" height="46" rx="14" fill="#7a4d33" />
            <path d="M150 108v32" stroke="#6f452e" stroke-width="2" />
          </svg>
          <div class="p5movie__lids" style={{ transform: `scaleY(${sleepy / 100})` }} />
          <label class="p5movie__bar">
            {c.sleepy}
            <span class="p5meter">
              <span style={{ transform: `scaleX(${sleepy / 100})` }} />
            </span>
          </label>
          {part === 'watch' && <p class="p5say">{c.tapAwake}</p>}
        </>
      )}
      {part === 'end' && <HubWin text={c.end} cencih={c.cencih} onWin={onWin} />}
    </div>
  );
}

/** c. Opera Sabun: three timing rounds on a washer dial. Two misses = lose. */
export function Laundry({ difficulty, onWin, onLose }: GameProps) {
  const c = copy.laundry;
  const zone = [[62, 82], [56, 86], [50, 90]][difficulty];
  const secs = [3, 4, 5][difficulty];
  const [round, setRound] = useState(1);
  const [late, setLate] = useState(0);
  const [needle, setNeedle] = useState(0);
  const [spin, setSpin] = useState(false);
  const [say, setSay] = useState(c.setting);
  const [won, setWon] = useState(false);
  const inZone = needle >= zone[0] && needle <= zone[1];

  const miss = () => {
    setSpin(false);
    sfx.buzz();
    setSay(c.late);
    if (late + 1 >= 2) return onLose();
    setLate(late + 1);
    setNeedle(0);
  };

  useLoop((dt) => {
    const n = needle + (dt * 100) / secs;
    if (n >= 100) return miss();
    setNeedle(n);
  }, spin);

  const lift = () => {
    if (!spin) return;
    if (!inZone) return miss();
    setSpin(false);
    sfx.ding();
    setNeedle(0);
    if (round >= 3) {
      setWon(true);
      return;
    }
    setSay('');
    setRound(round + 1);
  };

  return (
    <div class="arena p5wash">
      <div class="p5wash__scene" aria-hidden="true">
        <div class="p5wash__window">
          <span class="p5rain" />
        </div>
        <svg class="p5wash__machine" viewBox="0 0 120 140">
          <rect x="6" y="4" width="108" height="132" rx="10" fill="#f1f3f5" />
          <rect x="6" y="4" width="108" height="26" rx="10" fill="#dfe4ea" />
          <rect x="14" y="12" width="40" height="10" rx="3" fill="#1b2a4a" />
          <circle cx="96" cy="17" r="8" fill="#c4ccd6" stroke="#9aa6b4" stroke-width="2" />
          <circle cx="74" cy="17" r="3" fill={spin ? '#2E9E6B' : '#9aa6b4'} />
          <circle cx="60" cy="84" r="42" fill="#c4ccd6" />
          <circle cx="60" cy="84" r="34" fill="#24305a" />
          <g class={`p5drum${spin ? ' is-spin' : ''}`}>
            <path d="M36 92c8-10 20-6 26 2s-6 16-18 12z" fill="#e8667f" />
            <path d="M64 70c10-6 20 0 18 10s-14 8-20 2z" fill="#6f93d9" />
            <path d="M48 62c6-4 12 0 10 6s-10 6-12 0z" fill="#ffc53d" />
            <path d="M66 96c6-2 12 2 10 8s-10 4-12-2z" fill="#f1f3f5" />
          </g>
          <circle cx="60" cy="84" r="34" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="4" stroke-dasharray="20 60" />
        </svg>
      </div>
      <p class="p5wash__round">{c.round(round)}</p>
      <div class="p5wash__dial">
        <svg viewBox="0 0 100 60" aria-hidden="true">
          <path d="M10 55a40 40 0 0 1 80 0" fill="none" stroke="#c4d2dc" stroke-width="8" />
          <path d="M10 55a40 40 0 0 1 80 0" fill="none" stroke="#2E9E6B" stroke-width="8" pathLength="100" stroke-dasharray={`${zone[1] - zone[0]} 100`} stroke-dashoffset={-zone[0]} />
          <line x1="50" y1="55" x2="50" y2="20" stroke="#D62839" stroke-width="3" stroke-linecap="round" style={{ transform: `rotate(${needle * 1.8 - 90}deg)`, transformOrigin: '50px 55px' }} />
        </svg>
        {spin && inZone && <p class="p5wash__ready">{c.ready}</p>}
      </div>
      <p class="p5say">{say}</p>
      <div class="p5wash__btns">
        {!spin ? (
          <Button3D
            block
            onClick={() => {
              sfx.whoosh();
              setSay('');
              setSpin(true);
            }}
          >
            {c.load}
          </Button3D>
        ) : (
          <Button3D block onClick={lift}>
            {c.lift}
          </Button3D>
        )}
      </div>
      <span class="p5lives p5wash__lives">
        {[0, 1].map((i) => (
          <i key={i} class={i < 2 - late ? 'is-on' : ''} />
        ))}
      </span>
      {won && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}

/* d. Jalan Tikus lives in MazeRoute.tsx. */

/** e. Jalan-Jalan: five cards to flip. No losing. */
export function Travel({ onWin }: GameProps) {
  const c = copy.travel;
  const [open, setOpen] = useState<string[]>([]);
  const all = open.length === c.cards.length;
  return (
    <div class="arena p5travel">
      <div class="p5travel__grid">
        {c.cards.map((k) => {
          const on = open.includes(k.id);
          return (
            <button
              type="button"
              key={k.id}
              class={`p5travel__card p5travel__card--${k.id}${on ? ' is-open' : ''}`}
              onClick={() => {
                if (on) return;
                sfx.pop();
                setOpen([...open, k.id]);
              }}
            >
              <b>{k.place}</b>
              {on && <span>{k.note}</span>}
            </button>
          );
        })}
      </div>
      {all && <HubWin text={c.end} onWin={onWin} />}
    </div>
  );
}
