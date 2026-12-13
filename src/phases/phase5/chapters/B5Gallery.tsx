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
            <span>{it.name}</span>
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

function Thumb({ id }: { id: string }) {
  if (id === 'cake')
    return (
      <span class="p5thumb p5thumb--cake" aria-hidden="true">
        {LAYERS.map((col) => (
          <i key={col} style={{ background: col }} />
        ))}
      </span>
    );
  if (id === 'bolu') return <span class="p5thumb p5thumb--bolu" aria-hidden="true" />;
  return (
    <span class="p5thumb p5thumb--polo" aria-hidden="true">
      <Polo />
    </span>
  );
}

function Scene({ id }: { id: string }) {
  if (id === 'cake')
    return (
      <div class="p5scene p5scene--cake" aria-hidden="true">
        {LAYERS.map((col, i) => (
          <i key={col} style={{ background: col, animationDelay: `${(LAYERS.length - 1 - i) * 0.25}s` }} />
        ))}
      </div>
    );
  if (id === 'bolu')
    return (
      <div class="p5scene p5scene--bolu" aria-hidden="true">
        <span class="p5scene__slice" />
        {[0, 1, 2].map((i) => (
          <span key={i} class="p5scene__steam" style={{ left: `${36 + i * 14}%`, animationDelay: `${i * 0.4}s` }} />
        ))}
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
