import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import type { FunctionComponent, VNode } from 'preact';
import { careerCopy } from './copy';
import { difficultyFor, type GameProps } from './useLoop';
import { Button3D } from '../../ui/Button3D';
import { Stamp } from '../../ui/Stamp';
import { useBackHandler } from '../../core/backGuard';
import { sfx } from '../../core/audio';

export interface ChapterResult {
  joke: string;
  delta: string;
  badge: string;
}

interface Props {
  n: number;
  name: string;
  date: string;
  age: number;
  /** Empty = no howto screen (cutscene chapters). */
  howto: string;
  /** One line on the lose screen from the second failure on. */
  hint?: string;
  Opening?: FunctionComponent<{ onDone: () => void }>;
  openingSeen: boolean;
  onOpeningSeen: () => void;
  game: (p: GameProps) => VNode;
  /** Chapters without a losing state (Ch4) never pause and never show the lose screen. */
  canLose?: boolean;
  /** Turn-based games (no clock) skip the auto pause on back/background. Defaults to canLose. */
  pausable?: boolean;
  loseText: string;
  fails: number;
  onFail: () => void;
  result: ChapterResult;
  /** Record the reward. Called when the result screen appears; must be idempotent. */
  onResult: (assisted: boolean) => void;
  onNext: () => void;
  onPlaying: (playing: boolean) => void;
  /** Reward already in the ledger (refresh on the result screen): open straight on the result. */
  done?: { assisted: boolean };
}

type State = 'title' | 'opening' | 'howto' | 'playing' | 'lost' | 'won';

/** title → (opening) → howto → playing ⇄ paused → lost/won → result. See docs/phase-2/02-state-machine.md. */
export function ChapterShell(p: Props) {
  const [state, setState] = useState<State>(p.done ? 'won' : 'title');
  const [paused, setPaused] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [runKey, setRunKey] = useState(0);
  const [assisted, setAssisted] = useState(p.done?.assisted ?? false);
  const [askSkip, setAskSkip] = useState(false);
  const busy = useRef(false);
  const canLose = p.canLose ?? true;
  const pausable = p.pausable ?? canLose;

  // Layout effect: the HUD changes size with this, so it must happen before paint or the result screen jumps.
  useLayoutEffect(() => p.onPlaying(state === 'playing'), [state]);
  useEffect(() => () => p.onPlaying(false), []);

  // title card: 2 s, or tap
  useEffect(() => {
    if (state !== 'title') return;
    const t = setTimeout(afterTitle, 2000);
    return () => clearTimeout(t);
  }, [state, runKey]);

  // howto: 3 s, or tap
  useEffect(() => {
    if (state !== 'howto') return;
    const t = setTimeout(() => setState('playing'), p.howto ? 3000 : 0);
    return () => clearTimeout(t);
  }, [state, runKey]);

  const pause = () => {
    if (state === 'playing' && pausable && !paused) setPaused(true);
  };
  useBackHandler(() => {
    if (count === null) pause();
  });
  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && pause();
    document.addEventListener('visibilitychange', onHide);
    return () => document.removeEventListener('visibilitychange', onHide);
  });

  // 3-2-1 after "Lanjut"
  useEffect(() => {
    if (count === null) return;
    if (count === 0) {
      setCount(null);
      setPaused(false);
      return;
    }
    sfx.tick();
    const t = setTimeout(() => setCount(count - 1), 600);
    return () => clearTimeout(t);
  }, [count]);

  function afterTitle() {
    setState((s) => (s !== 'title' ? s : p.Opening && !p.openingSeen ? 'opening' : p.howto ? 'howto' : 'playing'));
  }

  const once = (fn: () => void) => () => {
    if (busy.current) return;
    busy.current = true;
    setTimeout(() => (busy.current = false), 600);
    fn();
  };

  const win = (wasAssisted: boolean) => {
    setAssisted(wasAssisted);
    setPaused(false);
    setState('won');
    p.onResult(wasAssisted);
    sfx.success();
  };

  const lose = () => {
    p.onFail();
    setState('lost');
    sfx.buzz();
  };

  const retry = once(() => {
    setAskSkip(false);
    setRunKey((k) => k + 1);
    setState(p.howto ? 'howto' : 'playing');
  });

  const restart = once(() => {
    setPaused(false);
    setRunKey((k) => k + 1);
    setState('title');
  });

  const difficulty = difficultyFor(p.fails);
  const meta = careerCopy.chapter.meta(p.date, p.age);

  return (
    <section class="stage">
      {state === 'title' && (
        <button type="button" class="chapter-title" onClick={afterTitle}>
          <span class="chapter-title__n">{careerCopy.chapter.title(p.n, p.name)}</span>
          <span class="chapter-title__meta">{meta}</span>
        </button>
      )}

      {state === 'opening' && p.Opening && (
        <p.Opening
          onDone={() => {
            p.onOpeningSeen();
            setState(p.howto ? 'howto' : 'playing');
          }}
        />
      )}

      {state === 'howto' && (
        <button type="button" class="howto" onClick={() => setState('playing')}>
          <span class="howto__hand" aria-hidden="true" />
          <span class="howto__text">{p.howto}</span>
        </button>
      )}

      {state === 'playing' && (
        <div class="arena-wrap" key={runKey}>
          {p.game({ difficulty, paused: paused || count !== null, onWin: () => win(false), onLose: lose })}
          {paused && (
            <div class="overlay">
              {count === null ? (
                <div class="overlay__card">
                  <p class="overlay__title">{careerCopy.pause.title}</p>
                  <Button3D block onClick={() => setCount(3)}>
                    {careerCopy.pause.resume}
                  </Button3D>
                  <Button3D block variant="secondary" onClick={restart}>
                    {careerCopy.pause.restart}
                  </Button3D>
                </div>
              ) : (
                <p class="overlay__count">{count}</p>
              )}
            </div>
          )}
        </div>
      )}

      {state === 'lost' && canLose && (
        <div class="lost">
          <p class="lost__text">{p.loseText}</p>
          {p.hint && p.fails >= 2 && (
            <p class="lost__hint">
              <b>{careerCopy.lose.hintLabel}</b> {p.hint}
            </p>
          )}
          {p.fails === 2 && <p class="scribble">{careerCopy.lose.easier}</p>}
          {p.fails === 4 && <p class="scribble">{careerCopy.lose.easiest}</p>}
          {!askSkip ? (
            <>
              <Button3D block onClick={retry}>
                {careerCopy.lose.retry}
              </Button3D>
              {p.fails >= 3 && (
                <button type="button" class="lost__skip" onClick={() => setAskSkip(true)}>
                  {careerCopy.lose.skip}
                </button>
              )}
            </>
          ) : (
            <div class="lost__confirm">
              <p>{careerCopy.lose.skipConfirm}</p>
              <Button3D block variant="secondary" onClick={retry}>
                {careerCopy.lose.skipNo}
              </Button3D>
              <button type="button" class="lost__skip" onClick={once(() => win(true))}>
                {careerCopy.lose.skipYes}
              </button>
            </div>
          )}
        </div>
      )}

      {state === 'won' && (
        <div class="result">
          <p class="result__kicker">{careerCopy.chapter.resultBadge}</p>
          <div class="result__sticker">
            <Stamp text={p.result.badge} tone="violet" size="m" rotate={-4} />
            {assisted && <span class="result__assisted">{careerCopy.chapter.assisted}</span>}
          </div>
          <p class="result__joke">{p.result.joke}</p>
          <p class="result__delta">{p.result.delta}</p>
          <Button3D block onClick={once(p.onNext)}>
            {careerCopy.chapter.next}
          </Button3D>
        </div>
      )}
    </section>
  );
}
