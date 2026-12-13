import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from '../copy';
import { AGE_NOW } from '../facts';
import { Button3D } from '../../../ui/Button3D';
import { reducedMotion } from '../../../core/motion';
import { sfx, unlock } from '../../../core/audio';

// x, y, colour, tilt
const BALLOONS = [
  [44, 34, '#d62839', -12],
  [80, 26, '#ffc53d', 0],
  [116, 36, '#6f93d9', 12],
] as const;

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
        <svg class="welcome__balloons" viewBox="0 0 160 120" aria-hidden="true">
          {BALLOONS.map(([x, y, c, r], i) => (
            <g key={i} class="welcome__balloon" style={{ animationDelay: `${i * 0.4}s` }}>
              <path d={`M${x} ${y + 22}Q${(x + 80) / 2 + (i - 1) * 6} ${y + 50} 80 112`} fill="none" stroke="#8494a8" stroke-width="1.2" />
              <ellipse cx={x} cy={y} rx="17" ry="21" fill={c} transform={`rotate(${r} ${x} ${y})`} />
              <ellipse cx={x - 6} cy={y - 8} rx="4" ry="6" fill="#fff" opacity="0.45" transform={`rotate(${r} ${x} ${y})`} />
              <path d={`M${x - 3} ${y + 24}h6l-3-4z`} fill={c} />
            </g>
          ))}
        </svg>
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
