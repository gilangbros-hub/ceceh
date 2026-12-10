import gsap from 'gsap';

const query = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;

export function reducedMotion(): boolean {
  return query?.matches ?? false;
}

/** Visual stand-in for vibration (iOS Safari has no Vibration API). Max 400 ms. */
export function shake(el: Element | null) {
  if (!el) return;
  if (reducedMotion()) {
    flash(el);
    return;
  }
  gsap.fromTo(
    el,
    { x: 0 },
    { keyframes: { x: [0, -12, 11, -9, 7, -4, 0] }, duration: 0.4, ease: 'none', clearProps: 'x' },
  );
}

/** Red flash on an element, max 200 ms in, then fades. */
export function flash(el: Element | null) {
  if (!el) return;
  gsap.fromTo(el, { boxShadow: 'inset 0 0 0 999px rgba(214,40,57,.35)' }, { boxShadow: 'inset 0 0 0 999px rgba(214,40,57,0)', duration: 0.45, ease: 'power2.out', clearProps: 'boxShadow' });
}

/** Rubber stamp landing: big and faint to normal, slight overshoot. */
export function stampIn(el: Element | null, rotate = -8) {
  if (!el) return gsap.timeline();
  if (reducedMotion()) return gsap.fromTo(el, { opacity: 0, rotate }, { opacity: 1, rotate, duration: 0.2 });
  return gsap.fromTo(
    el,
    { scale: 2.4, opacity: 0, rotate: rotate - 10 },
    { scale: 1, opacity: 1, rotate, duration: 0.32, ease: 'back.out(2.2)' },
  );
}

export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
