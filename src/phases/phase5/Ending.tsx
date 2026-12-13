import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import confetti from 'canvas-confetti';
import { Button3D } from '../../ui/Button3D';
import { sfx } from '../../core/audio';
import { reducedMotion } from '../../core/motion';
import { useLoop } from '../../components/career/useLoop';
import { copy } from './copy';
import { music } from './music';
import type { Line } from './letter';

const BASE = import.meta.env.BASE_URL;
/** Optional extras Gilang can drop into public/p5/. Missing files simply don't show. */
export const PHOTO_URL = `${BASE}p5/kita.jpg`;
export const VOICE_URL = `${BASE}p5/surat.m4a`;

const MIN_MS = 650;
const PAUSE_MS = 2000;

/** C2: the letter, one line per tap. No HUD, no auto-scroll timer: she reads at her own pace. */
export function LetterReader({ lines, start, onLine, onDone }: { lines: Line[]; start: number; onLine: (n: number) => void; onDone: () => void }) {
  const c = copy.c2;
  const [n, setN] = useState(Math.max(1, Math.min(start, lines.length)));
  const [photo, setPhoto] = useState(true);
  const [voice, setVoice] = useState<'none' | 'ready' | 'playing'>('none');
  const shownAt = useRef(performance.now());
  const bottom = useRef<HTMLDivElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const end = n >= lines.length;

  useEffect(() => {
    shownAt.current = performance.now();
    onLine(n);
    bottom.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'end' });
  }, [n]);

  useEffect(() => () => audio.current?.pause(), []);

  const next = () => {
    if (end) return;
    const wait = lines[n]?.pause ? PAUSE_MS : MIN_MS;
    if (performance.now() - shownAt.current < wait) return;
    setN(n + 1);
  };

  const toggleVoice = () => {
    const a = audio.current;
    if (!a) return;
    if (voice === 'playing') {
      a.pause();
      setVoice('ready');
      music('piano');
      return;
    }
    music(null);
    void a.play().then(() => setVoice('playing')).catch(() => setVoice('none'));
  };

  return (
    <section class="p5letter" onClick={next}>
      <div class="p5letter__dust" aria-hidden="true" />
      <article class="p5letter__paper">
        {lines.slice(0, n).map((l, i) => (
          <p key={i} class={`p5letter__line${l.gap ? ' is-gap' : ''}${i === n - 1 ? ' is-new' : ''}`}>
            {l.text}
          </p>
        ))}
        {n === 1 && <p class="p5letter__hint">{c.tap}</p>}
        {end && (
          <div class="p5letter__end" onClick={(e) => e.stopPropagation()}>
            {photo && <img class="p5letter__photo" src={PHOTO_URL} alt={c.photoAlt} onError={() => setPhoto(false)} />}
            <audio
              ref={audio}
              src={VOICE_URL}
              preload="metadata"
              onLoadedMetadata={() => setVoice((v) => (v === 'none' ? 'ready' : v))}
              onEnded={() => {
                setVoice('ready');
                music('piano');
              }}
              onError={() => setVoice('none')}
            />
            {voice !== 'none' && (
              <Button3D variant="secondary" block onClick={toggleVoice}>
                {voice === 'playing' ? c.voiceStop : c.voice}
              </Button3D>
            )}
            <Button3D
              block
              onClick={() => {
                audio.current?.pause();
                onDone();
              }}
            >
              {c.end}
            </Button3D>
          </div>
        )}
        <div ref={bottom} />
      </article>
    </section>
  );
}

/** Biggest confetti in the game: several waves from both sides and the top. */
function finale() {
  if (reducedMotion()) return;
  const colors = ['#FFC53D', '#D62839', '#4A3B9C', '#2E9E6B', '#FFFFFF', '#F7C6D0'];
  const base = { colors, zIndex: 80, disableForReducedMotion: true, ticks: 320 };
  [0, 500, 1000, 1600].forEach((ms, i) =>
    setTimeout(() => {
      confetti({ ...base, particleCount: 120, angle: 60, spread: 80, startVelocity: 60, origin: { x: 0, y: 0.8 } });
      confetti({ ...base, particleCount: 120, angle: 120, spread: 80, startVelocity: 60, origin: { x: 1, y: 0.8 } });
      if (i % 2) confetti({ ...base, particleCount: 160, spread: 160, startVelocity: 40, origin: { x: 0.5, y: 0.3 }, scalar: 1.2 });
    }, ms),
  );
  const stop = Date.now() + 4000;
  const fall = () => {
    confetti({ ...base, particleCount: 3, angle: 270, spread: 70, startVelocity: 3, gravity: 0.6, drift: 0.4, origin: { x: Math.random(), y: -0.05 } });
    if (Date.now() < stop) requestAnimationFrame(fall);
  };
  setTimeout(fall, 1800);
}

/** C3: cake with a "28" candle, hold to blow (no microphone), dark beat, then the finale. */
export function CandleEnding({ onRestart }: { onRestart: () => void }) {
  const c = copy.c3;
  const [phase, setPhase] = useState<'lit' | 'dark' | 'party'>('lit');
  const [holding, setHolding] = useState(false);
  const [blow, setBlow] = useState(0);
  const [ask, setAsk] = useState(false);

  useLoop((dt) => {
    const b = holding ? blow + dt * 50 : Math.max(0, blow - dt * 30);
    if (b >= 100) {
      setHolding(false);
      setBlow(100);
      sfx.whoosh();
      music(null);
      setPhase('dark');
      return;
    }
    setBlow(b);
  }, phase === 'lit');

  useLayoutEffect(() => {
    if (phase !== 'dark') return;
    const t = setTimeout(() => {
      setPhase('party');
      sfx.success();
      finale();
    }, 900);
    return () => clearTimeout(t);
  }, [phase]);

  const flame = 1 - blow / 100;
  return (
    <section class={`p5end is-${phase}`}>
      <div class="p5end__cake" aria-hidden="true">
        <div class="p5end__candles">
          {['2', '8'].map((d) => (
            <span class="p5end__candle" key={d}>
              <span class="p5end__flame" style={{ transform: `scale(${phase === 'lit' ? 0.25 + flame * 0.75 : 0})`, opacity: phase === 'lit' ? 1 : 0 }} />
              {phase !== 'lit' && <span class="p5end__smoke" />}
              <b>{d}</b>
            </span>
          ))}
        </div>
        <span class="p5end__top" />
        <span class="p5end__base" />
        <span class="p5end__plate" />
      </div>
      {phase === 'lit' && (
        <button
          type="button"
          class={`p5hold p5end__hold${holding ? ' is-on' : ''}`}
          onPointerDown={(e) => {
            setHolding(true);
            try {
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            } catch {
              /* capture is a nicety: the hold still works without it */
            }
          }}
          onPointerUp={() => setHolding(false)}
          onPointerCancel={() => setHolding(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span class="p5hold__fill" style={{ transform: `scaleX(${blow / 100})` }} />
          <span class="p5hold__text">{holding ? c.blowing : c.hold}</span>
        </button>
      )}
      {phase === 'party' && (
        <div class="p5end__words">
          <p class="p5end__l1">{c.final1}</p>
          <p class="p5end__l2">{c.final2}</p>
          {!ask ? (
            <button type="button" class="lost__skip p5end__again" onClick={() => setAsk(true)}>
              {c.restart}
            </button>
          ) : (
            <div class="p5end__confirm">
              <p>{c.restartConfirm}</p>
              <Button3D block onClick={onRestart}>
                {c.restartYes}
              </Button3D>
              <button type="button" class="lost__skip" onClick={() => setAsk(false)}>
                {c.restartNo}
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
