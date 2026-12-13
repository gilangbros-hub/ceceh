import { useRef, useState } from 'preact/hooks';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';
import { copy } from '../copy';

const c = copy.a3;
type Danger = 'calm' | 'warn' | 'peek';

/** A3: hold to prepare, let go when the door shakes (3 caught = lose). Then two memory pins: PBTP and Hotel Aviary. */
export function A3Surprise({ difficulty, paused, onWin, onLose, start, onCheckpoint }: GameProps & { start: 'hide' | 'map'; onCheckpoint: () => void }) {
  const [part, setPart] = useState<'hide' | 'ready' | 'map'>(start);
  const [meter, setMeter] = useState(0);
  const [holding, setHolding] = useState(false);
  const [danger, setDanger] = useState<Danger>('calm');
  const [caught, setCaught] = useState(0);
  const [say, setSay] = useState(c.sub);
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
      <div class={`p5hide__door is-${danger}`} aria-hidden="true">
        <span class="p5hide__peek" />
      </div>
      <div class="p5hide__table" aria-hidden="true">
        <span class="p5hide__box" style={{ opacity: 0.3 + meter / 140 }} />
        <span class="p5hide__cake" style={{ transform: `scale(${0.4 + meter / 166})` }} />
      </div>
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
        <button
          type="button"
          class={`p5hold${holding ? ' is-on' : ''}`}
          onPointerDown={(e) => {
            setHolding(true);
            try {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            } catch {
              /* capture is a nicety: the hold still works without it */
            }
          }}
          onPointerUp={() => setHolding(false)}
          onPointerCancel={() => setHolding(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          {c.hold}
        </button>
      ) : (
        <Button3D block onClick={() => setPart('map')}>
          {c.next}
        </Button3D>
      )}
    </div>
  );
}

function Map({ onWin }: { onWin: () => void }) {
  const [open, setOpen] = useState<string[]>([]);
  const [card, setCard] = useState<(typeof c.stops)[number] | null>(null);
  const all = open.length === c.stops.length;
  return (
    <div class="arena p5map">
      <p class="p5map__title">{c.mapTitle}</p>
      <svg class="p5map__bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <rect width="100" height="100" fill="#f4efe1" />
        <path d="M0 40h100M30 0v100M70 0v100M0 75h100" stroke="#e3d8bd" stroke-width="3" />
        <path d="M30 30C45 40 55 55 70 68" stroke="#4A3B9C" stroke-width="1" stroke-dasharray="2 2" fill="none" />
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
