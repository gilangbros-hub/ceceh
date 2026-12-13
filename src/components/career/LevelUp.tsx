import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { careerCopy } from './copy';
import { Button3D } from '../../ui/Button3D';
import { reducedMotion } from '../../core/motion';
import { sfx } from '../../core/audio';
import { celebrate } from '../../core/confetti';
import { Stamp } from '../../ui/Stamp';

interface Props {
  age: number;
  bonus: string;
  /** Cencih's line for this birthday; defaults to the shared one. */
  cencih?: string;
  /** Applies the reward. Called once, when the candle is blown. Safe to repeat (ledger is idempotent). */
  onReward: () => void;
  onDone: () => void;
}

const FLAGS = Array.from({ length: 13 }, (_, i) => 16 + i * 24);
const BUNTING = ['#ffc53d', '#d62839', '#6f93d9', '#2e9e6b', '#f6d6e0'];
const SPRINKLES = [[38, 92, '#ffc53d'], [56, 104, '#6f93d9'], [82, 96, '#2e9e6b'], [102, 106, '#ffc53d'], [30, 108, '#d62839'], [70, 110, '#d62839'], [52, 66, '#6f93d9'], [86, 70, '#ffc53d']] as const;

/** Plate and two frosted tiers with sprinkles, in a 140-wide box (tiers from y 52 to the plate at 126). Phase 5's ending reuses it. */
export function CakeTiers() {
  return (
    <>
      <ellipse cx="70" cy="126" rx="64" ry="8" fill="#c8d3e6" />
      <rect x="14" y="80" width="112" height="44" rx="8" fill="#f6d6e0" />
      <rect x="14" y="110" width="112" height="14" rx="6" fill="#e8b4c4" />
      <path d="M14 88V84q0-4 4-4h104q4 0 4 4v4q-6 8-12 0t-12 0-12 0-12 0-12 0-12 0-12 0-12 0-12 0z" fill="#fff" />
      <rect x="34" y="52" width="72" height="30" rx="6" fill="#f6d6e0" />
      <path d="M34 60v-2q0-6 6-6h60q6 0 6 6v2q-6 7-12 0t-12 0-12 0-12 0-12 0q-6 7-12 0z" fill="#fff" />
      {SPRINKLES.map(([x, y, c]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="6" height="2.5" rx="1.2" fill={c} transform={`rotate(${(x * 7) % 60 - 30} ${x + 3} ${y + 1})`} />
      ))}
    </>
  );
}

/** Two-tier cake with the new age as number candles, one flame per digit. */
function Cake({ age }: { age: number }) {
  const digits = String(age).split('');
  const x0 = 70 - ((digits.length - 1) * 22) / 2;
  return (
    <svg viewBox="0 0 140 136" class="cake__svg" aria-hidden="true">
      <CakeTiers />
      {digits.map((d, i) => (
        <g key={i} transform={`translate(${x0 + i * 22} 0)`}>
          <path d="M0 24v-6" stroke="#1B2A4A" stroke-width="1.5" />
          <text y="50" text-anchor="middle" class="cake__digit">{d}</text>
          <path d="M0 4c4 5 4 10 0 13-4-3-4-8 0-13z" class="cake__flame" />
          <path d="M0 16c-3-4 3-6 0-10s3-6 0-9" class="cake__smoke" />
        </g>
      ))}
    </svg>
  );
}

/** RPG level-up between chapters. Same component for every birthday. */
export function LevelUp({ age, bonus, cencih, onReward, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [blown, setBlown] = useState(false);
  const [shownAge, setShownAge] = useState(reducedMotion() ? age : age - 1);

  useLayoutEffect(() => {
    sfx.success();
    if (reducedMotion() || !root.current) return;
    const q = gsap.utils.selector(root.current);
    const tl = gsap.timeline();
    tl.add(() => {}, 0.5)
      .add(() => {
        setShownAge(age);
        sfx.ding();
      }, '+=0.4')
      .from(q('.levelup__cake'), { y: 40, opacity: 0, duration: 0.4, ease: 'power3.out' }, '+=0.2');
    return () => tl.kill();
  }, []);

  const blow = () => {
    if (blown) return;
    setBlown(true);
    setShownAge(age);
    sfx.pop();
    celebrate();
    onReward();
  };

  return (
    <div class="levelup" ref={root}>
      <svg class="levelup__bunting" viewBox="0 0 320 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 4Q160 30 320 4" fill="none" stroke="#c8d3e6" stroke-width="1.5" />
        {FLAGS.map((x, i) => {
          const y = 4 + 26 * (1 - ((x - 160) / 160) ** 2) * 0.5;
          return <path key={x} d={`M${x - 9} ${y}L${x + 9} ${y}L${x} ${y + 16}z`} fill={BUNTING[i % BUNTING.length]} />;
        })}
      </svg>
      <div class="levelup__body">
        <Stamp text={careerCopy.levelUp.title} tone="yellow" size="xl" rotate={-6} />
        <p class="levelup__age">
          {careerCopy.levelUp.age(shownAge)}
        </p>
        <button type="button" class={`levelup__cake${blown ? ' is-blown' : ''}`} onClick={blow} aria-label={careerCopy.levelUp.cakeHint}>
          <Cake age={age} />
        </button>
        {!blown ? (
          <p class="levelup__hint">{careerCopy.levelUp.cakeHint}</p>
        ) : (
          <>
            <p class="levelup__bonus">{careerCopy.levelUp.bonus(bonus)}</p>
            <p class="scribble levelup__cencih">{cencih ?? careerCopy.levelUp.cencih}</p>
            <Button3D onClick={onDone}>{careerCopy.chapter.next}</Button3D>
          </>
        )}
      </div>
    </div>
  );
}
