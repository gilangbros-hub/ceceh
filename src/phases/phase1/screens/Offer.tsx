import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from '../copy';
import { Button3D } from '../../../ui/Button3D';
import { reducedMotion } from '../../../core/motion';

interface Props {
  onEnter: () => void;
}

/** Offer letter: the hook into Phase 2. Has to feel like day one, not the end. */
export function Offer({ onEnter }: Props) {
  const [cta, setCta] = useState(false);
  const letter = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!reducedMotion()) gsap.from(letter.current, { yPercent: 40, opacity: 0, rotate: 3, duration: 0.6, ease: 'power3.out' });
  }, []);
  useEffect(() => {
    const t = setTimeout(() => setCta(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <main class="desk">
      <article class="paper letter letter--offer" ref={letter}>
        <header class="letter__head">
          <span class="letter__logo" aria-hidden="true">BF</span>
          <div>
            <p class="letter__from">BCA Finance</p>
            <p class="letter__date">{copy.offer.date}</p>
          </div>
        </header>
        <h1 class="letter__title">{copy.offer.label}</h1>
        <p>{copy.offer.greeting}</p>
        <p>{copy.offer.body}</p>
        <p class="scribble scribble--l letter__teaser">{copy.offer.teaser}</p>
      </article>
      <div class={`offer__cta${cta ? ' is-on' : ''}`}>
        <Button3D block disabled={!cta} onClick={onEnter}>
          {copy.offer.cta}
        </Button3D>
      </div>
    </main>
  );
}
