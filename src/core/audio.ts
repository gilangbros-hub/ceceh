// All sounds are synthesised with Web Audio: no files to download over mobile data.
// iOS Safari only allows sound after a user gesture, so unlock() must run inside a tap handler.

type Ctx = AudioContext;
let ctx: Ctx | null = null;
let muted = false;

export function unlock() {
  try {
    if (!ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') void ctx.resume();
    // A silent buffer played inside the gesture is what actually unlocks iOS.
    const b = ctx.createBuffer(1, 1, 22050);
    const s = ctx.createBufferSource();
    s.buffer = b;
    s.connect(ctx.destination);
    s.start(0);
  } catch {
    ctx = null;
  }
}

/** The unlocked context, or null when muted, locked or unsupported. Music schedules on its clock. */
export function audioCtx(): AudioContext | null {
  return ready();
}

export function setMuted(m: boolean) {
  muted = m;
}

function ready(): Ctx | null {
  if (muted || !ctx || ctx.state !== 'running') return null;
  return ctx;
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.18) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime + start;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(start: number, dur: number, filter: BiquadFilterType, from: number, to: number, gain = 0.3) {
  const c = ready();
  if (!c) return;
  const t = c.currentTime + start;
  const len = Math.max(1, Math.floor(c.sampleRate * dur));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = filter;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(t);
}

let rainNode: { src: AudioBufferSourceNode; g: GainNode } | null = null;

/** Soft looping rain (filtered noise). Off by default; call rain(false) when the scene ends. */
export function rain(on: boolean) {
  const c = ready();
  if (!on || !c) {
    if (rainNode && ctx) {
      rainNode.g.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      const n = rainNode;
      setTimeout(() => n.src.stop(), 1500);
    }
    rainNode = null;
    return;
  }
  if (rainNode) return;
  const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 1400;
  const g = c.createGain();
  g.gain.value = 0;
  g.gain.setTargetAtTime(0.05, c.currentTime, 0.8);
  src.connect(f).connect(g).connect(c.destination);
  src.start();
  rainNode = { src, g };
}

export const sfx = {
  ding() {
    tone(988, 0, 0.35);
    tone(1319, 0.09, 0.5);
  },
  scratch() {
    noise(0, 0.35, 'bandpass', 3000, 300, 0.5);
  },
  buzz() {
    tone(110, 0, 0.16, 'square', 0.12);
    tone(104, 0.2, 0.22, 'square', 0.12);
  },
  pop() {
    tone(660, 0, 0.08, 'triangle', 0.15);
  },
  stamp() {
    noise(0, 0.12, 'lowpass', 900, 120, 0.6);
    tone(70, 0, 0.18, 'sine', 0.35);
  },
  tick() {
    tone(1800, 0, 0.03, 'square', 0.04);
  },
  success() {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.4, 'triangle', 0.14));
  },
  /** Two-tone alarm, 1.6 s. Kept under 2 s on purpose. */
  siren() {
    for (let i = 0; i < 4; i++) {
      tone(880, i * 0.4, 0.2, 'sawtooth', 0.06);
      tone(660, i * 0.4 + 0.2, 0.2, 'sawtooth', 0.06);
    }
  },
  whoosh() {
    noise(0, 0.25, 'bandpass', 600, 2400, 0.25);
  },
  applause() {
    for (let i = 0; i < 26; i++) noise(i * 0.06 + Math.random() * 0.04, 0.09, 'bandpass', 2500, 1800, 0.22);
  },
};
