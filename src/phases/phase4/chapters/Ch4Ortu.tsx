import { useMemo, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Cutscene, type Panel } from '../../../components/cutscene/Cutscene';
import { Person } from '../../phase3/chapters/People';
import { sfx } from '../../../core/audio';

const c = copy.ch4;
// meter rise per second, first question at, gap after an answer, honest-only choices
const PARAMS = [
  { rise: 6.5, first: 3.5, gap: 5, only: false },
  { rise: 3.9, first: 4, gap: 6, only: false },
  { rise: 3.9, first: 4, gap: 6, only: true },
];
const CALM = 9;
const RIGHT = -32;
const WRONG = 26;

const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v);

function Room({ meter, sweat, children }: { meter: number; sweat: boolean; children?: preact.ComponentChildren }) {
  return (
    <div class="room">
      <svg class="room__bg" viewBox="0 0 320 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <rect width="320" height="200" fill="#f3e6d0" />
        <rect y="150" width="320" height="50" fill="#d9b98c" />
        <rect x="24" y="30" width="56" height="44" rx="2" fill="#fff8ea" stroke="#8a6a4a" stroke-width="3" />
        <path d="M30 66l14-16 10 10 8-8 12 14z" fill="#7fb07a" />
        <circle cx="262" cy="46" r="16" fill="#fff" stroke="#8a6a4a" stroke-width="3" />
        <path d="M262 46V36M262 46l7 4" stroke="#1B2A4A" stroke-width="2" stroke-linecap="round" />
        <rect x="150" y="128" width="40" height="22" rx="3" fill="#8a6a4a" />
        <rect x="156" y="120" width="10" height="8" rx="2" fill="#fff" />
        <rect x="172" y="122" width="10" height="6" rx="2" fill="#fff" />
      </svg>
      <div class="room__people">
        <div class="room__side">
          <Person look="odoy" class="cut__person" />
          <Person look="ance" class="cut__person" />
        </div>
        <div class="room__side">
          <span class={`room__cencih${sweat ? ' is-sweat' : ''}`}>
            <Person look="cencih" mood={meter > 70 ? 'sad' : 'smile'} class="cut__person" />
            {sweat && <span class="sweat" aria-hidden="true" />}
          </span>
          <Person look="sheilla" class="cut__person" />
        </div>
      </div>
      {children}
    </div>
  );
}

/** Ch4: keep Cencih's nerves out of the red while Pak Odoy and Bu Ance ask. Then the yes. */
export function Ch4Ortu({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const [meter, setMeter] = useState(30);
  const [q, setQ] = useState(-1); // question on screen, -1 none
  const [answered, setAnswered] = useState(0);
  const [sweat, setSweat] = useState(false);
  const [phase, setPhase] = useState<'play' | 'end' | 'lost'>('play');
  const wait = useRef(p.first);
  const calmAt = useRef(0);

  const choices = useMemo(() => {
    if (q < 0) return [];
    const all = c.questions[q].choices.map((t, i) => ({ t, ok: i === 0 }));
    return p.only ? all.slice(0, 1) : shuffle(all);
  }, [q]);

  useLoop((dt) => {
    if (phase !== 'play') return;
    const m = meter + p.rise * dt;
    if (m >= 100) {
      setMeter(100);
      setPhase('lost');
      sfx.buzz();
      setTimeout(onLose, 700);
      return;
    }
    setMeter(m);
    if (q < 0 && answered < 3) {
      wait.current -= dt;
      if (wait.current <= 0) {
        setQ(answered);
        sfx.pop();
      }
    }
  }, !paused && phase === 'play');

  const calm = () => {
    if (paused || phase !== 'play') return;
    const now = performance.now();
    if (now - calmAt.current < 220) return;
    calmAt.current = now;
    setMeter((m) => Math.max(0, m - CALM));
    sfx.tick();
  };

  const pick = (ok: boolean) => {
    if (paused || phase !== 'play') return;
    if (ok) {
      sfx.ding();
      setMeter((m) => Math.max(0, m + RIGHT));
    } else {
      sfx.buzz();
      setSweat(true);
      setTimeout(() => setSweat(false), 1400);
      setMeter((m) => Math.min(99, m + WRONG));
    }
    const n = answered + 1;
    setAnswered(n);
    setQ(-1);
    wait.current = p.gap;
    if (n >= 3) setTimeout(() => setPhase('end'), 900);
  };

  if (phase === 'end') {
    const panels: Panel[] = c.end.map((t, i) => ({
      kind: 'tap',
      onEnter: i === 3 ? () => sfx.success() : undefined,
      scene: <Room meter={i === 3 ? 0 : 20} sweat={false} />,
      text: t,
    }));
    return (
      <div class="arena arena--room">
        <Cutscene tone="warm" panels={panels} tapHint={c.tap} onDone={onWin} />
      </div>
    );
  }

  const question = q >= 0 ? c.questions[q] : null;
  return (
    <div class="arena arena--room">
      <Room meter={meter} sweat={sweat}>
        <button type="button" class="room__calm" onPointerDown={calm} aria-label={c.calm}>
          <span>{c.calm}</span>
        </button>
      </Room>
      <div class="nerves" aria-label={`${c.meter} ${Math.round(meter)}%`}>
        <span class="nerves__label">{c.meter}</span>
        <span class="nerves__track">
          <span class={`nerves__fill${meter > 70 ? ' is-hot' : ''}`} style={{ transform: `scaleY(${meter / 100})` }} />
        </span>
      </div>
      {question && (
        <div class="ortu-ask">
          <p class="ortu-ask__q">
            <b>{question.who}:</b> {question.q}
          </p>
          <p class="ortu-ask__label">{c.whisper}</p>
          {choices.map((ch) => (
            <button type="button" key={ch.t} class="ortu-ask__choice" onClick={() => pick(ch.ok)}>
              {ch.t}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
