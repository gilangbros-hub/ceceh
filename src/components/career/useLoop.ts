import { useEffect, useRef } from 'preact/hooks';

/** requestAnimationFrame loop. dt in seconds, capped so a hiccup can't teleport things. Stops while !running. */
export function useLoop(fn: (dt: number) => void, running: boolean) {
  const ref = useRef(fn);
  ref.current = fn;
  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ref.current(dt);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);
}

/** Difficulty from failures: 0-1 normal, 2-3 easy, 4+ easiest. */
export type Difficulty = 0 | 1 | 2;
export const difficultyFor = (fails: number): Difficulty => (fails >= 4 ? 2 : fails >= 2 ? 1 : 0);

/** What every mini-game receives. */
export interface GameProps {
  difficulty: Difficulty;
  paused: boolean;
  onWin: () => void;
  onLose: () => void;
}
