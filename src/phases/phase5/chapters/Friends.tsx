import { useState } from 'preact/hooks';
import { sfx } from '../../../core/audio';

// Flat friend avatars for the flashback (no photos). Told apart by hair and top colour only.

type Hair = 'long' | 'bob' | 'tail' | 'short';
const LOOKS: Record<string, { hair: Hair; top: string; tone: string }> = {
  Dewi: { hair: 'long', top: '#2E9E6B', tone: '#3a2a22' },
  Ades: { hair: 'bob', top: '#FFC53D', tone: '#241d1a' },
  Raras: { hair: 'tail', top: '#D62839', tone: '#4a3020' },
  Gika: { hair: 'bob', top: '#4A3B9C', tone: '#2a201b' },
  Cory: { hair: 'long', top: '#6f93d9', tone: '#5a3a26' },
  Monik: { hair: 'tail', top: '#E8667F', tone: '#1f1a17' },
  Edwin: { hair: 'short', top: '#1B2A4A', tone: '#241d1a' },
};

export function Avatar({ name }: { name: string }) {
  const l = LOOKS[name] ?? LOOKS.Dewi;
  return (
    <svg viewBox="0 0 64 64" class="p5avatar" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill="#fbf4e6" />
      {l.hair === 'long' && <path d="M14 34c0-16 8-22 18-22s18 6 18 22v18H14z" fill={l.tone} />}
      {l.hair === 'tail' && <path d="M46 22c8 4 8 16 2 22-1-8-2-14-6-18z" fill={l.tone} />}
      <path d="M10 64c2-12 10-16 22-16s20 4 22 16z" fill={l.top} />
      <circle cx="32" cy="30" r="13" fill="#f3cfb0" />
      {l.hair === 'short' && <path d="M19 28c0-9 6-13 13-13s13 4 13 13c-3-4-8-6-13-6s-10 2-13 6z" fill={l.tone} />}
      {l.hair !== 'short' && <path d="M19 30c0-10 6-15 13-15s13 5 13 15c-4-5-9-7-13-7s-9 2-13 7z" fill={l.tone} />}
      {l.hair === 'bob' && <path d="M18 30v10h5V28zM46 30v10h-5V28z" fill={l.tone} />}
      <circle cx="27" cy="31" r="1.6" fill="#2a1f1a" />
      <circle cx="37" cy="31" r="1.6" fill="#2a1f1a" />
      <path d="M28 36c2 2 6 2 8 0" fill="none" stroke="#2a1f1a" stroke-width="1.5" stroke-linecap="round" />
    </svg>
  );
}

/** Tap-to-reveal friend cards. Calls onAll once every card is open. */
export function FriendCards({ friends, onAll }: { friends: { name: string; line: string }[]; onAll: () => void }) {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div class="p5friends">
      {friends.map((f, i) => {
        const on = open.includes(f.name);
        return (
          <button
            type="button"
            key={f.name}
            class={`p5friend${on ? ' is-open' : ''}`}
            style={{ transform: `rotate(${i % 2 ? 2 : -2}deg)` }}
            onClick={() => {
              if (on) return;
              sfx.pop();
              const next = [...open, f.name];
              setOpen(next);
              if (next.length === friends.length) onAll();
            }}
          >
            <Avatar name={f.name} />
            <b>{f.name}</b>
            {on && <span>{f.line}</span>}
          </button>
        );
      })}
    </div>
  );
}
