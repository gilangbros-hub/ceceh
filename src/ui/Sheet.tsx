import type { ComponentChildren } from 'preact';
import { useLayoutEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';
import { reducedMotion, shake } from '../core/motion';

interface Props {
  open: boolean;
  title?: string;
  onClose?: () => void; // omit to make the sheet impossible to dismiss
  children: ComponentChildren;
  tilt?: boolean;
  labelledBy?: string;
}

/** Bottom sheet. Without onClose, tapping the backdrop just nudges the sheet. */
export function Sheet({ open, title, onClose, children, tilt, labelledBy }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!open || !panel.current) return;
    if (reducedMotion()) {
      gsap.fromTo(panel.current, { opacity: 0 }, { opacity: 1, duration: 0.2 });
      return;
    }
    gsap.fromTo(
      panel.current,
      { yPercent: 110, rotate: tilt ? -4 : 0 },
      { yPercent: 0, rotate: 0, duration: 0.45, ease: 'back.out(1.4)' },
    );
  }, [open]);
  if (!open) return null;
  return (
    <div class="sheet" role="dialog" aria-modal="true" aria-label={labelledBy ? undefined : title} aria-labelledby={labelledBy}>
      <div class="sheet__backdrop" onClick={() => (onClose ? onClose() : shake(panel.current))} />
      <div class="sheet__panel" ref={panel}>
        {title && <h2 class="sheet__title">{title}</h2>}
        {children}
      </div>
    </div>
  );
}
