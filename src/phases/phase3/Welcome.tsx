import { useEffect, useState } from 'preact/hooks';
import { copy } from './copy';
import { Button3D } from '../../ui/Button3D';

/** After JobStreet says yes: the BAF card drops in, then "Masuk kantor". Same layout as Phase 2's intro. */
export function Welcome({ onStart }: { onStart: () => void }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2400);
    return () => clearTimeout(t);
  }, []);
  const c = copy.welcome;
  return (
    <section class="stage stage--center">
      <div class="p2-intro">
        <p class="p2-intro__kicker">{c.kicker}</p>
        <h1 class="p2-intro__title">{c.title}</h1>
        <p class="p2-intro__sub">{c.sub}</p>
        <p class="scribble p2-intro__hint">{c.hudHint}</p>
      </div>
      <div class={`p2-intro__cta${ready ? ' is-on' : ''}`}>
        <Button3D block disabled={!ready} onClick={onStart}>
          {c.cta}
        </Button3D>
      </div>
    </section>
  );
}
