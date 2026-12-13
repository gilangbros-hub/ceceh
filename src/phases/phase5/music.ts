import { audioCtx } from '../../core/audio';

// Phase 5 background music, synthesised (no song files, nothing copyrighted).
// 'warm' = slow music-box arpeggios for the flashback, 'piano' = softer, slower chords for the ending.

type Kind = 'warm' | 'piano';

const PROG: Record<Kind, number[][]> = {
  // I - vi - IV - V in C, then F - G - Em - Am (Hz)
  warm: [
    [261.6, 329.6, 392.0, 523.3],
    [220.0, 261.6, 329.6, 440.0],
    [174.6, 220.0, 261.6, 349.2],
    [196.0, 246.9, 293.7, 392.0],
  ],
  piano: [
    [174.6, 220.0, 261.6, 349.2],
    [196.0, 246.9, 293.7, 392.0],
    [164.8, 196.0, 246.9, 329.6],
    [220.0, 261.6, 329.6, 440.0],
  ],
};

let timer: ReturnType<typeof setInterval> | null = null;
let current: Kind | null = null;
let bus: GainNode | null = null;

function note(c: AudioContext, out: GainNode, f: number, t: number, dur: number, gain: number) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

/** Start a loop, switch loops, or stop with null. Fades out over ~1 s. */
export function music(kind: Kind | null) {
  if (kind === current) return;
  if (timer) clearInterval(timer);
  timer = null;
  const c = audioCtx();
  if (bus && c) {
    const old = bus;
    old.gain.setTargetAtTime(0, c.currentTime, 0.3);
    setTimeout(() => old.disconnect(), 1500);
  }
  bus = null;
  // locked audio (no tap yet): remember nothing, so the next call after a tap starts for real
  current = c ? kind : null;
  if (!kind || !c) return;
  const out = c.createGain();
  out.gain.value = kind === 'piano' ? 0.5 : 0.35;
  out.connect(c.destination);
  bus = out;
  const bar = kind === 'piano' ? 3.2 : 2.4;
  let i = 0;
  let next = c.currentTime + 0.1;
  const schedule = () => {
    // keep ~2 bars queued ahead of the clock
    while (next < c.currentTime + bar * 2) {
      const chord = PROG[kind][i % 4];
      const step = bar / chord.length;
      chord.forEach((f, k) => note(c, out, f, next + k * step, bar * 0.9, 0.07));
      if (kind === 'piano') note(c, out, chord[0] / 2, next, bar, 0.06);
      next += bar;
      i++;
    }
  };
  schedule();
  timer = setInterval(schedule, 500);
}
