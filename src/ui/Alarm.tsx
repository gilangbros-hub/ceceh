import type { ComponentChildren } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { flash, shake } from '../core/motion';
import { sfx } from '../core/audio';
import { Stamp } from './Stamp';

interface Props {
  stamp: string;
  sub?: string;
  /** Tap anywhere closes it, but only after minMs. */
  onDismiss?: () => void;
  minMs?: number;
  /** Close by itself after this long. */
  autoMs?: number;
  dismissHint?: string;
  children?: ComponentChildren;
  glitch?: boolean;
}

/** Full-screen red error: flash, shake, stamp. The visual replacement for vibration on iPhone. */
export function Alarm({ stamp, sub, onDismiss, minMs = 1000, autoMs, dismissHint, children, glitch }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [canClose, setCanClose] = useState(false);
  useLayoutEffect(() => {
    sfx.buzz();
    flash(root.current);
    shake(root.current?.querySelector('.alarm__body') ?? null);
  }, []);
  useEffect(() => {
    const t1 = setTimeout(() => setCanClose(true), minMs);
    const t2 = autoMs && onDismiss ? setTimeout(onDismiss, autoMs) : undefined;
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return (
    <div class="alarm" ref={root} role="alert" onClick={() => canClose && onDismiss?.()}>
      <div class="alarm__body">
        <Stamp text={stamp} tone="red" rotate={-7} size="xl" silent />
        {sub && <p class={`alarm__sub${glitch ? ' glitch' : ''}`} data-text={sub}>{sub}</p>}
        {children}
        {dismissHint && onDismiss && <p class={`alarm__hint${canClose ? ' is-on' : ''}`}>{dismissHint}</p>}
      </div>
    </div>
  );
}
