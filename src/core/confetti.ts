import confetti from 'canvas-confetti';
import { reducedMotion } from './motion';

const colors = ['#FFC53D', '#D62839', '#4A3B9C', '#2E9E6B', '#FFFFFF'];

/** Two side cannons. Skipped entirely under reduced motion. */
export function celebrate() {
  if (reducedMotion()) return;
  const base = { spread: 70, startVelocity: 55, ticks: 220, colors, disableForReducedMotion: true, zIndex: 60 };
  confetti({ ...base, particleCount: 80, angle: 60, origin: { x: 0, y: 0.75 } });
  confetti({ ...base, particleCount: 80, angle: 120, origin: { x: 1, y: 0.75 } });
  setTimeout(() => confetti({ ...base, particleCount: 60, spread: 120, startVelocity: 35, origin: { x: 0.5, y: 0.35 } }), 350);
}

/** Wedding: a long, soft fall of petals in the game palette, plus one big burst. */
export function petals() {
  if (reducedMotion()) return;
  const palette = ['#F7C6D0', '#FBF4E6', '#E6C46A', '#E88AA8', '#FFFFFF'];
  confetti({ particleCount: 140, spread: 110, startVelocity: 45, ticks: 320, origin: { x: 0.5, y: 0.6 }, colors: palette, shapes: ['circle'], scalar: 1.2, zIndex: 60, disableForReducedMotion: true });
  const end = Date.now() + 2600;
  const rainDown = () => {
    confetti({ particleCount: 4, angle: 270, spread: 60, startVelocity: 4, gravity: 0.5, drift: 0.6, ticks: 400, origin: { x: Math.random(), y: -0.05 }, colors: palette, shapes: ['circle'], scalar: 1.1, zIndex: 60, disableForReducedMotion: true });
    if (Date.now() < end) requestAnimationFrame(rainDown);
  };
  rainDown();
}
