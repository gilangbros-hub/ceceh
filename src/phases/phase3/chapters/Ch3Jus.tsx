import { useMemo, useRef, useState } from 'preact/hooks';
import { copy, type Fruit } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch3;
const ALL: Fruit[] = ['mangga', 'wortel', 'alpukat', 'jambu', 'sirsak', 'melon'];
export const FRUIT_COLOR: Record<Fruit, string> = {
  mangga: '#FFC53D',
  wortel: '#F0812F',
  alpukat: '#6E9B3A',
  jambu: '#E8667F',
  sirsak: '#F4F1E6',
  melon: '#9BD07A',
};
const PARAMS = [
  { show: 2, fruits: 6, keep: false, lives: 3 },
  { show: 3.5, fruits: 4, keep: false, lives: 3 },
  { show: 3.5, fruits: 4, keep: true, lives: 3 },
];

const same = (a: Fruit[], b: Fruit[]) => a.length === b.length && a.every((f) => b.includes(f));

function Glass({ fruits }: { fruits: Fruit[] }) {
  const [a, b] = fruits.map((f) => FRUIT_COLOR[f]);
  return (
    <svg viewBox="0 0 24 32" class="glass" aria-hidden="true">
      <path d="M3 4h18l-2 26H5z" fill={a ? (b ? `url(#mix-${fruits.join('')})` : a) : '#fff'} stroke="#1B2A4A" stroke-width="1.5" />
      {b && (
        <defs>
          <linearGradient id={`mix-${fruits.join('')}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.5" stop-color={a} />
            <stop offset="0.5" stop-color={b} />
          </linearGradient>
        </defs>
      )}
      <path d="M15 0l-2 12" stroke="#D62839" stroke-width="2" />
    </svg>
  );
}

/** Ch3: remember the gang's juice orders, then tap the fruit. Sheilla always orders the same thing. */
export function Ch3Jus({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const [round, setRound] = useState(0);
  const [mode, setMode] = useState<'show' | 'pick'>('show');
  const [served, setServed] = useState(0);
  const [picked, setPicked] = useState<Fruit[]>([]);
  const [wrong, setWrong] = useState(0);
  const [flash, setFlash] = useState<string | null>(null);
  const [won, setWon] = useState(false);
  const show = useRef({ i: 0, t: p.show });
  const [, render] = useState(0);

  const orders = c.rounds[round];
  // Sheilla's round-3 juice is ready before she asks: it counts as served.
  const todo = orders.filter((o) => !o.ready);
  const current = todo[served];

  const fruits = useMemo(() => {
    if (p.fruits >= ALL.length) return ALL;
    const need = ALL.filter((f) => orders.some((o) => o.fruits.includes(f)));
    const extra = ALL.filter((f) => !need.includes(f)).slice(0, Math.max(0, p.fruits - need.length));
    return ALL.filter((f) => need.includes(f) || extra.includes(f));
  }, [round]);

  useLoop((dt) => {
    if (mode !== 'show') return;
    const sh = show.current;
    sh.t -= dt;
    if (sh.t <= 0) {
      sh.i += 1;
      sh.t = p.show;
      if (sh.i >= orders.filter((o) => o.say).length) setMode('pick');
      else sfx.pop();
    }
    render((n) => n + 1);
  }, !paused && !won);

  const nextRound = () => {
    if (round === c.rounds.length - 1) {
      setWon(true);
      sfx.success();
      setTimeout(onWin, 2400);
      return;
    }
    show.current = { i: 0, t: p.show };
    setRound(round + 1);
    setServed(0);
    setPicked([]);
    setMode('show');
  };

  const tap = (f: Fruit) => {
    if (mode !== 'pick' || paused || won || !current || flash) return;
    const nextPick = picked.includes(f) ? picked.filter((x) => x !== f) : [...picked, f];
    if (nextPick.length < current.fruits.length) {
      setPicked(nextPick);
      sfx.tick();
      return;
    }
    if (same(nextPick, current.fruits)) {
      sfx.ding();
      setPicked([]);
      if (served + 1 >= todo.length) {
        setServed(served + 1);
        setTimeout(nextRound, 900);
      } else setServed(served + 1);
    } else {
      sfx.buzz();
      setPicked([]);
      setFlash(c.wrong);
      setTimeout(() => setFlash(null), 900);
      const w = wrong + 1;
      setWrong(w);
      if (w >= p.lives) setTimeout(onLose, 700);
    }
  };

  const speaking = orders.filter((o) => o.say)[show.current.i];
  const ready = orders.find((o) => o.ready);

  return (
    <div class="arena arena--juice">
      <p class="quiz__counter">
        {c.round(round + 1)}
        <span class="lives" aria-label={`${p.lives - wrong} nyawa`}>
          {Array.from({ length: p.lives }, (_, i) => (
            <span key={i} class={i < p.lives - wrong ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      <div class="stall">
        <span class="stall__sign">{c.vendor}</span>
      </div>
      <div class="gang">
        {orders.map((o, i) => {
          const done = o.ready ? mode === 'pick' : todo.indexOf(o) < served;
          const active = mode === 'pick' && current === o;
          return (
            <div key={`${round}-${i}`} class={`friend${active ? ' is-active' : ''}${o.who === 'Sheilla' ? ' is-me' : ''}`}>
              {mode === 'show' && speaking === o && <span class="friend__bubble">{o.say}</span>}
              {mode === 'pick' && p.keep && !done && <span class="friend__note">{o.say}</span>}
              <span class="friend__head" aria-hidden="true" />
              <span class="friend__name">{o.who}</span>
              {done && <Glass fruits={o.fruits} />}
            </div>
          );
        })}
      </div>
      {mode === 'pick' && ready && (
        <div class="juice__ready">
          <p>{ready.ready}</p>
          <p class="scribble">{c.r3cencih}</p>
        </div>
      )}
      {mode === 'pick' && current && (
        <p class="juice__serving">
          {c.serving(current.who)}
          {current.fruits.length > 1 && <small> · {c.mix}</small>}
        </p>
      )}
      <div class={`fruits${mode === 'pick' ? ' is-on' : ''}`}>
        {fruits.map((f) => (
          <button type="button" key={f} class={`fruit${picked.includes(f) ? ' is-picked' : ''}`} onClick={() => tap(f)} disabled={mode !== 'pick'}>
            <span class="fruit__dot" style={{ background: FRUIT_COLOR[f] }} />
            {c.fruits[f]}
          </button>
        ))}
      </div>
      {flash && <p class="quiz__say is-bad">{flash}</p>}
      {won && (
        <div class="ch-win">
          <p>{c.win}</p>
        </div>
      )}
    </div>
  );
}
