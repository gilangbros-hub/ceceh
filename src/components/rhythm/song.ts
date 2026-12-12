// An original 96 BPM pop loop, built from code, plus the note chart that follows its melody.
// The chart and the music come from the same list, so taps and sound can never drift apart.
// No samples, no existing song: chords I–V–vi–IV in C with a pentatonic melody from a fixed seed.

export const BPM = 96;
export const BEAT = 60 / BPM;
const BARS = 20;
const INTRO_BARS = 2;
export const SONG_LEN = BARS * 4 * BEAT; // 50 s

export interface Note {
  t: number; // seconds from song start
  lane: number;
  freq: number;
}

export interface SoundEvent {
  t: number;
  kind: 'kick' | 'snare' | 'hat' | 'bass' | 'pad' | 'lead';
  freq?: number;
  freqs?: number[];
  dur?: number;
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);
// C G Am F, roots in midi
const CHORDS = [
  [48, 52, 55],
  [43, 47, 50],
  [45, 48, 52],
  [41, 45, 48],
];
const PENTA = [72, 74, 76, 79, 81, 84]; // C D E G A C

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** lanes: 3 normally, 2 on the easiest level. density: chance an off-beat 8th gets a note. */
export function buildSong(lanes: number, density: number, beatEvery: number) {
  const r = rng(22092024);
  const sounds: SoundEvent[] = [];
  const notes: Note[] = [];
  for (let bar = 0; bar < BARS; bar++) {
    const chord = CHORDS[bar % 4];
    const t0 = bar * 4 * BEAT;
    sounds.push({ t: t0, kind: 'pad', freqs: chord.map((m) => hz(m + 12)), dur: 4 * BEAT });
    for (let b = 0; b < 4; b++) {
      const tb = t0 + b * BEAT;
      if (b === 0 || b === 2) sounds.push({ t: tb, kind: 'kick' });
      if (b === 1 || b === 3) sounds.push({ t: tb, kind: 'snare' });
      sounds.push({ t: tb, kind: 'hat' }, { t: tb + BEAT / 2, kind: 'hat' });
      sounds.push({ t: tb, kind: 'bass', freq: hz(chord[0] - 12), dur: BEAT * 0.45 });
      if (b === 1 || b === 3) sounds.push({ t: tb + BEAT / 2, kind: 'bass', freq: hz(chord[0] - 12), dur: BEAT * 0.3 });
    }
    if (bar < INTRO_BARS || bar === BARS - 1) continue;
    // melody on 8ths; a note on the beat (every beatEvery beats) is always there, off-beats by density
    for (let e = 0; e < 8; e++) {
      const onBeat = e % 2 === 0;
      const beatIdx = bar * 4 + e / 2;
      const want = onBeat ? beatIdx % beatEvery === 0 : r() < density;
      if (!want) continue;
      // keep the melody near the chord: pick from the pentatonic, biased by bar
      const idx = Math.floor(r() * PENTA.length);
      const midi = PENTA[idx];
      const lane = Math.min(lanes - 1, Math.floor((idx / PENTA.length) * lanes));
      const t = t0 + (e * BEAT) / 2;
      notes.push({ t, lane, freq: hz(midi) });
      sounds.push({ t, kind: 'lead', freq: hz(midi), dur: BEAT * 0.4 });
    }
  }
  sounds.sort((a, b) => a.t - b.t);
  return { sounds, notes };
}

/** Plays one event at absolute AudioContext time `at`. */
export function play(c: AudioContext, ev: SoundEvent, at: number, out: AudioNode) {
  const env = (g: GainNode, peak: number, dur: number) => {
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(peak, at + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  };
  if (ev.kind === 'kick') {
    const o = c.createOscillator();
    const g = c.createGain();
    o.frequency.setValueAtTime(140, at);
    o.frequency.exponentialRampToValueAtTime(45, at + 0.15);
    env(g, 0.5, 0.25);
    o.connect(g).connect(out);
    o.start(at);
    o.stop(at + 0.3);
    return;
  }
  if (ev.kind === 'snare' || ev.kind === 'hat') {
    const dur = ev.kind === 'snare' ? 0.16 : 0.04;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource();
    s.buffer = buf;
    const f = c.createBiquadFilter();
    f.type = ev.kind === 'snare' ? 'bandpass' : 'highpass';
    f.frequency.value = ev.kind === 'snare' ? 1800 : 7000;
    const g = c.createGain();
    env(g, ev.kind === 'snare' ? 0.28 : 0.08, dur);
    s.connect(f).connect(g).connect(out);
    s.start(at);
    return;
  }
  const voices = ev.freqs ?? [ev.freq!];
  for (const fq of voices) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = ev.kind === 'bass' ? 'sawtooth' : ev.kind === 'pad' ? 'triangle' : 'square';
    o.frequency.setValueAtTime(fq, at);
    const peak = ev.kind === 'pad' ? 0.035 : ev.kind === 'bass' ? 0.07 : 0.05;
    env(g, peak, ev.dur ?? 0.3);
    if (ev.kind === 'bass' || ev.kind === 'lead') {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = ev.kind === 'bass' ? 600 : 2600;
      o.connect(f).connect(g).connect(out);
    } else o.connect(g).connect(out);
    o.start(at);
    o.stop(at + (ev.dur ?? 0.3) + 0.05);
  }
}
