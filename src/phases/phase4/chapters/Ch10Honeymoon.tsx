import { useEffect, useState } from 'preact/hooks';
import { copy } from '../copy';
import type { GameProps } from '../../../components/career/useLoop';
import { HONEYMOON } from '../timeline';
import { Stamp } from '../../../ui/Stamp';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';

const c = copy.ch10;
type Card = (typeof c.cards)[number];
// pin positions on the drawn map, % of the map box; the hub (hotel) sits in the middle
const PINS: Record<string, { x: number; y: number }> = {
  coconut: { x: 22, y: 26 },
  nanyang: { x: 78, y: 30 },
  bolo: { x: 26, y: 76 },
  kaya: { x: 74, y: 74 },
};
const HUB = { x: 50, y: 52 };

/** Ch10: food map of Singapore, four cards to collect, then a quick hop to Malaysia. No losing. */
export function Ch10Honeymoon({ paused, onWin, opened, onOpen, onDate }: GameProps & { opened: string[]; onOpen: (ids: string[]) => void; onDate: (d: string) => void }) {
  const [have, setHave] = useState<string[]>(opened);
  const [walk, setWalk] = useState<Card | null>(null);
  const [card, setCard] = useState<Card | null>(null);
  const [part, setPart] = useState<'map' | 'done' | 'passport' | 'stamped'>(opened.length >= 4 ? 'done' : 'map');

  useEffect(() => onDate(HONEYMOON.sg), []);

  const go = (k: Card) => {
    if (paused || walk || card || have.includes(k.id)) return;
    sfx.whoosh();
    setWalk(k);
    setTimeout(() => {
      setWalk(null);
      setCard(k);
      sfx.ding();
    }, 900);
  };

  const keep = () => {
    if (!card) return;
    const next = [...have, card.id];
    setHave(next);
    onOpen(next);
    setCard(null);
    if (next.length >= 4) {
      celebrate();
      sfx.success();
      setPart('done');
    }
  };

  if (part === 'passport' || part === 'stamped')
    return (
      <div class="arena arena--travel">
        <button
          type="button"
          class="passport"
          onClick={() => {
            if (part === 'stamped') return;
            sfx.stamp();
            setPart('stamped');
            onDate(HONEYMOON.my);
          }}
        >
          <svg class="passport__cover" viewBox="0 0 180 240" aria-hidden="true">
            <rect x="10" y="10" width="160" height="220" rx="6" fill="none" stroke="#e6c46a" stroke-width="1.5" />
            <text x="90" y="56" text-anchor="middle" class="passport__word">PASPOR</text>
            <circle cx="90" cy="118" r="30" fill="none" stroke="#e6c46a" stroke-width="2" />
            <path d="M90 94l6 16h17l-14 10 5 17-14-10-14 10 5-17-14-10h17z" fill="#e6c46a" />
            <rect x="76" y="186" width="28" height="18" rx="3" fill="none" stroke="#e6c46a" stroke-width="1.5" />
            <circle cx="90" cy="195" r="5" fill="none" stroke="#e6c46a" stroke-width="1.5" />
          </svg>
          {part === 'stamped' && <Stamp text={c.stamp} tone="violet" size="m" rotate={-10} />}
        </button>
        {part === 'passport' && <p class="cut__hint">{c.passport}</p>}
        {part === 'stamped' && (
          <div class="travel__end">
            <div class="train" aria-hidden="true">
              <span />
            </div>
            <p>{c.my}</p>
            <Button3D
              block
              onClick={() => {
                onDate(HONEYMOON.back);
                onWin();
              }}
            >
              {c.home}
            </Button3D>
          </div>
        )}
      </div>
    );

  const walker = walk ? PINS[walk.id] : HUB;
  return (
    <div class="arena arena--travel">
      <p class="quiz__counter">{c.collected(have.length)}</p>
      <div class="sgmap">
        <svg class="sgmap__bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <rect width="100" height="100" fill="#d8ecf2" />
          <path d="M6 30c10-14 30-20 48-16s34 4 40 16 2 34-8 46-34 18-52 12S0 64 2 50s0-14 4-20z" fill="#f4efe1" stroke="#c9bfa7" stroke-width="0.6" />
          <path d="M14 52c20-4 44-2 72 2M50 18c-2 22-2 44 2 70M20 30c14 12 40 20 64 30" fill="none" stroke="#e3d8bd" stroke-width="2" />
          {Object.entries(PINS).map(([id, p]) => (
            <path key={id} d={`M${HUB.x} ${HUB.y}L${p.x} ${p.y}`} stroke="#4A3B9C" stroke-width="0.6" stroke-dasharray="1.6 1.6" />
          ))}
        </svg>
        <span class="sgmap__hub" style={{ left: `${HUB.x}%`, top: `${HUB.y}%` }}>
          {c.hub}
        </span>
        {c.cards.map((k) => {
          const p = PINS[k.id];
          const got = have.includes(k.id);
          return (
            <button type="button" key={k.id} class={`sgpin${got ? ' is-got' : ''}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} onClick={() => go(k)} disabled={got}>
              <span class="sgpin__dot" aria-hidden="true" />
              <span class="sgpin__label">
                {k.place}
                <small>{k.item}</small>
              </span>
            </button>
          );
        })}
        <span class="sgmap__walker" style={{ left: `${walker.x}%`, top: `${walker.y}%` }} aria-hidden="true" />
      </div>
      <p class="tray__sub scribble">{c.sub}</p>
      {card && (
        <div class="overlay">
          <div class="foodcard">
            <p class="foodcard__place">{card.place}</p>
            <p class="foodcard__item">{card.item}</p>
            <p class="foodcard__rating">{card.rating}</p>
            <p class="foodcard__note">{card.note}</p>
            <Button3D block onClick={keep}>
              {c.close}
            </Button3D>
          </div>
        </div>
      )}
      {part === 'done' && (
        <div class="ch-win">
          <Stamp text={c.badgeNow} tone="green" size="m" rotate={-4} />
          <p>{c.done}</p>
          <Button3D onClick={() => setPart('passport')}>{c.next}</Button3D>
        </div>
      )}
    </div>
  );
}
