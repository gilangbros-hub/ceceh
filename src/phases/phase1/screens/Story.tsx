import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy, MONTHS } from '../copy';
import { Button3D } from '../../../ui/Button3D';
import { reducedMotion } from '../../../core/motion';
import { sfx } from '../../../core/audio';
import { Person } from '../../phase3/chapters/People';

interface Props {
  onDone: () => void;
}

const FULL = copy.story.hmm;

/** "Hmm.. Oke... Oke..Oke...." typed like someone thinking, then the trip back to 2021. */
export function Story({ onDone }: Props) {
  const [typed, setTyped] = useState(reducedMotion() ? FULL.length : 0);
  const [travel, setTravel] = useState(false);
  const done = typed >= FULL.length;

  useEffect(() => {
    if (done) return;
    const ch = FULL[typed];
    const prev = FULL[typed - 1];
    const delay = prev === '.' && ch !== '.' ? 420 : ch === '.' ? 260 : 70;
    const t = setTimeout(() => {
      if (ch !== ' ' && ch !== '.') sfx.tick();
      setTyped((n) => n + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [typed, done]);

  if (travel) return <TimeTravel onDone={onDone} />;

  return (
    <main class="desk desk--center" onClick={() => !done && setTyped(FULL.length)}>
      <section class="story">
        <p class="story__hmm scribble" aria-label={FULL}>
          <span aria-hidden="true">{FULL.slice(0, typed)}</span>
          {!done && <span class="caret" aria-hidden="true" />}
        </p>
        <Person look="cencih" mood="look" class="story__cencih" />
        <p class={`story__line${done ? ' is-on' : ''}`}>{copy.story.line}</p>
        <div class={`story__cta${done ? ' is-on' : ''}`}>
          <Button3D disabled={!done} onClick={() => setTravel(true)}>
            {copy.story.cta}
          </Button3D>
        </div>
      </section>
    </main>
  );
}

// Month by month from January 2027 back to October 2021.
const STEPS: { day: number; month: number; year: number }[] = (() => {
  const out = [];
  for (let y = 2027, m = 1; y > 2021 || (y === 2021 && m >= 10); ) {
    out.push({ day: 5, month: m, year: y });
    m -= 1;
    if (m === 0) {
      m = 12;
      y -= 1;
    }
  }
  return out;
})();

function TimeTravel({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(reducedMotion() ? STEPS.length - 1 : 0);
  const page = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion()) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
    const s = { n: 0 };
    const tl = gsap.timeline({ onComplete: () => setTimeout(onDone, 700) });
    tl.to(s, {
      n: STEPS.length - 1,
      duration: 1.6,
      ease: 'power2.inOut',
      onUpdate: () => {
        const n = Math.round(s.n);
        setI((old) => {
          if (old !== n) sfx.tick();
          return n;
        });
      },
    }).fromTo(page.current, { scale: 1.04 }, { scale: 1, duration: 0.3, ease: 'power3.out' });
    return () => tl.kill();
  }, []);
  const d = STEPS[i];
  return (
    <main class="desk desk--center">
      <div class="calendar" ref={page} aria-live="polite">
        <div class="calendar__rings" aria-hidden="true" />
        <p class="calendar__month">
          {MONTHS[d.month - 1]} {d.year}
        </p>
        <p class="calendar__day">{d.day}</p>
      </div>
      <p class="scribble travel__caption">{copy.story.travel}</p>
    </main>
  );
}
