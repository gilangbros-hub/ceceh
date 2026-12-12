import { useState } from 'preact/hooks';
import { copy } from '../copy';
import type { GameProps } from '../../../components/career/useLoop';
import { Cutscene, type Panel } from '../../../components/cutscene/Cutscene';
import { Person, type Look } from '../../phase3/chapters/People';
import { Stamp } from '../../../ui/Stamp';
import { sfx } from '../../../core/audio';
import { petals } from '../../../core/confetti';

const c = copy.ch9;

/** The pelaminan: arch, drapes, flower pots. Drawn, warm palette. */
function Pelaminan({ children, dim = 0 }: { children?: preact.ComponentChildren; dim?: number }) {
  return (
    <div class="pelaminan" style={{ '--dim': dim } as Record<string, number>}>
      <svg class="pelaminan__bg" viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect width="320" height="200" fill="#fbf1de" />
        <path d="M40 200V70c0-40 54-62 120-62s120 22 120 62v130" fill="#f3e2bf" stroke="#c9a24a" stroke-width="3" />
        <path d="M58 200V78c0-30 46-50 102-50s102 20 102 50v122" fill="#fff8ea" />
        <path d="M40 70c30 20 60 22 80 6M280 70c-30 20-60 22-80 6" fill="none" stroke="#e6c46a" stroke-width="2" />
        {[60, 100, 140, 180, 220, 260].map((x) => (
          <g key={x}>
            <circle cx={x} cy={38 + Math.abs(160 - x) / 6} r="6" fill="#f7c6d0" />
            <circle cx={x + 8} cy={42 + Math.abs(160 - x) / 6} r="4" fill="#fff" />
          </g>
        ))}
        <rect x="0" y="176" width="320" height="24" fill="#e9d3a8" />
        {[22, 298].map((x) => (
          <g key={x}>
            <rect x={x - 10} y="150" width="20" height="26" fill="#c9a24a" />
            <circle cx={x - 6} cy="144" r="8" fill="#f7c6d0" />
            <circle cx={x + 6} cy="142" r="7" fill="#fff" />
            <circle cx={x} cy="136" r="7" fill="#e88aa8" />
          </g>
        ))}
      </svg>
      <div class="pelaminan__people">{children}</div>
    </div>
  );
}

const guests: Look[][] = [[], ['odoy', 'ance'], ['bunga', 'sisi', 'anggita'], []];

/** Ch9: the wedding. Tap through, hold for the moment, then the biggest level-up so far. */
export function Ch9Nikah({ onWin }: GameProps) {
  const [sah, setSah] = useState(false);
  const couple = <><Person look="sheilla" wed class="cut__person cut__person--l" /><Person look="cencih" wed class="cut__person cut__person--l" /></>;
  const panels: Panel[] = [
    ...c.panels.map(
      (t, i): Panel => ({
        kind: 'tap',
        scene: <Pelaminan>{i === 3 ? <Person look="cencih" wed class="cut__person cut__person--l" /> : guests[i].length ? guests[i].map((g) => <Person key={g} look={g} class="cut__person" />) : couple}</Pelaminan>,
        text: t,
      }),
    ),
    { kind: 'hold', label: c.hold, seconds: 3, onFull: () => { setSah(true); sfx.stamp(); petals(); }, scene: (p) => <Pelaminan dim={0.45 * (1 - p)}>{couple}</Pelaminan> },
    {
      kind: 'tap',
      onEnter: () => sfx.success(),
      scene: (
        <Pelaminan>
          {couple}
          <div class="cut__stamp cut__stamp--stack">
            {sah && <Stamp text={c.sah} tone="green" size="xl" rotate={-8} />}
          </div>
        </Pelaminan>
      ),
    },
    {
      kind: 'tap',
      onEnter: () => {
        petals();
        sfx.ding();
      },
      scene: (
        <Pelaminan>
          {couple}
          <div class="cut__stamp cut__stamp--stack">
            <Stamp text={c.stamp} tone="violet" size="xl" rotate={-6} />
            <p class="cut__levelup">{c.levelUp}</p>
          </div>
        </Pelaminan>
      ),
    },
    ...c.close.map((t): Panel => ({ kind: 'tap', scene: <Pelaminan>{couple}</Pelaminan>, text: <span class="cut__line">{t}</span> })),
  ];
  return <Cutscene tone="warm" panels={panels} tapHint={c.tap} onDone={onWin} />;
}
