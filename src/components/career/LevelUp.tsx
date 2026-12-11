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
      <div class="levelup__body">
        <Stamp text={careerCopy.levelUp.title} tone="yellow" size="xl" rotate={-6} />
        <p class="levelup__age">
          {careerCopy.levelUp.age(shownAge)}
        </p>
        <button type="button" class={`levelup__cake${blown ? ' is-blown' : ''}`} onClick={blow} aria-label={careerCopy.levelUp.cakeHint}>
          <span class="cake__flame" />
          <span class="cake__candle" />
          <span class="cake__top" />
          <span class="cake__base" />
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
