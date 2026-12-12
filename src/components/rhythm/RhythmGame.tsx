import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import { useLoop, type Difficulty } from '../career/useLoop';
import { audioCtx, unlock } from '../../core/audio';
import { BEAT, SONG_LEN, buildSong, play, type Note } from './song';

// Lane rhythm game. The clock is the AudioContext when sound is on, frame time otherwise,
// so it stays playable with the iPhone's silent switch on (every beat also pulses on screen).

const PARAMS = [
  { lanes: 3, density: 0.28, beatEvery: 1, window: 0.13, pass: 0.6 },
  { lanes: 3, density: 0.1, beatEvery: 1, window: 0.18, pass: 0.45 },
  { lanes: 2, density: 0, beatEvery: 2, window: 0.22, pass: 0.3 },
];
const LEAD = 1.6; // seconds a note is visible before it reaches the line
const COUNT_IN = 4 * BEAT;

interface Props {
  difficulty: Difficulty;
  paused: boolean;
  startLabel: string;
  hitLabel: string;
  missLabel: string;
  combo: (n: number) => string;
  accuracy: (n: number) => string;
  /** Called once at the end with accuracy 0..1 and whether it passed. */
  onEnd: (acc: number, passed: boolean) => void;
  /** Drawn behind the lanes; receives hit pulse (0..1) and combo. */
  backdrop: (pulse: number, combo: number) => ComponentChildren;
}

type Judge = { lane: number; text: string; good: boolean; key: number };

export function RhythmGame({ difficulty, paused, startLabel, hitLabel, missLabel, combo: comboText, accuracy, onEnd, backdrop }: Props) {
  const p = PARAMS[difficulty];
  const song = useMemo(() => buildSong(p.lanes, p.density, p.beatEvery), [difficulty]);
  const [started, setStarted] = useState(false);
  const [, render] = useState(0);
  const t = useRef(-COUNT_IN);
  const audio = useRef<{ c: AudioContext; out: GainNode; zero: number } | null>(null);
  const scheduled = useRef(0);
  const judged = useRef(new Map<Note, boolean>());
  const [combo, setCombo] = useState(0);
  const [hits, setHits] = useState(0);
  const [pulse, setPulse] = useState(0);
  const [judge, setJudge] = useState<Judge | null>(null);
  const ended = useRef(false);

  const syncAudio = () => {
    const c = audioCtx();
    if (!c) {
      audio.current = null;
      return;
    }
    const out = audio.current?.out ?? c.createGain();
    if (!audio.current) out.connect(c.destination);
    out.gain.value = 0.9;
    audio.current = { c, out, zero: c.currentTime + 0.06 - t.current };
  };

  // Pause: silence what was queued ahead; resume re-anchors the clock.
  useEffect(() => {
    if (!started) return;
    if (paused) {
      if (audio.current) {
        audio.current.out.gain.value = 0;
        audio.current.out.disconnect();
        audio.current = null;
      }
      scheduled.current = song.sounds.findIndex((s) => s.t >= t.current);
      if (scheduled.current < 0) scheduled.current = song.sounds.length;
    } else syncAudio();
  }, [paused, started]);

  useEffect(
    () => () => {
      audio.current?.out.disconnect();
    },
    [],
  );

  const start = () => {
    unlock();
    const nav = navigator as Navigator & { audioSession?: { type: string } };
    if (nav.audioSession) nav.audioSession.type = 'playback';
    setStarted(true);
    syncAudio();
  };

  useLoop((dt) => {
    const a = audio.current;
    t.current = a ? a.c.currentTime - a.zero : t.current + dt;
    const now = t.current;
    // schedule music 0.2 s ahead (count-in: hats only)
    if (a) {
      while (scheduled.current < song.sounds.length && song.sounds[scheduled.current].t < now + 0.2) {
        const ev = song.sounds[scheduled.current++];
        if (ev.t >= now - 0.05) play(a.c, ev, a.zero + ev.t, a.out);
      }
    }
    // misses
    let missed = false;
    for (const n of song.notes) {
      if (n.t > now) break;
      if (!judged.current.has(n) && now - n.t > p.window) {
        judged.current.set(n, false);
        missed = true;
        setJudge({ lane: n.lane, text: missLabel, good: false, key: n.t });
      }
    }
    if (missed) setCombo(0);
    // beat pulse, visual metronome
    const phase = ((now % BEAT) + BEAT) % BEAT;
    setPulse(1 - phase / BEAT);
    if (!ended.current && now > SONG_LEN - 2 * BEAT) {
      ended.current = true;
      const acc = song.notes.length ? hitsRef.current / song.notes.length : 1;
      onEnd(acc, acc >= p.pass);
    }
    render((x) => x + 1);
  }, started && !paused && !ended.current);

  const hitsRef = useRef(0);
  const tap = (lane: number) => {
    if (!started || paused || ended.current) return;
    const now = t.current;
    let best: Note | null = null;
    for (const n of song.notes) {
      if (n.lane !== lane || judged.current.has(n)) continue;
      if (Math.abs(n.t - now) <= p.window) {
        best = n;
        break;
      }
      if (n.t > now + p.window) break;
    }
    if (!best) return;
    judged.current.set(best, true);
    hitsRef.current += 1;
    setHits(hitsRef.current);
    setCombo((c) => c + 1);
    setJudge({ lane, text: hitLabel, good: true, key: best.t });
  };

  const now = t.current;
  const visible = song.notes.filter((n) => !judged.current.get(n) && n.t - now < LEAD && now - n.t < 0.25);
  const total = song.notes.length;
  const judgedCount = judged.current.size;
  const acc = judgedCount ? Math.round((hits / judgedCount) * 100) : 100;
  const count = now < 0 ? Math.ceil(-now / BEAT) : 0;

  return (
    <div class={`rhythm rhythm--${p.lanes}`}>
      {backdrop(judge?.good && now - judge.key < 0.2 ? 1 : 0, combo)}
      <div class="rhythm__hud">
        <span>{accuracy(acc)}</span>
        {combo > 2 && <span class="rhythm__combo">{comboText(combo)}</span>}
        <span class="rhythm__progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.max(0, Math.min(1, now / SONG_LEN))})` }} />
        </span>
      </div>
      <div class="rhythm__lanes">
        {Array.from({ length: p.lanes }, (_, lane) => (
          <button type="button" key={lane} class="rhythm__lane" onPointerDown={() => tap(lane)} aria-label={`jalur ${lane + 1}`}>
            {visible
              .filter((n) => n.lane === lane)
              .map((n) => (
                <span key={n.t} class="rhythm__note" style={{ transform: `translate(-50%, calc(${1 - (n.t - now) / LEAD} * (100cqh - 72px) - 50%))` }} />
              ))}
            <span class="rhythm__line" style={{ opacity: 0.45 + pulse * 0.55 }} />
            {judge && judge.lane === lane && now - judge.key < 0.45 && (
              <span key={judge.key} class={`rhythm__judge${judge.good ? '' : ' is-miss'}`}>
                {judge.text}
              </span>
            )}
          </button>
        ))}
      </div>
      {!started && (
        <div class="rhythm__start">
          <button type="button" class="btn3d btn3d--primary" onClick={start}>
            <span class="btn3d__face">{startLabel}</span>
          </button>
        </div>
      )}
      {started && count > 0 && <p class="rhythm__count">{count}</p>}
      <span class="sr-only">{`${hits}/${total}`}</span>
    </div>
  );
}
