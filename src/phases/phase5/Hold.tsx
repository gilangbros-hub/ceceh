import type { ComponentChildren } from 'preact';

/** Press-and-hold button (A3 "Siapin", C3 candle). The parent owns `on` and fills its own meter. */
export function Hold({ on, onChange, class: cls, children }: { on: boolean; onChange: (on: boolean) => void; class?: string; children: ComponentChildren }) {
  return (
    <button
      type="button"
      class={`p5hold${cls ? ` ${cls}` : ''}${on ? ' is-on' : ''}`}
      onPointerDown={(e) => {
        onChange(true);
        try {
          (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
        } catch {
          /* capture is a nicety: the hold still works without it */
        }
      }}
      onPointerUp={() => onChange(false)}
      onPointerCancel={() => onChange(false)}
      onContextMenu={(e) => e.preventDefault()}
    >
      {children}
    </button>
  );
}
