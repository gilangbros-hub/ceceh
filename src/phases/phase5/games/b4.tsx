import { useRef, useState } from 'preact/hooks';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { copy } from '../copy';
import { HubWin } from '../HomeHub';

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
      <button type="button" class="p5spicy__bowl" onClick={eat} aria-label={c.bowl}>
        <svg viewBox="0 0 120 80" aria-hidden="true">
          <path d="M8 30h104a52 44 0 0 1-104 0z" fill="#1B2A4A" />
          <ellipse cx="60" cy="30" rx="52" ry="10" fill={eaten >= 100 ? '#f4efe1' : '#D62839'} style={{ opacity: 1 - eaten / 140 }} />
          {[0, 1, 2].map((i) => (
            <path key={i} class="p5steam" d={`M${40 + i * 20} 18c-6-8 6-10 0-18`} fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" style={{ animationDelay: `${i * 0.3}s`, opacity: hot / 100 + 0.2 }} />
          ))}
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
      <span class="p5spicy__dik" aria-hidden="true" />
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
      <div class="p5run__road" aria-hidden="true" />
      <span class={`p5runner${air > 0 ? ' is-air' : ''}`} aria-hidden="true" />
      <span class={`p5runner p5runner--ajik${air > 0 ? ' is-air' : ''}`} aria-hidden="true" />
      {things.map((o) => (
        <span key={o.id} class={`p5obst p5obst--${o.kind ? 'cat' : 'puddle'}`} style={{ transform: `translateX(${o.x}cqw)` }} aria-hidden="true" />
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
      <div class="p5study__desk" aria-hidden="true">
        <span class="p5study__lamp" />
        <span class="p5study__book" />
        <span class="p5study__book p5study__book--b" />
      </div>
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
    <div class="arena p5bike" onPointerDown={() => !done && setLane((l) => 1 - l)}>
      <p class="p5say p5say--top">{c.sub}</p>
      <p class="p5bike__got">{c.got(got)}</p>
      <div class="p5bike__lanes" aria-hidden="true">
        <span />
        <span />
      </div>
      <span class={`p5cyclist p5cyclist--l${lane}`} aria-hidden="true" />
      <span class={`p5cyclist p5cyclist--ance p5cyclist--l${1 - lane}`} aria-hidden="true" />
      {things.map((o) => (
        <span key={o.id} class={`p5item p5item--${o.kind} p5item--l${o.lane}`} style={{ transform: `translateX(${o.x}cqw)` }}>
          {c.items[o.kind]}
        </span>
      ))}
      {done && <HubWin text={c.win} onWin={onWin} />}
    </div>
  );
}
