import { useEffect, useState } from 'preact/hooks';
import { copy } from '../copy';
import type { GameProps } from '../../../components/career/useLoop';
import { Cutscene, type Panel } from '../../../components/cutscene/Cutscene';
import { Person } from '../../phase3/chapters/People';
import { Stamp } from '../../../ui/Stamp';
import { sfx, rain } from '../../../core/audio';

const c = copy.ch2;

/** Rain lines and green hills. Translate-only animation. */
function Bogor({ children }: { children?: preact.ComponentChildren }) {
  return (
    <div class="bogor">
      <svg class="bogor__hills" viewBox="0 0 320 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 70c40-30 80-30 120-8s70 18 110-6 70-20 90-8v72H0z" fill="#7fb07a" />
        <path d="M0 92c50-18 90-14 140 0s90 10 180-10v38H0z" fill="#4f8f5b" />
      </svg>
      <div class="hujan" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 6) * -0.23}s`, animationDuration: `${0.7 + (i % 4) * 0.12}s` }} />
        ))}
      </div>
      <div class="bogor__people">{children}</div>
    </div>
  );
}

function RingBox({ p }: { p: number }) {
  return (
    <svg class="ringbox" viewBox="0 0 120 100" aria-hidden="true">
      <rect x="22" y="52" width="76" height="40" rx="6" fill="#7a1f2b" />
      <rect x="30" y="58" width="60" height="26" rx="4" fill="#3d0f16" />
      <g style={{ opacity: p }}>
        <circle cx="60" cy="66" r="9" fill="none" stroke="#e6c46a" stroke-width="3.5" />
        <path d="M54 56l6-7 6 7-6 4z" fill="#dff3ff" stroke="#9fd0ea" stroke-width="1" />
        {p >= 1 && <circle class="ringbox__shine" cx="64" cy="52" r="3" fill="#fff" />}
      </g>
      {/* the lid swings open around its back hinge */}
      <g style={{ transform: `rotate(${-110 * p}deg)`, transformOrigin: '22px 52px' }}>
        <rect x="22" y="40" width="76" height="14" rx="6" fill="#922636" />
      </g>
    </svg>
  );
}

/** Ch2: the personal proposal. No losing. One button: "Iya". */
export function Ch2Bogor({ onWin }: GameProps) {
  const [said, setSaid] = useState(false);
  useEffect(() => () => rain(false), []);
  const couple = (mood?: 'look') => (
    <>
      <Person look="sheilla" mood={mood} class="cut__person" />
      <Person look="cencih" class="cut__person" />
    </>
  );
  const panels: Panel[] = [
    ...c.panels.map(
      (p, i): Panel => ({
        kind: 'tap',
        onEnter: i === 0 ? () => rain(true) : undefined,
        scene: <Bogor>{couple(i === 2 ? 'look' : undefined)}</Bogor>,
        text: (
          <>
            {p.text}
            {p.cencih && <span class="scribble cut__scribble">{p.cencih}</span>}
          </>
        ),
      }),
    ),
    { kind: 'hold', label: c.hold, seconds: 2.2, onFull: () => sfx.ding(), scene: (p) => <Bogor><RingBox p={p} /></Bogor> },
    ...c.lines.slice(0, -1).map((l): Panel => ({ kind: 'tap', scene: <Bogor><RingBox p={1} /></Bogor>, text: <span class="cut__line">{l}</span> })),
    {
      kind: 'button',
      label: c.yes,
      scene: <Bogor><RingBox p={1} /></Bogor>,
      text: <span class="cut__line cut__line--big">{c.lines[c.lines.length - 1]}</span>,
    },
    {
      kind: 'tap',
      onEnter: () => setSaid(true),
      scene: (
        <Bogor>
          {couple()}
          <div class="cut__stamp">{said && <Stamp text={c.stamp} tone="violet" size="m" rotate={-6} />}</div>
        </Bogor>
      ),
      text: c.after,
    },
  ];
  return (
    <Cutscene
      tone="rain"
      panels={panels}
      tapHint={c.tap}
      onDone={() => {
        rain(false);
        onWin();
      }}
    />
  );
}
