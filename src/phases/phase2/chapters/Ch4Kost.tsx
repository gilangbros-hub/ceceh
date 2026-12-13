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
  { x: 70, y: 25 },
  { x: 80, y: 44 },
  { x: 58, y: 62 },
];

const pts = [START, ...PINS];
const line = (p: { x: number; y: number }[]) => (p.length > 1 ? 'M' + p.map((q) => `${q.x} ${q.y}`).join(' L') : '');

/** Jaksel from above: blocks, a park, a kali. Its own box (slice), so it only sets the mood under the pins. */
function Backdrop() {
  return (
    <svg class="map__ground" viewBox="0 0 360 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="p2map-block" width="64" height="56" patternUnits="userSpaceOnUse">
          <rect x="4" y="4" width="56" height="48" rx="5" fill="#e2e5da" />
          <rect x="10" y="10" width="18" height="14" rx="2" fill="#d5d9cc" />
          <rect x="32" y="10" width="22" height="20" rx="2" fill="#d5d9cc" />
          <rect x="10" y="28" width="16" height="18" rx="2" fill="#d5d9cc" />
          <rect x="30" y="34" width="24" height="12" rx="2" fill="#d5d9cc" />
        </pattern>
      </defs>
      <rect width="360" height="600" fill="#f3f1e9" />
      <rect width="360" height="600" fill="url(#p2map-block)" />
      <path d="M0 236c40-10 70 20 110 12s60-40 100-30" fill="none" stroke="#bcd8ea" stroke-width="14" stroke-linecap="round" />
      <rect x="196" y="420" width="120" height="96" rx="14" fill="#cfe3bf" />
      {[[214, 440], [244, 452], [280, 436], [226, 486], [262, 492], [296, 476]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="9" fill="#a9cc94" />
      ))}
      <rect x="20" y="120" width="72" height="60" rx="12" fill="#cfe3bf" />
      <circle cx="44" cy="146" r="9" fill="#a9cc94" />
      <circle cx="68" cy="156" r="8" fill="#a9cc94" />
    </svg>
  );
}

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
      <Backdrop />
      <svg class="map__roads" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {/* main road north from Lebak Bulus, with the MRT line beside it */}
        <path d="M44 100 C46 80 62 66 80 50 S76 20 70 0" class="map__road map__road--edge" />
        <path d="M44 100 C46 80 62 66 80 50 S76 20 70 0" class="map__road" />
        <path d="M48 100 C50 80 66 66 84 50 S80 20 74 0" class="map__rail" />
        <path d="M0 58 C30 52 60 40 100 30" class="map__road map__road--edge map__road--toll" />
        <path d="M0 58 C30 52 60 40 100 30" class="map__road map__road--toll" />
        <path d={line(pts.slice(pin))} class="map__route" />
        <path d={line(pts.slice(0, pin + 1))} class="map__route is-done" />
      </svg>
      <span class="map__office" style={{ left: `${START.x}%`, top: `${START.y}%` }}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 22V6l8-4 8 4v16z" fill="#1B2A4A" />
          <path d="M8 9h2v2H8zM14 9h2v2h-2zM8 13h2v2H8zM14 13h2v2h-2zM10 18h4v4h-4z" fill="#ffd27a" />
        </svg>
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
          <svg viewBox="0 0 28 36" class="pin__svg" aria-hidden="true">
            <ellipse cx="14" cy="34" rx="6" ry="2" fill="rgba(27,42,74,0.25)" />
            <path d="M14 34C14 34 3 22 3 13a11 11 0 0 1 22 0c0 9-11 21-11 21z" class="pin__body" />
            {i < pin ? (
              <path d="M9 13l3.5 3.5L19 10" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
            ) : (
              <text x="14" y="17.5" text-anchor="middle" class="pin__num">{i + 1}</text>
            )}
          </svg>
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
