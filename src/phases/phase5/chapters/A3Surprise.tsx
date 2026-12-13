import { useRef, useState } from 'preact/hooks';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';
import { copy } from '../copy';
import { Hold } from '../Hold';
import { CakeTiers } from '../../../components/career/LevelUp';
import { Person } from '../../phase3/chapters/People';

const c = copy.a3;
type Danger = 'calm' | 'warn' | 'peek';

/** A3: hold to prepare, let go when the door shakes (3 caught = lose). Then two memory pins: PBTP and Hotel Aviary. */
export function A3Surprise({ difficulty, paused, onWin, onLose, start, onCheckpoint }: GameProps & { start: 'hide' | 'map'; onCheckpoint: () => void }) {
  const [part, setPart] = useState<'hide' | 'ready' | 'map'>(start);
  const [meter, setMeter] = useState(0);
  const [holding, setHolding] = useState(false);
  const [danger, setDanger] = useState<Danger>('calm');
  const [caught, setCaught] = useState(0);
  const [say, setSay] = useState(`${c.date} ${c.sub}`);
  const clock = useRef({ t: 0, next: 2.2, caughtThisPeek: false });
  const warn = [0.9, 1.3, 1.7][difficulty];

  useLoop((dt) => {
    const k = clock.current;
    k.t += dt;
    if (k.t >= k.next) {
      k.t = 0;
      if (danger === 'calm') {
        setDanger('warn');
        setSay(c.warn);
        sfx.tick();
        k.next = warn;
      } else if (danger === 'warn') {
        setDanger('peek');
        k.caughtThisPeek = false;
        k.next = 1.1;
      } else {
        setDanger('calm');
        if (!k.caughtThisPeek) setSay(c.safe);
        k.next = 1.8 + Math.random() * 1.4;
      }
    }
    if (danger === 'peek' && holding && !k.caughtThisPeek) {
      k.caughtThisPeek = true;
      setHolding(false);
      sfx.buzz();
      setSay(c.caught);
      if (caught + 1 >= 3) return onLose();
      setCaught(caught + 1);
    }
    if (holding && danger !== 'peek') {
      const m = meter + dt * 22;
      if (m >= 100) {
        setHolding(false);
        setMeter(100);
        sfx.success();
        onCheckpoint();
        setPart('ready');
        return;
      }
      setMeter(m);
    }
  }, part === 'hide' && !paused);

  if (part === 'map') return <Map onWin={onWin} />;

  return (
    <div class="arena p5hide">
      <Room meter={meter} danger={danger} />
      <p class="p5say">{part === 'ready' ? c.win : say}</p>
      <label class="p5hide__meter">
        {c.meter(Math.floor(meter))}
        <span class="p5meter p5meter--green">
          <span style={{ transform: `scaleX(${meter / 100})` }} />
        </span>
      </label>
      <span class="p5lives p5hide__lives">
        {[0, 1, 2].map((i) => (
          <i key={i} class={i < 3 - caught ? 'is-on' : ''} />
        ))}
      </span>
      {part === 'hide' ? (
        <Hold on={holding} onChange={setHolding}>
          {c.hold}
        </Hold>
      ) : (
        <Button3D block onClick={() => setPart('map')}>
          {c.next}
        </Button3D>
      )}
    </div>
  );
}

const FLAG_X = Array.from({ length: 9 }, (_, i) => 16 + i * 22);
const FLAG_C = ['#ffc53d', '#d62839', '#6f93d9', '#2e9e6b', '#f6d6e0'];

/** The living room: bunting, balloons, a gift and the cake fill in as the meter rises; Cencih peeks from the door. */
function Room({ meter, danger }: { meter: number; danger: Danger }) {
  const on = (at: number) => (meter >= at ? 'is-on' : '');
  return (
    <svg class="p5hide__room" viewBox="0 0 300 240" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect y="214" width="300" height="26" fill="#b98b62" />
      <path d="M0 214h300" stroke="#8a5a3c" stroke-width="3" />
      <path d="M6 22q100 24 200 0" fill="none" stroke="#8a5a3c" stroke-width="1.2" />
      {FLAG_X.map((x, i) => (
        <path key={x} class={`p5hide__bit ${on((i + 1) * 9)}`} d={`M${x - 8} ${24 + Math.sin((x / 212) * Math.PI) * 10}h16l-8 15z`} fill={FLAG_C[i % FLAG_C.length]} />
      ))}
      <rect x="208" y="62" width="80" height="152" fill="#3b2a22" />
      <clipPath id="p5-doorway">
        <rect x="208" y="62" width="80" height="152" />
      </clipPath>
      <g clip-path="url(#p5-doorway)">
        <g class="p5hide__peek">
          <path d="M202 140h44v74h-44z" fill="#3d5f8f" />
          <Person look="cencih" mood="look" box={[196, 84, 56, 63]} />
        </g>
      </g>
      <g class={`p5hide__door is-${danger}`}>
        <rect x="212" y="66" width="72" height="148" fill="#c99a6b" />
        <rect x="222" y="78" width="52" height="54" rx="2" fill="none" stroke="#a87a4e" stroke-width="3" />
        <rect x="222" y="144" width="52" height="58" rx="2" fill="none" stroke="#a87a4e" stroke-width="3" />
        <circle cx="222" cy="142" r="4" fill="#e6c46a" />
      </g>
      <rect x="204" y="58" width="88" height="8" fill="#8a5a3c" />
      <g class={`p5hide__bit ${on(30)}`}>
        <path d="M30 168c-4-30 6-60 0-90M44 168c2-34 14-56 18-80" fill="none" stroke="#56637b" stroke-width="1" />
        <ellipse cx="30" cy="66" rx="14" ry="17" fill="#e8667f" />
        <ellipse cx="62" cy="76" rx="13" ry="16" fill="#6f93d9" />
        <ellipse cx="46" cy="54" rx="13" ry="16" fill="#ffc53d" />
      </g>
      <rect x="14" y="166" width="176" height="8" rx="3" fill="#8a5a3c" />
      <path d="M24 174v40M180 174v40" stroke="#8a5a3c" stroke-width="6" />
      <g class={`p5hide__bit ${on(55)}`}>
        <rect x="136" y="134" width="40" height="32" fill="#4A3B9C" />
        <rect x="132" y="126" width="48" height="10" fill="#5b4bb0" />
        <path d="M154 126v40" stroke="#ffc53d" stroke-width="6" />
        <path d="M154 126c-10-12-18-4-10 0M154 126c10-12 18-4 10 0" fill="none" stroke="#ffc53d" stroke-width="3" />
      </g>
      <svg x="40" y="86" width="90" height="82" viewBox="0 40 140 96" overflow="visible">
        <g class="p5hide__cake" style={{ transform: `scale(${0.35 + (meter / 100) * 0.65})` }}>
          <CakeTiers />
        </g>
      </svg>
    </svg>
  );
}

function Map({ onWin }: { onWin: () => void }) {
  const [open, setOpen] = useState<string[]>([]);
  const [card, setCard] = useState<(typeof c.stops)[number] | null>(null);
  const all = open.length === c.stops.length;
  return (
    <div class="arena p5map">
      <p class="p5map__title">{c.mapTitle}</p>
      <svg class="p5map__bg" viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <pattern id="p5map-block" width="64" height="56" patternUnits="userSpaceOnUse">
            <rect x="4" y="4" width="56" height="48" rx="5" fill="#e2e5da" />
            <rect x="10" y="10" width="18" height="14" rx="2" fill="#d5d9cc" />
            <rect x="32" y="10" width="22" height="20" rx="2" fill="#d5d9cc" />
            <rect x="10" y="28" width="16" height="18" rx="2" fill="#d5d9cc" />
            <rect x="30" y="34" width="24" height="12" rx="2" fill="#d5d9cc" />
          </pattern>
        </defs>
        <rect width="360" height="600" fill="#f3f1e9" />
        <rect width="360" height="600" fill="url(#p5map-block)" />
        <path d="M-10 330c60-20 110 30 170 14s90-50 210-30" fill="none" stroke="#bcd8ea" stroke-width="16" stroke-linecap="round" />
        <rect x="200" y="96" width="130" height="100" rx="14" fill="#cfe3bf" />
        {[[222, 120], [256, 134], [296, 116], [236, 170], [276, 174], [310, 160]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="10" fill="#a9cc94" />
        ))}
        <path d="M0 246h360M108 0v600M252 0v600M0 446h360" stroke="#fff" stroke-width="14" />
        <path d="M0 246h360M108 0v600M252 0v600M0 446h360" stroke="#d9d3c2" stroke-width="16" stroke-opacity=".5" fill="none" style={{ mixBlendMode: 'multiply' }} />
        <path d="M0 246h360M108 0v600M252 0v600M0 446h360" stroke="#fff" stroke-width="12" />
      </svg>
      <svg class="p5map__bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M30 34C40 46 58 56 70 72" stroke="#4A3B9C" stroke-width="3" stroke-dasharray="6 6" stroke-linecap="round" fill="none" vector-effect="non-scaling-stroke" />
      </svg>
      {c.stops.map((s, i) => (
        <button
          type="button"
          key={s.id}
          class={`p5pin p5pin--${i}${open.includes(s.id) ? ' is-got' : ''}`}
          onClick={() => {
            if (open.includes(s.id)) return;
            sfx.ding();
            setCard(s);
          }}
        >
          <span class="p5pin__dot" aria-hidden="true" />
          <span class="p5pin__label">{s.name}</span>
        </button>
      ))}
      {!all && <p class="p5say">{c.mapHowto}</p>}
      {card && (
        <div class="overlay">
          <div class="p5card">
            <p class="p5card__title">{card.name}</p>
            <p>{card.body}</p>
            <Button3D
              block
              onClick={() => {
                const next = [...open, card.id];
                setOpen(next);
                setCard(null);
                if (next.length === c.stops.length) celebrate();
              }}
            >
              {c.close}
            </Button3D>
          </div>
        </div>
      )}
      {all && !card && (
        <div class="p5win">
          <p class="scribble">{c.mapCencih}</p>
          <Button3D onClick={onWin}>{c.next}</Button3D>
        </div>
      )}
    </div>
  );
}
