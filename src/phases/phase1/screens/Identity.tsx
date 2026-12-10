import { useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from '../copy';
import type { Saved } from '../logic';
import { Sheet } from '../../../ui/Sheet';
import { Button3D } from '../../../ui/Button3D';
import { Alarm } from '../../../ui/Alarm';
import { reducedMotion } from '../../../core/motion';
import { sfx } from '../../../core/audio';

interface Props {
  saved: Saved;
  update: (patch: Partial<Saved>) => void;
  onPass: () => void;
}

const MAX_DODGES = 3;

export function Identity({ saved, update, onPass }: Props) {
  const [error, setError] = useState(false);
  const [ok, setOk] = useState(false);
  const [gone, setGone] = useState(saved.radenDodges >= MAX_DODGES);
  const arena = useRef<HTMLDivElement>(null);
  const raden = useRef<HTMLDivElement>(null);
  const ceceh = useRef<HTMLDivElement>(null);
  const dodges = useRef(saved.radenDodges);

  useLayoutEffect(() => {
    if (gone && ceceh.current && !reducedMotion()) {
      gsap.to(ceceh.current, { scale: 1.1, repeat: -1, yoyo: true, duration: 0.6, ease: 'sine.inOut' });
    }
  }, [gone]);

  const onRaden = (e: PointerEvent) => {
    e.preventDefault();
    if (!saved.radenErrorSeen) {
      update({ radenErrorSeen: true });
      setError(true);
      return;
    }
    if (dodges.current >= MAX_DODGES) return;
    dodges.current += 1;
    update({ radenDodges: dodges.current });
    sfx.pop();
    const btn = raden.current!;
    const box = arena.current!.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    if (dodges.current >= MAX_DODGES) {
      // falls off the bottom of the screen
      const fall = () => setGone(true);
      if (reducedMotion()) fall();
      else gsap.to(btn, { y: window.innerHeight, rotate: 35, duration: 0.7, ease: 'power2.in', onComplete: fall });
      return;
    }
    const cur = gsap.getProperty(btn, 'x') as number;
    const curY = gsap.getProperty(btn, 'y') as number;
    const maxX = Math.max(0, (box.width - b.width) / 2);
    let x = (Math.random() * 2 - 1) * maxX;
    if (Math.abs(x - cur) < maxX * 0.5) x = cur > 0 ? -maxX * 0.8 : maxX * 0.8;
    // Only sideways and downwards, into the empty room under the buttons: never on top of "Enyaa!!".
    const room = Math.max(0, box.bottom - b.bottom + curY);
    const y = curY > room / 2 ? Math.random() * room * 0.3 : room * (0.6 + Math.random() * 0.4);
    gsap.to(btn, { x, y, rotate: (Math.random() * 2 - 1) * 8, duration: reducedMotion() ? 0 : 0.25, ease: 'power3.out' });
  };

  const onCeceh = () => {
    if (ok) return;
    sfx.success();
    setOk(true);
    setTimeout(onPass, 900);
  };

  const label = copy.identity.raden[Math.min(saved.radenDodges, copy.identity.raden.length - 1)];

  return (
    <>
      <Sheet open title={ok ? undefined : copy.identity.title} tilt>
        {ok ? (
          <div class="identity__ok" role="status">
            <span class="identity__check" aria-hidden="true" />
            <p class="identity__okTitle">{copy.identity.okTitle}</p>
            <p class="scribble">{copy.identity.okSub}</p>
          </div>
        ) : (
          <>
            <p class="sheet__sub">{copy.identity.sub}</p>
            <div class="identity__arena" ref={arena}>
              <div ref={ceceh} class="identity__ceceh">
                <Button3D block onClick={onCeceh}>
                  {copy.identity.ceceh}
                </Button3D>
              </div>
              {!gone && (
                <div ref={raden} class="identity__raden">
                  <Button3D block variant="secondary" onPointerDown={onRaden} onClick={(e: MouseEvent) => e.preventDefault()}>
                    {label}
                  </Button3D>
                </div>
              )}
            </div>
          </>
        )}
      </Sheet>
      {error && (
        <Alarm
          stamp={copy.identity.errorTitle}
          sub={copy.identity.errorBody}
          glitch
          minMs={1000}
          autoMs={2500}
          dismissHint={copy.identity.errorDismiss}
          onDismiss={() => setError(false)}
        />
      )}
    </>
  );
}
