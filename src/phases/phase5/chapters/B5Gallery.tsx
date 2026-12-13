import { useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { copy } from '../copy';

const c = copy.b5;
type Item = (typeof c.items)[number];

/** B5 MemoryGallery: three loved things, each opened with its own small animation. No losing. */
export function B5Gallery({ onWin }: GameProps) {
  const [open, setOpen] = useState<string[]>([]);
  const [card, setCard] = useState<Item | null>(null);
  const all = open.length === c.items.length;
  return (
    <div class="arena p5gallery">
      <p class="p5gallery__intro">{c.intro}</p>
      <div class="p5gallery__row">
        {c.items.map((it) => (
          <button
            type="button"
            key={it.id}
            class={`p5frame${open.includes(it.id) ? ' is-seen' : ''}`}
            onClick={() => {
              sfx.ding();
              setCard(it);
            }}
          >
            <Thumb id={it.id} />
            <span class="p5frame__name">{it.name}</span>
            <span class="p5frame__state" role="img" aria-label={open.includes(it.id) ? c.saved : c.open}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d={open.includes(it.id) ? 'M5 10.5l3.5 3.5 7-8' : 'M8 5l5 5-5 5'} fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
          </button>
        ))}
      </div>
      {!all && <p class="p5say">{c.tap}</p>}
      {card && (
        <div class="overlay">
          <div class="p5card p5card--memory">
            <Scene id={card.id} />
            <p class="p5card__title">{card.name}</p>
            <p>{card.body}</p>
            <Button3D
              block
              onClick={() => {
                if (!open.includes(card.id)) setOpen([...open, card.id]);
                setCard(null);
              }}
            >
              {c.close}
            </Button3D>
          </div>
        </div>
      )}
      {all && !card && (
        <Button3D block onClick={onWin}>
          {c.next}
        </Button3D>
      )}
    </div>
  );
}

const LAYERS = ['#D62839', '#ff8a3d', '#FFC53D', '#2E9E6B', '#3d7fd9', '#4A3B9C'];

/** Rainbow cake slice, side view: six sponge layers with cream between, frosting on top. */
function CakeSlice({ drop }: { drop?: boolean }) {
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true">
      <ellipse cx="50" cy="82" rx="46" ry="6" fill="#e6ddd0" />
      <ellipse cx="50" cy="80" rx="40" ry="4" fill="#fff" />
      {LAYERS.map((col, i) => (
        <g key={col} class={drop ? 'p5layer' : undefined} style={drop ? { animationDelay: `${i * 0.22}s` } : undefined}>
          <rect x="18" y={70 - i * 9} width="64" height="8" fill={col} />
          <rect x="18" y={69 - i * 9} width="64" height="1.6" fill="#fff8ef" />
        </g>
      ))}
      <g class={drop ? 'p5layer' : undefined} style={drop ? { animationDelay: `${LAYERS.length * 0.22}s` } : undefined}>
        <path d="M16 20c0-5 4-8 9-8h50c5 0 9 3 9 8v4H16z" fill="#fff8ef" />
        <path d="M18 24c3 3 6 3 8 0s6 3 9 0 6 3 9 0 6 3 9 0 6 3 9 0 6 3 9 0 5 3 7 0" fill="none" stroke="#fff8ef" stroke-width="3" />
        <circle cx="50" cy="9" r="5" fill="#D62839" />
        <path d="M50 4c1-3 4-4 6-3" stroke="#2E9E6B" stroke-width="1.6" fill="none" />
      </g>
    </svg>
  );
}

/** Bolu ketan hitam: a dark purple-black square slice on a plate. */
function Bolu({ steam }: { steam?: boolean }) {
  return (
    <svg viewBox="0 0 100 90" aria-hidden="true">
      {steam &&
        [34, 50, 66].map((x, i) => (
          <path key={x} class="p5bolu-steam" style={{ animationDelay: `${i * 0.45}s` }} d={`M${x} 34c-4-5 4-8 0-13s4-8 0-13`} fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" />
        ))}
      <ellipse cx="50" cy="80" rx="44" ry="7" fill="#e6ddd0" />
      <ellipse cx="50" cy="78" rx="38" ry="5" fill="#fff" />
      <path d="M22 44l14-8h44l-14 8z" fill="#5a4150" />
      <path d="M66 44l14-8v32l-14 8z" fill="#2a1d26" />
      <rect x="22" y="44" width="44" height="32" fill="#3a2a32" />
      <g fill="#5e4652">
        <circle cx="30" cy="52" r="1.4" />
        <circle cx="44" cy="58" r="1.2" />
        <circle cx="56" cy="50" r="1.4" />
        <circle cx="36" cy="66" r="1.2" />
        <circle cx="58" cy="68" r="1.3" />
      </g>
    </svg>
  );
}

function Thumb({ id }: { id: string }) {
  return (
    <span class={`p5thumb p5thumb--${id}`} aria-hidden="true">
      {id === 'cake' ? <CakeSlice /> : id === 'bolu' ? <Bolu /> : <Polo />}
    </span>
  );
}

function Scene({ id }: { id: string }) {
  if (id === 'cake')
    return (
      <div class="p5scene p5scene--cake" aria-hidden="true">
        <CakeSlice drop />
      </div>
    );
  if (id === 'bolu')
    return (
      <div class="p5scene p5scene--bolu" aria-hidden="true">
        <Bolu steam />
      </div>
    );
  return (
    <div class="p5scene p5scene--polo" aria-hidden="true">
      <span class="p5scene__road" />
      <span class="p5scene__car">
        <Polo />
      </span>
    </div>
  );
}

/** A white hatchback, drawn (no badge, no logo). */
function Polo() {
  return (
    <svg viewBox="0 0 120 60">
      <path d="M8 40c0-8 4-12 12-13l14-13c4-3 8-4 14-4h28c7 0 11 2 15 7l9 10c8 1 12 5 12 13v4H8z" fill="#fff" stroke="#1B2A4A" stroke-width="3" stroke-linejoin="round" />
      <path d="M40 17h18v12H28zM64 17h14c4 0 6 2 8 4l6 8H64z" fill="#9fd3e6" stroke="#1B2A4A" stroke-width="2" />
      <circle cx="30" cy="46" r="9" fill="#1B2A4A" />
      <circle cx="90" cy="46" r="9" fill="#1B2A4A" />
      <circle cx="30" cy="46" r="3.5" fill="#c4d2dc" />
      <circle cx="90" cy="46" r="3.5" fill="#c4d2dc" />
    </svg>
  );
}
