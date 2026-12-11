import { useMemo, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { Stamp } from '../../../ui/Stamp';

const c = copy.ch1;
const PARAMS = [
  { time: 6, choices: 3, lives: 3 },
  { time: 9, choices: 2, lives: 3 },
  { time: Infinity, choices: 2, lives: 3 },
];
const LAST = c.questions.length - 1;

type Feedback = { kind: 'right' | 'wrong' | 'timeout'; pick: number } | null;

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Bro Yuls: div head with slicked hair, lanyard, and a laugh that grows. */
export function BroYuls() {
  return (
    <svg viewBox="0 0 64 72" class="yuls__svg" aria-hidden="true">
      <path d="M8 72c2-16 12-24 24-24s22 8 24 24z" fill="#2E9E6B" />
      <path d="M28 48l4 14 4-14" fill="#fff" />
      <path d="M22 50l10 22 10-22" fill="none" stroke="#D62839" stroke-width="2" />
      <circle cx="32" cy="28" r="15" fill="#e8b98f" />
      <path d="M16 24c2-12 30-14 32 0-6-6-22-8-32 0z" fill="#1B2A4A" />
      <circle cx="26" cy="29" r="2" fill="#1B2A4A" />
      <circle cx="38" cy="29" r="2" fill="#1B2A4A" />
      <path d="M25 36c4 4 10 4 14 0" fill="none" stroke="#1B2A4A" stroke-width="2" stroke-linecap="round" />
    </svg>
  );
}

/** Ch1: guess what Bro Yuls's acronyms stand for. The "official" meaning is always wrong. */
export function Ch1Kamus({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const [q, setQ] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [right, setRight] = useState(0);
  const [fb, setFb] = useState<Feedback>(null);
  const [ended, setEnded] = useState<'won' | null>(null);
  const left = useRef(p.time);
  const [, render] = useState(0);

  const question = c.questions[q];
  // choices: the right one first in data; keep p.choices of them (the real one always stays), then shuffle
  const options = useMemo(() => {
    const idx = question.choices.map((_, i) => i).slice(0, q === LAST ? Math.max(2, p.choices) : p.choices);
    return shuffle(idx);
  }, [q]);

  const next = (wasWrong: boolean) => {
    const w = wrong + (wasWrong ? 1 : 0);
    if (w >= p.lives) {
      onLose();
      return;
    }
    if (q === LAST) {
      setEnded('won');
      sfx.success();
      setTimeout(onWin, 2400);
      return;
    }
    setFb(null);
    left.current = p.time;
    setQ(q + 1);
  };

  const answer = (pick: number) => {
    if (fb || paused || ended) return;
    const ok = pick === 0 || q === 6; // Q7: every card is right
    setFb({ kind: ok ? 'right' : 'wrong', pick });
    if (ok) {
      setRight((r) => r + 1);
      sfx.ding();
    } else {
      setWrong((w) => w + 1);
      sfx.buzz();
    }
    setTimeout(() => next(!ok), q === LAST ? 2200 : ok ? 1100 : 1500);
  };

  useLoop((dt) => {
    if (fb || ended || !isFinite(left.current)) return;
    left.current -= dt;
    if (left.current <= 0) {
      setFb({ kind: 'timeout', pick: -1 });
      setWrong((w) => w + 1);
      sfx.buzz();
      setTimeout(() => next(true), 1500);
    }
    render((n) => n + 1);
  }, !paused);

  const timePct = isFinite(p.time) ? Math.max(0, left.current / p.time) * 100 : 100;
  const reveal = fb !== null;

  return (
    <div class="arena arena--office">
      <p class="quiz__counter">
        {c.counter(q + 1, c.questions.length)}
        <span class="lives" aria-label={`${p.lives - wrong} nyawa`}>
          {Array.from({ length: p.lives }, (_, i) => (
            <span key={i} class={i < p.lives - wrong ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      <div class="yuls">
        <BroYuls />
        <div class="yuls__bubble">
          <span class="yuls__abbr">{question.abbr}</span>
          <span class="yuls__who">{c.speaker}</span>
        </div>
        {fb?.kind === 'right' && (
          <span class="yuls__laugh" key={q}>
            {c.laugh(right)}
          </span>
        )}
      </div>
      {isFinite(p.time) && (
        <div class="quiz__timer" aria-hidden="true">
          <span style={{ transform: `scaleX(${timePct / 100})` }} />
        </div>
      )}
      <div class="quiz__choices">
        {options.map((i) => {
          const correct = i === 0 || q === 6;
          const cls = reveal ? (correct ? ' is-right' : fb!.pick === i ? ' is-wrong' : ' is-dim') : '';
          return (
            <button type="button" key={`${q}-${i}`} class={`quiz__choice${cls}`} onClick={() => answer(i)} disabled={reveal}>
              {question.choices[i]}
            </button>
          );
        })}
      </div>
      <p class="quiz__say" aria-live="polite">
        {fb?.kind === 'wrong' && c.wrong}
        {fb?.kind === 'timeout' && c.timeout}
      </p>
      {q === 6 && reveal && <p class="scribble quiz__cencih">{c.q7cencih}</p>}
      {q === LAST && reveal && (
        <div class="quiz__stamp">
          <Stamp text={c.q8stamp} tone="red" rotate={-6} size="m" />
        </div>
      )}
      {ended && (
        <div class="ch-win">
          <p>{c.win}</p>
        </div>
      )}
    </div>
  );
}
