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
