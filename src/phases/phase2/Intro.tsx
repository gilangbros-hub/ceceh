import { useEffect, useState } from 'preact/hooks';
import { copy } from './copy';
import { Button3D } from '../../ui/Button3D';

/** Phase 2 title. The HUD drops in above it; the button appears once the bars have filled. */
export function Intro({ onStart }: { onStart: () => void }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2400);
    return () => clearTimeout(t);
  }, []);
  return (
    <section class="stage stage--center">
      <div class="p2-intro">
        <p class="p2-intro__kicker">{copy.intro.kicker}</p>
        <h1 class="p2-intro__title">{copy.intro.title}</h1>
        <p class="p2-intro__sub">{copy.intro.sub}</p>
        <p class="scribble p2-intro__hint">{copy.intro.hudHint}</p>
      </div>
      <div class={`p2-intro__cta${ready ? ' is-on' : ''}`}>
        <Button3D block disabled={!ready} onClick={onStart}>
          {copy.intro.cta}
        </Button3D>
      </div>
    </section>
  );
}
