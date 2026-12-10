import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from '../copy';
import { AGE_NOW } from '../facts';
import { Button3D } from '../../../ui/Button3D';
import { reducedMotion } from '../../../core/motion';
import { sfx, unlock } from '../../../core/audio';

interface Props {
  dimmed: boolean;
  onThanks: () => void;
}

export function Welcome({ dimmed, onThanks }: Props) {
  const root = useRef<HTMLElement>(null);
  const [age, setAge] = useState(reducedMotion() ? AGE_NOW : 0);
  const tapped = useRef(false);

  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const q = gsap.utils.selector(root.current);
    const counter = { n: 0 };
    const tl = gsap.timeline();
    tl.from(q('.welcome__hello span'), { opacity: 0, y: 16, rotate: -8, stagger: 0.045, duration: 0.3, ease: 'power3.out' })
      .from(q('.welcome__title'), { opacity: 0, y: 10, duration: 0.3 }, '-=0.1')
      .to(counter, { n: AGE_NOW, duration: 1.2, ease: 'power2.out', onUpdate: () => setAge(Math.round(counter.n)) }, '<')
      .from(q('.welcome__cta'), { opacity: 0, y: 12, duration: 0.4, ease: 'power3.out' })
      .add(() => {
        // three slow breaths to say "tap me", then still
        gsap.to(q('.welcome__cta .btn3d'), { scale: 1.03, repeat: 5, yoyo: true, duration: 0.9, ease: 'sine.inOut' });
      });
    return () => tl.kill();
  }, []);

  const thanks = () => {
    if (tapped.current) return;
    tapped.current = true;
    unlock();
    sfx.ding();
    setTimeout(() => {
      sfx.scratch();
      onThanks();
    }, 500);
  };

  return (
    <main class={`desk desk--center${dimmed ? ' is-dimmed' : ''}`} ref={root} inert={dimmed}>
      <section class="welcome">
        <h1 class="welcome__hello scribble" aria-label={copy.welcome.hello}>
          {[...copy.welcome.hello].map((ch, i) => (
            <span key={i} aria-hidden="true">
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </h1>
        <p class="welcome__title">
          {copy.welcome.titleBefore}
          <span class="welcome__age" aria-label={String(AGE_NOW)}>
            {age}
          </span>
          {copy.welcome.titleAfter}
        </p>
        <div class="welcome__cta">
          <Button3D onClick={thanks}>{copy.welcome.cta}</Button3D>
        </div>
      </section>
    </main>
  );
}
