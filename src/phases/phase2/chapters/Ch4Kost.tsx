import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { Button3D } from '../../../ui/Button3D';
import { Stamp } from '../../../ui/Stamp';
import { sfx } from '../../../core/audio';
import { shake } from '../../../core/motion';
import { celebrate } from '../../../core/confetti';
import { Angkot, Car, KostRoom } from './KostRoom';

const c = copy.ch4;
// Map positions in %, purely illustrative. Start = BCA Finance, Lebak Bulus.
const START = { x: 42, y: 88 };
const PINS = [
  { x: 24, y: 70 },
  { x: 14, y: 40 },
  { x: 70, y: 16 },
  { x: 80, y: 44 },
  { x: 58, y: 62 },
];

type View = 'map' | 'travel' | 'card' | 'verdict' | 'found';

interface Props {
  /** Pins already done (0–5), from the save slot. */
  pin: number;
  onPin: (pin: number) => void;
  onWin: () => void;
}

/** Ch4: tap the next pin, ride there, read the kost ad, take it or skip it. Can't lose. */
export function Ch4Kost({ pin: savedPin, onPin, onWin }: Props) {
  const [pin, setPin] = useState(Math.min(savedPin, PINS.length - 1));
  const [view, setView] = useState<View>('map');
  const [pos, setPos] = useState(pin === 0 ? START : PINS[pin - 1]);
  const [stuck, setStuck] = useState(false);
  const [verdict, setVerdict] = useState<'no' | 'skip'>('no');
  const [cost, setCost] = useState<string | null>(null);
  const [nudge, setNudge] = useState<string | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const kost = c.kosts[pin];

  useEffect(() => {
    if (view !== 'travel') return;
    const angkot = kost.ride === 'angkot';
    const timers: number[] = [];
    // angkot waits to fill up first, the car moves at once and then can't park
    timers.push(window.setTimeout(() => setPos(PINS[pin]), angkot ? 1100 : 50));
    timers.push(window.setTimeout(() => {
      setCost(angkot ? `−3 · ${c.angkot.cost}` : `−5 · ${c.car.cost}`);
      if (!angkot) setStuck(true);
    }, angkot ? 2300 : 1300));
    timers.push(window.setTimeout(() => {
      setStuck(false);
      setCost(null);
      setView('card');
    }, angkot ? 3300 : 3100));
    return () => timers.forEach(clearTimeout);
  }, [view]);

  const go = (i: number) => {
    if (view !== 'map' || i !== pin) return;
    sfx.whoosh();
    setView('travel');
  };

  const take = () => {
    if (pin === PINS.length - 1) {
      setView('found');
      sfx.stamp();
      celebrate();
      return;
    }
    setVerdict('no');
    setView('verdict');
  };

  const skip = () => {
    if (pin === PINS.length - 1) {
      shake(card.current);
      setNudge(kost.skip);
      return;
    }
    setVerdict('skip');
    setView('verdict');
  };

  const next = () => {
    const n = pin + 1;
    onPin(n);
    setPin(n);
    setView('map');
    setNudge(null);
  };

  return (
    <div class="arena arena--map">
      <span class={`rain rain--${pin}`} aria-hidden="true" />
      <p class="scribble map__intro">{c.intro}</p>
      <span class="map__weather">{c.weather[pin]}</span>
      <svg class="map__roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M42 88 L24 70 L14 40 L70 16 L80 44 L58 62" fill="none" stroke="#c4d2dc" stroke-width="2.4" stroke-dasharray="3 2" stroke-linecap="round" />
        <path d="M0 55 L100 30" stroke="#ffffff" stroke-width="5" />
        <path d="M35 0 L50 100" stroke="#ffffff" stroke-width="4" />
      </svg>
      <span class="map__office" style={{ left: `${START.x}%`, top: `${START.y}%` }}>
        BCA Finance
      </span>
      {PINS.map((pt, i) => (
        <button
          type="button"
          key={i}
          class={`pin${i < pin ? ' is-done' : ''}${i === pin && view === 'map' ? ' is-next' : ''}`}
          style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
          onClick={() => go(i)}
          disabled={i !== pin || view !== 'map'}
        >
          <span class="pin__dot" />
          <span class="pin__label">{c.kosts[i].area}</span>
        </button>
      ))}
      {/* full-size layer moved with translate(%), so the ride animates transform, not left/top */}
      <span class="vehicle-track" style={{ transform: `translate(${pos.x}%, ${pos.y}%)` }} aria-hidden="true">
        <span class={`vehicle${stuck ? ' is-stuck' : ''}`}>{kost.ride === 'angkot' ? <Angkot /> : <Car />}</span>
      </span>
      {view === 'travel' && (
        <p class="travel-note">{kost.ride === 'angkot' ? c.angkot.wait : stuck ? c.car.stuck : ''}</p>
      )}
      {cost && <span class="cost-float">{cost}</span>}

      {(view === 'card' || view === 'verdict') && (
        <div class="kost-card" ref={card}>
          <KostRoom i={pin} />
          <p class="kost-card__name">{kost.name}</p>
          <p class="kost-card__price">{kost.price}</p>
          <p class="kost-card__perks">{kost.perks.join(' · ')}</p>
          {kost.note && <p class="kost-card__note">{kost.note}</p>}
          {view === 'card' ? (
            <>
              {nudge && <p class="scribble kost-card__nudge">{nudge}</p>}
              <div class="kost-card__actions">
                <Button3D variant="secondary" onClick={skip}>
                  {c.skip}
                </Button3D>
                <Button3D class={nudge ? 'is-pulse' : ''} onClick={take}>
                  {c.take}
                </Button3D>
              </div>
            </>
          ) : (
            <>
              {verdict === 'no' ? (
                <>
                  <div class="kost-card__stamp">
                    <Stamp text={c.rejected} size="m" />
                  </div>
                  <p class="kost-card__reason">{kost.no}</p>
                </>
              ) : (
                <p class="scribble kost-card__reason">{kost.skip}</p>
              )}
              <Button3D block onClick={next}>
                {c.next}
              </Button3D>
            </>
          )}
        </div>
      )}

      {view === 'found' && (
        <div class="kost-card kost-card--found">
          <KostRoom i={pin} />
          <Stamp text={c.found} tone="green" size="m" rotate={-5} />
          <p class="kost-card__name">{kost.name}</p>
          <p class="kost-card__note">{kost.note}</p>
          <p>{c.foundSub}</p>
          <p class="scribble">{c.valentine}</p>
          <Button3D block onClick={onWin}>
            {c.next}
          </Button3D>
        </div>
      )}
    </div>
  );
}
