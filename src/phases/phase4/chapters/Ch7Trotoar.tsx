import { useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Person } from '../../phase3/chapters/People';
import { Stamp } from '../../../ui/Stamp';
import { sfx } from '../../../core/audio';

const c = copy.ch7;
// obstacles before the last kerb, input lag (s), lives, scroll speed (% of width per s)
const PARAMS = [
  { count: 8, lag: 0.12, lives: 3, speed: 42 },
  { count: 6, lag: 0.06, lives: 3, speed: 36 },
  { count: 4, lag: 0, lives: 5, speed: 32 },
];
const ME_X = 22; // % from left
const JUMP = 0.72; // s in the air
const GAP = 46; // % between obstacles

type Phase = 'walk' | 'fall' | 'failed' | 'unlocked' | 'chair' | 'home';

/** Ch7: walk home full of bakso. Every sidewalk but the last can be jumped. Then the wheelchair. */
export function Ch7Trotoar({ difficulty, paused, onWin, onLose, fallen, onFallen }: GameProps & { fallen: boolean; onFallen: () => void }) {
  const [phase, setPhase] = useState<Phase>(fallen ? 'unlocked' : 'walk');
  if (phase === 'chair' || phase === 'home') return <Chair paused={paused} onWin={onWin} />;
  if (phase === 'unlocked')
    return (
      <div class="arena arena--street" onClick={() => setPhase('chair')}>
        <Street />
        <div class="fallcard">
          <Stamp text={c.unlocked} tone="violet" size="m" rotate={-4} />
          <p class="cut__hint">{c.tap}</p>
        </div>
      </div>
    );
  return (
    <Walk
      difficulty={difficulty}
      paused={paused}
      onLose={onLose}
      onFallen={() => {
        onFallen();
        setPhase('unlocked');
      }}
    />
  );
}

function Street({ offset = 0 }: { offset?: number }) {
  return (
    <div class="street" aria-hidden="true">
      <div class="street__wall" style={{ backgroundPositionX: `${-offset * 2}px` }} />
      <span class="street__sign">{c.sign}</span>
      <div class="street__walk" style={{ backgroundPositionX: `${-offset * 4}px` }} />
      <div class="street__road" />
    </div>
  );
}

function Obstacle({ kind }: { kind: number }) {
  // simple drawn props, all fit a 40x28 box
  const shapes = [
    <ellipse cx="20" cy="24" rx="16" ry="4" fill="#3b3b3b" />,
    <path d="M6 26l6-10h18l4 10z" fill="#c9c2b4" stroke="#8a8170" />,
    <g><ellipse cx="20" cy="22" rx="13" ry="6" fill="#f0a35e" /><circle cx="31" cy="18" r="5" fill="#f0a35e" /><path d="M29 14l1-4 3 3M34 14l1-4" stroke="#f0a35e" stroke-width="2" /></g>,
    <g><rect x="14" y="4" width="12" height="22" rx="4" fill="#ff8c1a" /><circle cx="20" cy="4" r="4" fill="#f3cfb0" /></g>,
    <g><rect x="4" y="10" width="30" height="12" fill="#8a6a4a" /><circle cx="10" cy="24" r="4" fill="#333" /><circle cx="28" cy="24" r="4" fill="#333" /></g>,
    <path d="M2 24c8-6 14 4 20-2s10 2 16-2" stroke="#222" stroke-width="2.5" fill="none" />,
    <ellipse cx="20" cy="25" rx="17" ry="3.5" fill="#6f93d9" opacity="0.8" />,
    <g><path d="M12 14h16l-3 12H15z" fill="#c0603a" /><circle cx="16" cy="10" r="5" fill="#4f8f5b" /><circle cx="24" cy="9" r="6" fill="#4f8f5b" /></g>,
  ];
  return (
    <svg viewBox="0 0 40 28" class="obst__svg" aria-hidden="true">
      {shapes[kind % shapes.length]}
    </svg>
  );
}

function Walk({ difficulty, paused, onLose, onFallen }: Pick<GameProps, 'difficulty' | 'paused' | 'onLose'> & { onFallen: () => void }) {
  const p = PARAMS[difficulty];
  const [, render] = useState(0);
  const s = useRef({
    dist: 0, // % scrolled
    air: -1, // seconds into a jump, -1 on the ground
    pendingJump: -1, // seconds until a lagged jump starts
    bumps: 0,
    hit: new Set<number>(),
    slow: 1,
    fallT: -1,
  });
  const [phase, setPhase] = useState<'walk' | 'fall' | 'failed'>('walk');
  const [say, setSay] = useState<string | null>(null);
  const done = useRef(false);

  // obstacle i sits at x = 110 + i*GAP - dist ; the last one (index count) is the kerb
  const obstacles = Array.from({ length: p.count + 1 }, (_, i) => i);
  const xOf = (i: number) => 110 + i * GAP - s.current.dist;

  useLoop((dt) => {
    const st = s.current;
    if (phase === 'walk') {
      st.dist += p.speed * dt;
      if (st.pendingJump >= 0) {
        st.pendingJump -= dt;
        if (st.pendingJump < 0) st.air = 0;
      }
      if (st.air >= 0) {
        st.air += dt;
        if (st.air > JUMP) st.air = -1;
      }
      const height = st.air >= 0 ? Math.sin((st.air / JUMP) * Math.PI) : 0;
      for (const i of obstacles) {
        const x = xOf(i);
        if (i === p.count) {
          // the kerb: no hitbox for jumping, it always wins
          if (x < ME_X + 6) {
            setPhase('fall');
            st.fallT = 0;
            sfx.whoosh();
          }
          continue;
        }
        if (st.hit.has(i)) continue;
        if (Math.abs(x - ME_X) < 5 && height < 0.45) {
          st.hit.add(i);
          st.bumps += 1;
          sfx.buzz();
          setSay(c.bump(c.obstacles[i % c.obstacles.length]));
          setTimeout(() => setSay(null), 900);
          if (st.bumps >= p.lives && !done.current) {
            done.current = true;
            setTimeout(onLose, 600);
          }
        }
      }
      if (xOf(p.count - 1) < ME_X - 4 && xOf(p.count) > 60 && !say) setSay(c.lastWarn);
    } else if (phase === 'fall') {
      st.fallT += dt * 0.35; // slow motion
      st.dist += p.speed * dt * 0.08;
      if (st.fallT > 1) {
        setPhase('failed');
        sfx.stamp();
      }
    }
    render((n) => n + 1);
  }, !paused && phase !== 'failed' && !done.current);

  const jump = () => {
    const st = s.current;
    if (paused || phase !== 'walk' || st.air >= 0 || st.pendingJump >= 0) return;
    // the kerb is "invisible": jumping right before it does nothing
    if (xOf(p.count) - ME_X < 22) return;
    st.pendingJump = p.lag;
    if (p.lag === 0) {
      st.pendingJump = -1;
      st.air = 0;
    }
    sfx.tick();
  };

  const st = s.current;
  const height = st.air >= 0 ? Math.sin((st.air / JUMP) * Math.PI) : 0;
  const fall = Math.min(1, Math.max(0, st.fallT));

  return (
    <div class="arena arena--street" onPointerDown={phase === 'walk' ? jump : undefined}>
      <Street offset={st.dist} />
      <p class="quiz__counter">
        <span class="lives" aria-hidden="true">
          {Array.from({ length: p.lives }, (_, i) => (
            <span key={i} class={i < p.lives - st.bumps ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      {obstacles.map((i) => {
        const x = xOf(i);
        if (x < -20 || x > 120) return null;
        return i === p.count ? (
          <span key={i} class="kerb" style={{ transform: `translateX(${x}cqw)` }} aria-hidden="true" />
        ) : (
          <span key={i} class={`obst${st.hit.has(i) ? ' is-hit' : ''}`} style={{ transform: `translateX(${x}cqw)` }}>
            <Obstacle kind={i} />
          </span>
        );
      })}
      <span
        class={`walker${phase !== 'walk' ? ' is-fall' : ''}`}
        style={{
          transform: `translate(${ME_X}cqw, ${-height * 90 + fall * 30}px) rotate(${fall * -84}deg)`,
        }}
        aria-hidden="true"
      >
        <Person look="sheilla" mood={phase === 'walk' ? 'smile' : 'sad'} class="walker__svg" />
      </span>
      {phase === 'walk' && <span class="street__tap">{c.jump}</span>}
      {phase === 'fall' && <p class="slowmo">{c.slowmo}</p>}
      {phase === 'failed' && (
        <button type="button" class="fallcard fallcard--grey" onClick={onFallen}>
          <Stamp text={c.failed} tone="red" size="l" rotate={-8} />
          <span class="fallcard__sub">{c.failedSub}</span>
          <span class="scribble">{c.failedCencih}</span>
          <span class="cut__hint">{c.tap}</span>
        </button>
      )}
      {say && phase === 'walk' && <p class={`quiz__say${say === c.lastWarn ? '' : ' is-bad'}`}>{say}</p>}
    </div>
  );
}

/** Part B: Cencih pushes, Sheilla steers between two lanes. Can't lose; bumps just wobble. */
function Chair({ paused, onWin }: { paused: boolean; onWin: () => void }) {
  const [lane, setLane] = useState(0);
  const [, render] = useState(0);
  const s = useRef({ t: 0, items: [] as { lane: number; y: number; hit: boolean; key: number }[], next: 1, key: 0, wobble: 0 });
  const [say, setSay] = useState<string | null>(null);
  const [home, setHome] = useState(false);
  const laneRef = useRef(0);
  laneRef.current = lane;
  const LEN = 20;

  useLoop((dt) => {
    const st = s.current;
    st.t += dt;
    st.wobble = Math.max(0, st.wobble - dt);
    st.next -= dt;
    if (st.next <= 0 && st.t < LEN - 2) {
      st.next = 1.4 + Math.random() * 0.6;
      st.items.push({ lane: Math.random() < 0.5 ? 0 : 1, y: -10, hit: false, key: ++st.key });
    }
    for (const it of st.items) {
      it.y += 55 * dt;
      if (!it.hit && it.y > 70 && it.y < 82 && it.lane === laneRef.current) {
        it.hit = true;
        st.wobble = 0.5;
        sfx.buzz();
        setSay(c.b.bumps[st.key % c.b.bumps.length]);
        setTimeout(() => setSay(null), 1100);
      }
    }
    st.items = st.items.filter((i) => i.y < 110);
    if (st.t >= LEN && !home) {
      setHome(true);
      sfx.success();
      setTimeout(onWin, 2000);
    }
    render((n) => n + 1);
  }, !paused && !home);

  const st = s.current;
  return (
    <div class="arena arena--chair">
      <div class="lane-road" aria-hidden="true">
        <span class="lane-road__dash" style={{ backgroundPositionY: `${st.t * 120}px` }} />
      </div>
      {st.items.map((it) => (
        <span key={it.key} class={`bump${it.hit ? ' is-hit' : ''}`} style={{ transform: `translate(${it.lane ? 62 : 14}cqw, ${it.y}cqh)` }} aria-hidden="true" />
      ))}
      {home && <span class="kost-sign">{c.b.home}</span>}
      <span class={`chair${st.wobble > 0 ? ' is-wobble' : ''}`} style={{ transform: `translateX(${lane ? 56 : 8}cqw)` }} aria-hidden="true">
        <Person look="cencih" class="chair__pusher" />
        <svg class="chair__svg" viewBox="0 0 80 60">
          <rect x="16" y="20" width="48" height="22" rx="4" fill="#4a5568" />
          <circle cx="16" cy="44" r="14" fill="none" stroke="#2d3748" stroke-width="4" />
          <circle cx="64" cy="44" r="14" fill="none" stroke="#2d3748" stroke-width="4" />
        </svg>
        <Person look="sheilla" class="chair__rider" />
      </span>
      <p class="chair__howto">{c.b.howto}</p>
      <div class="chair__controls">
        <button type="button" class="tray" onPointerDown={() => setLane(0)}>
          {c.b.left}
        </button>
        <button type="button" class="tray" onPointerDown={() => setLane(1)}>
          {c.b.right}
        </button>
      </div>
      {say && <p class="quiz__say">{say}</p>}
      {home && (
        <div class="ch-win">
          <p>{c.win}</p>
        </div>
      )}
    </div>
  );
}
