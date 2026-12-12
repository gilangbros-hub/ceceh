import { useEffect, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { useLoop } from '../career/useLoop';
import { Button3D } from '../../ui/Button3D';
import { sfx } from '../../core/audio';

// Interactive cutscene for the slow moments (propose, parents, lamaran, wedding).
// A list of panels: tap to advance, hold to reveal, or one button. No losing, no clock.
// See docs/phase-4/02-state-machine.md, "Ch2 Bogor dan Ch9 Nikah".

export type Panel =
  | { kind: 'tap'; scene?: ComponentChildren; text?: ComponentChildren; onEnter?: () => void }
  | { kind: 'hold'; scene?: (progress: number) => ComponentChildren; text?: ComponentChildren; label: string; seconds: number; onEnter?: () => void; onFull?: () => void }
  | { kind: 'button'; scene?: ComponentChildren; text?: ComponentChildren; label: string; onEnter?: () => void };

interface Props {
  panels: Panel[];
  onDone: () => void;
  /** Small hint under tap panels. */
  tapHint: string;
  tone?: 'day' | 'night' | 'rain' | 'warm';
}

const MIN_MS = 700;

export function Cutscene({ panels, onDone, tapHint, tone = 'day' }: Props) {
  const [i, setI] = useState(0);
  const enteredAt = useRef(performance.now());
  const done = useRef(false);
  const panel = panels[i];

  useEffect(() => {
    enteredAt.current = performance.now();
    panel?.onEnter?.();
  }, [i]);

  const next = () => {
    if (performance.now() - enteredAt.current < MIN_MS || done.current) return;
    if (i + 1 >= panels.length) {
      done.current = true;
      onDone();
    } else setI(i + 1);
  };

  if (!panel) return null;
  return (
    <div class={`cut cut--${tone}`} onClick={panel.kind === 'tap' ? next : undefined}>
      <div class="cut__scene" key={i}>
        {panel.kind === 'hold' ? null : panel.scene}
        {panel.kind === 'hold' && <HoldScene panel={panel} onFull={() => setTimeout(() => setI((n) => Math.min(n + 1, panels.length - 1)), 900)} last={i + 1 >= panels.length} onDone={onDone} />}
      </div>
      {panel.kind !== 'hold' && panel.text && (
        <p class="cut__text" key={`t${i}`}>
          {panel.text}
        </p>
      )}
      {panel.kind === 'tap' && <p class="cut__hint">{tapHint}</p>}
      {panel.kind === 'button' && (
        <div class="cut__cta">
          <Button3D block onClick={next}>
            {panel.label}
          </Button3D>
        </div>
      )}
    </div>
  );
}

function HoldScene({ panel, onFull, last, onDone }: { panel: Extract<Panel, { kind: 'hold' }>; onFull: () => void; last: boolean; onDone: () => void }) {
  const [p, setP] = useState(0);
  const [full, setFull] = useState(false);
  const holding = useRef(false);
  const lastTick = useRef(0);

  useLoop((dt) => {
    if (full) return;
    const np = holding.current ? Math.min(1, p + dt / panel.seconds) : Math.max(0, p - dt / (panel.seconds * 2));
    if (np !== p) setP(np);
    // soft tick every 10 %
    const step = Math.floor(np * 10);
    if (holding.current && step > lastTick.current) sfx.tick();
    lastTick.current = step;
    if (np >= 1) {
      setFull(true);
      holding.current = false;
      panel.onFull?.();
      if (last) setTimeout(onDone, 1400);
      else onFull();
    }
  }, !full);

  useEffect(() => {
    const hide = () => (holding.current = false);
    document.addEventListener('visibilitychange', hide);
    return () => document.removeEventListener('visibilitychange', hide);
  }, []);

  const down = (e: PointerEvent) => {
    e.preventDefault();
    holding.current = true;
  };
  const up = () => (holding.current = false);

  return (
    <>
      {panel.scene?.(p)}
      {panel.text && <p class="cut__text">{panel.text}</p>}
      {!full && (
        <button
          type="button"
          class="hold"
          onPointerDown={down}
          onPointerUp={up}
          onPointerLeave={up}
          onPointerCancel={up}
          onContextMenu={(e) => e.preventDefault()}
          aria-label={panel.label}
        >
          <span class="hold__ring" style={{ transform: `scaleX(${p})` }} />
          <span class="hold__label">{panel.label}</span>
        </button>
      )}
    </>
  );
}
