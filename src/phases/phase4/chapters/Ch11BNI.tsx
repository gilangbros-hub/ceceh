import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type Difficulty, type GameProps } from '../../../components/career/useLoop';
import { Person } from '../../phase3/chapters/People';
import { Stamp } from '../../../ui/Stamp';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';

const c = copy.ch11;
export type Weather = 'rain' | 'hot';
export interface CommuteProgress {
  ceremony: boolean;
  stage: number; // 0..3, the stage to start from
}

// Mental drain multiplier per difficulty; on the easiest level it can't run out.
const DRAIN = [1, 0.7, 0];
const FLOOR = [0, 0, 8];

interface Props extends GameProps {
  progress: CommuteProgress;
  weather: Weather;
  onCheckpoint: (p: CommuteProgress) => void;
  onStageLost: (stage: number) => void;
}

/** Ch11: the flag ceremony (stay awake), the weather roll, then four commute stages. */
export function Ch11BNI({ difficulty, paused, onWin, onLose, progress, weather, onCheckpoint, onStageLost }: Props) {
  const [part, setPart] = useState<'ceremony' | 'weather' | 'stage' | 'arrived'>(progress.ceremony ? 'weather' : 'ceremony');
  const [stage, setStage] = useState(progress.stage);
  const mental = useRef(100);
  const [, render] = useState(0);
  const [hit, setHit] = useState(false);
  const lost = useRef(false);

  const drain = (n: number) => {
    if (lost.current) return;
    const d = n * DRAIN[difficulty] * (weather === 'hot' && n < 5 ? 1.6 : 1);
    mental.current = Math.max(FLOOR[difficulty], mental.current - d);
    if (n >= 5) {
      setHit(true);
      setTimeout(() => setHit(false), 300);
    }
    if (mental.current <= 0) {
      lost.current = true;
      onStageLost(stage);
      onLose();
    }
    render((x) => x + 1);
  };

  const stageDone = () => {
    const next = stage + 1;
    if (next >= 4) {
      setPart('arrived');
      sfx.success();
      return;
    }
    onCheckpoint({ ceremony: true, stage: next });
    mental.current = 100; // each stage is its own breath; a retry resumes the stage at full mental too
    setStage(next);
    sfx.ding();
  };

  if (part === 'ceremony')
    return (
      <Ceremony
        difficulty={difficulty}
        paused={paused}
        onLose={onLose}
        onDone={() => {
          onCheckpoint({ ceremony: true, stage: 0 });
          setPart('weather');
        }}
      />
    );

  if (part === 'weather')
    return (
      <div class={`arena arena--commute is-${weather}`}>
        <Sky weather={weather} />
        <div class="weather-card">
          <p>{weather === 'rain' ? c.weather.rain : c.weather.hot}</p>
          <Button3D block onClick={() => setPart('stage')}>
            {c.weather.go}
          </Button3D>
        </div>
      </div>
    );

  if (part === 'arrived')
    return (
      <div class={`arena arena--commute is-${weather}`}>
        <Sky weather={weather} />
        <Office />
        <div class="arrive">
          <Stamp text={c.win} tone="green" size="m" rotate={-5} />
        </div>
        <ArriveTimer onDone={onWin} />
      </div>
    );

  const s = c.stages[stage];
  return (
    <div class={`arena arena--commute is-${weather}${hit ? ' is-hit' : ''}`}>
      <Sky weather={weather} />
      <div class="commute__top">
        <p class="commute__stage">{s.name}</p>
        <span class="mental" aria-label={`${c.meter} ${Math.round(mental.current)}`}>
          <span class="mental__label">{c.meter}</span>
          <span class="mental__track">
            <span style={{ transform: `scaleX(${mental.current / 100})` }} />
          </span>
        </span>
      </div>
      <p class="commute__howto">{s.howto}</p>
      {stage === 0 && <Lanes key="s1" paused={paused} weather={weather} length={13} rider="motor" drain={drain} onDone={stageDone} />}
      {stage === 1 && <Doors key="s2" paused={paused} drain={drain} onDone={stageDone} />}
      {stage === 2 && <Balance key="s3" paused={paused} weather={weather} drain={drain} onDone={stageDone} />}
      {stage === 3 && <Ojol key="s4" paused={paused} weather={weather} drain={drain} onDone={stageDone} />}
    </div>
  );
}

function ArriveTimer({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400);
    return () => clearTimeout(t);
  }, []);
  return null;
}

function Sky({ weather }: { weather: Weather }) {
  return (
    <div class="sky" aria-hidden="true">
      {weather === 'rain' && (
        <div class="hujan">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 41) % 100}%`, animationDelay: `${(i % 5) * -0.2}s` }} />
          ))}
        </div>
      )}
      {weather === 'hot' && <span class="sun" />}
    </div>
  );
}

function Office() {
  return (
    <svg class="office" viewBox="0 0 120 160" aria-hidden="true">
      <rect x="20" y="10" width="80" height="150" fill="#e9eef5" stroke="#1B2A4A" stroke-width="2" />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 4 }, (_, k) => <rect key={`${r}-${k}`} x={28 + k * 18} y={20 + r * 20} width="12" height="12" fill="#9fd0ea" />),
      )}
      <rect x="44" y="134" width="32" height="26" fill="#1B2A4A" />
      <rect x="30" y="122" width="60" height="10" fill="#E55B13" />
      <text x="60" y="130" text-anchor="middle" font-size="7" font-weight="800" fill="#fff">
        {c.office}
      </text>
    </svg>
  );
}

/** Flag ceremony: hold to stand straight. Waves of sleepiness drain focus even while holding. */
function Ceremony({ difficulty, paused, onLose, onDone }: { difficulty: Difficulty; paused: boolean; onLose: () => void; onDone: () => void }) {
  const LEN = 20;
  const [focus, setFocus] = useState(80);
  const [t, setT] = useState(0);
  const [done, setDone] = useState(false);
  const holding = useRef(false);
  const lost = useRef(false);
  const mult = [1, 0.6, 0.4][difficulty];
  // sleepy waves: 1.6 s every 5 s, starting at 3 s
  const sleepy = t > 3 && (t - 3) % 5 < 1.6;

  useEffect(() => {
    const hide = () => (holding.current = false);
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, []);

  useLoop((dt) => {
    const nt = t + dt;
    setT(nt);
    let f = focus + (holding.current ? (sleepy ? -14 * mult : 12) : -24 * mult) * dt;
    f = Math.min(100, f);
    if (difficulty === 2) f = Math.max(12, f);
    setFocus(f);
    if (f <= 0 && !lost.current) {
      lost.current = true;
      sfx.buzz();
      setTimeout(onLose, 500);
    }
    if (nt >= LEN && !done) {
      setDone(true);
      sfx.ding();
      setTimeout(onDone, 1800);
    }
  }, !paused && !done && !lost.current);

  const nod = Math.max(0, (60 - focus) / 60);
  return (
    <div class={`arena arena--ceremony${sleepy ? ' is-sleepy' : ''}`}>
      <div class="lapangan" aria-hidden="true">
        <span class="flagpole" />
        <div class="ranks">
          {Array.from({ length: 5 }, (_, i) =>
            i === 2 ? (
              <span key={i} class="rank is-me" style={{ transform: `rotate(${nod * 12}deg) translateY(${nod * 6}px)` }}>
                <Person look="sheilla" mood={focus < 40 ? 'sad' : 'smile'} class="rank__svg" />
              </span>
            ) : (
              <span key={i} class="rank">
                <span class="rank__body" />
              </span>
            ),
          )}
        </div>
      </div>
      <div class="focus">
        <span class="focus__label">{c.c.meter}</span>
        <span class="focus__track">
          <span style={{ transform: `scaleX(${Math.max(0, focus) / 100})` }} />
        </span>
      </div>
      {sleepy && <p class="focus__sleepy scribble">{c.c.sleepy}</p>}
      {done ? (
        <p class="quiz__say">{c.c.done}</p>
      ) : (
        <button
          type="button"
          class="hold hold--ceremony"
          onPointerDown={(e) => {
            e.preventDefault();
            holding.current = true;
          }}
          onPointerUp={() => (holding.current = false)}
          onPointerLeave={() => (holding.current = false)}
          onPointerCancel={() => (holding.current = false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span class="hold__label">{c.c.hold}</span>
        </button>
      )}
    </div>
  );
}

type Drain = (n: number) => void;

/** Three lanes, things coming down. Used by the motor ride and the ojol ride. */
function Lanes({ paused, weather, length, rider, drain, onDone }: { paused: boolean; weather: Weather; length: number; rider: 'motor' | 'ojol'; drain: Drain; onDone: () => void }) {
  const [lane, setLane] = useState(1);
  const pos = useRef(1); // eased lane position
  const s = useRef({ t: 0, next: 0.8, key: 0, items: [] as { lane: number; y: number; kind: number; hit: boolean; key: number }[] });
  const [, render] = useState(0);
  const done = useRef(false);
  const ease = weather === 'rain' ? 4 : 12;

  useLoop((dt) => {
    const st = s.current;
    st.t += dt;
    pos.current += (lane - pos.current) * Math.min(1, ease * dt);
    st.next -= dt;
    if (st.next <= 0 && st.t < length - 1.5) {
      st.next = rider === 'motor' ? 0.85 : 1.1;
      st.items.push({ lane: Math.floor(Math.random() * 3), y: -12, kind: Math.floor(Math.random() * 3), hit: false, key: ++st.key });
    }
    for (const it of st.items) {
      it.y += 60 * dt;
      if (!it.hit && it.y > 72 && it.y < 86 && Math.abs(it.lane - pos.current) < 0.5) {
        it.hit = true;
        sfx.buzz();
        drain(18);
      }
    }
    st.items = st.items.filter((i) => i.y < 110);
    drain(1.2 * dt);
    if (st.t >= length && !done.current) {
      done.current = true;
      onDone();
    }
    render((n) => n + 1);
  }, !paused && !done.current);

  return (
    <>
      <div class="lanes3" aria-hidden="true">
        <span class="lanes3__dash" style={{ backgroundPositionY: `${s.current.t * 140}px` }} />
        {s.current.items.map((it) => (
          <span key={it.key} class={`car car--${it.kind}${it.hit ? ' is-hit' : ''}`} style={{ transform: `translate(${it.lane * 33.3 + 16.6}cqw, ${it.y}cqh) translate(-50%, -50%)` }}>
            {c.obstacles[it.kind]}
          </span>
        ))}
        <span class={`rider rider--${rider}`} style={{ transform: `translate(${pos.current * 33.3 + 16.6}cqw, 0) translateX(-50%)` }}>
          <Person look="sheilla" class="rider__svg" />
          {rider === 'motor' && <Person look="cencih" class="rider__svg rider__svg--front" />}
          {weather === 'rain' && <span class="raincoat" />}
        </span>
      </div>
      <div class="chair__controls">
        <button type="button" class="tray" onPointerDown={() => setLane((l) => Math.max(0, l - 1))}>
          {c.left}
        </button>
        <button type="button" class="tray" onPointerDown={() => setLane((l) => Math.min(2, l + 1))}>
          {c.right}
        </button>
      </div>
    </>
  );
}

/** MRT doors: the crowd sways across the door; tap when there's a gap. */
function Doors({ paused, drain, onDone }: { paused: boolean; drain: Drain; onDone: () => void }) {
  const t = useRef(0);
  const [, render] = useState(0);
  const [say, setSay] = useState<string | null>(null);
  const [boarded, setBoarded] = useState(false);
  useLoop((dt) => {
    t.current += dt;
    drain(1.2 * dt);
    render((n) => n + 1);
  }, !paused && !boarded);
  // gap center moves back and forth; the door is at 50
  const gap = 50 + Math.sin(t.current * 1.7) * 38;
  const open = Math.abs(gap - 50) < 11;
  const board = () => {
    if (paused || boarded) return;
    if (open) {
      setBoarded(true);
      sfx.ding();
      setTimeout(onDone, 900);
    } else {
      sfx.buzz();
      drain(15);
      setSay(c.missed);
      setTimeout(() => setSay(null), 1200);
    }
  };
  return (
    <>
      <div class="train-door" aria-hidden="true">
        <span class="train-door__frame" />
        <div class="crowd" style={{ transform: `translateX(${gap - 50}cqw)` }}>
          <span class="crowd__block crowd__block--l" />
          <span class={`crowd__gap${open ? ' is-open' : ''}`} />
          <span class="crowd__block crowd__block--r" />
        </div>
        {boarded && (
          <svg class="train-door__in" viewBox="0 0 24 24">
            <path d="M5 12l5 5 9-10" fill="none" stroke="#2E9E6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        )}
      </div>
      <div class="chair__controls">
        <Button3D block onClick={board}>
          {c.board}
        </Button3D>
      </div>
      {say && <p class="quiz__say is-bad">{say}</p>}
    </>
  );
}

/** Standing in a full train: hold left/right against the sway. Stations tick by. */
function Balance({ paused, weather, drain, onDone }: { paused: boolean; weather: Weather; drain: Drain; onDone: () => void }) {
  const LEN = 14;
  const s = useRef({ t: 0, pos: 0, vel: 0 });
  const push = useRef(0);
  const [, render] = useState(0);
  const done = useRef(false);
  useLoop((dt) => {
    const st = s.current;
    st.t += dt;
    const sway = Math.sin(st.t * 1.3) * 0.9 + Math.sin(st.t * 3.1) * 0.5;
    st.vel += (sway * 1.2 + push.current * 2.4 - st.pos * 0.6) * dt;
    st.vel *= weather === 'rain' ? 0.985 : 0.97;
    st.pos = Math.max(-1, Math.min(1, st.pos + st.vel * dt));
    drain((Math.abs(st.pos) > 0.65 ? 9 : 1.2) * dt);
    if (st.t >= LEN && !done.current) {
      done.current = true;
      onDone();
    }
    render((n) => n + 1);
  }, !paused && !done.current);
  const st = s.current.t;
  const idx = Math.min(c.stations.length - 1, Math.floor((st / LEN) * c.stations.length));
  const hold = (d: number) => (e: PointerEvent) => {
    e.preventDefault();
    push.current = d;
  };
  const release = () => (push.current = 0);
  return (
    <>
      <div class="papan">
        <span class="papan__now">{c.stations[idx]}</span>
        <span class="papan__next">{c.stations[Math.min(c.stations.length - 1, idx + 1)]}</span>
      </div>
      <div class="balance" aria-hidden="true">
        <span class="balance__zone" />
        <span class={`balance__needle${Math.abs(s.current.pos) > 0.65 ? ' is-bad' : ''}`} style={{ transform: `translateX(${s.current.pos * 45}cqw)` }}>
          <Person look="sheilla" class="balance__svg" />
        </span>
      </div>
      <div class="chair__controls">
        <button type="button" class="tray" onPointerDown={hold(-1)} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}>
          {c.left}
        </button>
        <button type="button" class="tray" onPointerDown={hold(1)} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}>
          {c.right}
        </button>
      </div>
    </>
  );
}

/** Ojol: tap until a driver accepts, then a short ride. */
function Ojol({ paused, weather, drain, onDone }: { paused: boolean; weather: Weather; drain: Drain; onDone: () => void }) {
  const [tries, setTries] = useState(0);
  const [found, setFound] = useState(false);
  const [riding, setRiding] = useState(false);
  const chance = weather === 'rain' ? 0.14 : 0.22;
  const search = () => {
    if (paused || found) return;
    sfx.tick();
    drain(2);
    const n = tries + 1;
    setTries(n);
    // guaranteed by the 12th tap so nobody gets stuck
    if (Math.random() < chance || n >= 12) {
      setFound(true);
      sfx.ding();
      setTimeout(() => setRiding(true), 1200);
    }
  };
  if (riding) return <Lanes paused={paused} weather={weather} length={8} rider="ojol" drain={drain} onDone={onDone} />;
  return (
    <div class="ojol">
      <div class="ojol__app">
        <span class="ojol__logo" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="12" fill="#2E9E6B" />
            <path d="M6 15h12l-2-5H9z" fill="#fff" />
            <circle cx="8" cy="16" r="2" fill="#1B2A4A" />
            <circle cx="16" cy="16" r="2" fill="#1B2A4A" />
          </svg>
        </span>
        <p class="ojol__status">{found ? c.found : tries === 0 ? '' : c.searching[tries % c.searching.length]}</p>
      </div>
      {!found && (
        <Button3D block onClick={search}>
          {c.search}
        </Button3D>
      )}
    </div>
  );
}
