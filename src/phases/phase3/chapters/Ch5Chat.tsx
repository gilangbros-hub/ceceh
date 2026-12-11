import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import type { GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';
import { Button3D } from '../../../ui/Button3D';

const c = copy.ch5;
const PARAMS = [
  { traps: 3, pulse: false },
  { traps: 1, pulse: true },
  { traps: 0, pulse: true },
];
const LIVES = 3;
const WAIT_MS = 5200;

type Tile = { kind: 'real'; i: number } | { kind: 'trap'; i: number };
type Stage = 'compose' | 'wait' | 'replies';

function shuffle<T>(a: T[]): T[] {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** 19.38 → 20.44 as a clock string, t in 0..1. */
function waitClock(t: number) {
  const m = Math.round(19 * 60 + 38 + t * 66);
  return `${Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')}`;
}

/** Ch5: put Sheilla's real first message back together without sending the traps. Turn-based: no clock. */
export function Ch5Chat({ difficulty, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const tiles = useMemo<Tile[]>(
    () => shuffle([...c.pieces.map((_, i) => ({ kind: 'real' as const, i })), ...c.traps.slice(0, p.traps).map((_, i) => ({ kind: 'trap' as const, i }))]),
    [],
  );
  const [used, setUsed] = useState(0);
  const [trapped, setTrapped] = useState(0);
  const [react, setReact] = useState<{ n: number; text: string } | null>(null);
  const [shake, setShake] = useState<number | null>(null);
  const [spike, setSpike] = useState(false);
  const [stage, setStage] = useState<Stage>('compose');
  const [waitT, setWaitT] = useState(0);
  const [shown, setShown] = useState(0);
  const skip = useRef(false);
  const body = useRef<HTMLDivElement>(null);

  const base = 12 + used * 9; // 12 → 57: stays in the green middle once all five are in
  const meter = spike ? 94 : base;

  const tap = (t: Tile) => {
    if (stage !== 'compose' || trapped >= LIVES) return;
    if (t.kind === 'trap') {
      const n = trapped + 1;
      setTrapped(n);
      setReact({ n: Date.now(), text: c.traps[t.i].react });
      setSpike(true);
      sfx.buzz();
      setTimeout(() => setSpike(false), 900);
      if (n >= LIVES) setTimeout(onLose, 1100);
      return;
    }
    if (t.i !== used) {
      setShake(t.i);
      setTimeout(() => setShake(null), 400);
      return;
    }
    setUsed(used + 1);
    sfx.tick();
  };

  const send = () => {
    if (used < c.pieces.length || stage !== 'compose') return;
    setStage('wait');
    sfx.whoosh();
  };

  // 66 minutes in about five seconds; a tap jumps to the end
  useEffect(() => {
    if (stage !== 'wait') return;
    const start = performance.now();
    const id = setInterval(() => {
      const t = skip.current ? 1 : Math.min(1, (performance.now() - start) / WAIT_MS);
      setWaitT(t);
      if (t >= 1) {
        clearInterval(id);
        setStage('replies');
      }
    }, 80);
    return () => clearInterval(id);
  }, [stage]);

  // keep the newest bubble (and the Lanjut button) in view
  useEffect(() => {
    const el = body.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [stage, shown]);

  useEffect(() => {
    if (stage !== 'replies') return;
    sfx.ding();
    const ts = [700, 1700, 2600].map((ms, i) => setTimeout(() => setShown(i + 1), ms));
    return () => ts.forEach(clearTimeout);
  }, [stage]);

  const message = c.pieces.slice(0, used).join(' ');
  const status = stage === 'wait' ? c.wait[Math.min(c.wait.length - 1, Math.floor(waitT * c.wait.length))] : stage === 'replies' ? c.online : '';

  return (
    <div class="arena arena--wa">
      <header class="wa__bar">
        <span class="wa__avatar" aria-hidden="true">G</span>
        <span>
          <b>{c.contact}</b>
          {status && <small class="wa__status">{status}</small>}
        </span>
        {stage !== 'compose' && <span class="wa__clock">{stage === 'wait' ? waitClock(waitT) : c.replyGilang.at}</span>}
      </header>

      {stage === 'compose' && (
        <div class="modus" aria-label={c.meterMid}>
          <span class="modus__labels">
            <span>{c.meterLeft}</span>
            <span>{c.meterMid}</span>
            <span>{c.meterRight}</span>
          </span>
          <span class="modus__track">
            <span class="modus__zone" />
            <span class="modus__needle" style={{ transform: `translateX(${meter}%)` }} />
          </span>
          <span class="lives" aria-label={`${LIVES - trapped} nyawa`}>
            {Array.from({ length: LIVES }, (_, i) => (
              <span key={i} class={i < LIVES - trapped ? 'is-on' : ''} />
            ))}
          </span>
        </div>
      )}

      <div class={`wa__body${stage === 'compose' ? ' is-compose' : ''}`} ref={body} onClick={() => (skip.current = stage === 'wait')}>
        <p class="wa__system">{c.encrypt}</p>
        {stage !== 'compose' && (
          <p class="wa__msg wa__msg--out">
            {c.pieces.join(' ')}
            <small>{c.sentAt}</small>
          </p>
        )}
        {stage === 'wait' && (
          <>
            <p class="scribble wa__cencih">{c.waitCencih}</p>
            <p class="wa__hint">{c.waitHint}</p>
          </>
        )}
        {stage === 'replies' && shown >= 1 && (
          <p class="wa__msg wa__msg--in">
            {c.replyGilang.text}
            <small>{c.replyGilang.at}</small>
          </p>
        )}
        {stage === 'replies' && shown >= 2 && (
          <p class="wa__msg wa__msg--out">
            {c.replySheilla.text}
            <small>{c.replySheilla.at}</small>
          </p>
        )}
        {stage === 'replies' && shown >= 3 && (
          <div class="wa__end">
            <p class="scribble">{c.endCencih}</p>
            <Button3D block onClick={onWin}>
              {c.next}
            </Button3D>
          </div>
        )}
      </div>

      {stage === 'compose' && (
        <>
          <div class="wa__input">
            <span class={`wa__draft${message ? '' : ' is-empty'}`}>{message || c.placeholder}</span>
            <button type="button" class="wa__send" onClick={send} disabled={used < c.pieces.length} aria-label={c.send}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20l18-8L3 4v6l12 2-12 2z" fill="currentColor" />
              </svg>
            </button>
          </div>
          <div class="tiles">
            {used < c.pieces.length && tiles.map((t) =>
              t.kind === 'real' && t.i < used ? null : (
                <button
                  type="button"
                  key={`${t.kind}-${t.i}`}
                  class={`tile${shake === t.i && t.kind === 'real' ? ' is-shake' : ''}${p.pulse && t.kind === 'real' && t.i === used ? ' is-next' : ''}`}
                  onClick={() => tap(t)}
                >
                  {t.kind === 'real' ? c.pieces[t.i] : c.traps[t.i].text}
                </button>
              ),
            )}
          </div>
        </>
      )}

      {react && stage === 'compose' && (
        <p key={react.n} class="wa__react">
          {react.text}
        </p>
      )}
    </div>
  );
}
