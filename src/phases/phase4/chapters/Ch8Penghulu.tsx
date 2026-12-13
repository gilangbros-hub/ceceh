import { useMemo, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Cutscene, type Panel } from '../../../components/cutscene/Cutscene';
import { Stamp } from '../../../ui/Stamp';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { shake } from '../../../core/motion';

const c = copy.ch8;
// seconds for the evidence phase, bubble every n seconds (0 = none), item lifetime
const PARAMS = [
  { time: 25, bubbleEvery: 1.6, life: 3.2 },
  { time: 35, bubbleEvery: 2.6, life: 4 },
  { time: 35, bubbleEvery: 0, life: 5 },
];
const NEED = 5;

/** A faceless silhouette: no face, no name, no detail that points at anyone. */
function Boss({ hp, hit, down }: { hp: number; hit?: boolean; down?: boolean }) {
  return (
    <div class={`boss${hit ? ' is-hit' : ''}${down ? ' is-down' : ''}`}>
      <p class="boss__name">{c.boss}</p>
      <span class="boss__hp" aria-hidden="true">
        <span style={{ transform: `scaleX(${hp})` }} />
      </span>
      <svg class="boss__svg" viewBox="0 0 80 90" aria-hidden="true">
        <path d="M40 4c10 0 16 8 16 18s-6 18-16 18-16-8-16-18 6-18 16-18z" fill="#14112b" />
        <path d="M10 90c0-26 12-42 30-42s30 16 30 42z" fill="#14112b" />
        <rect x="52" y="56" width="20" height="26" rx="2" fill="#2b2650" stroke="#4A3B9C" />
        <path d="M56 62h12M56 67h12M56 72h8" stroke="#4A3B9C" stroke-width="1.5" />
      </svg>
    </div>
  );
}

interface Spot {
  key: number;
  x: number;
  y: number;
  label: string;
  t: number;
  bubble: string | null;
}

/** Ch8: collect evidence, file the form, the boss falls to paperwork. Then the punchline. */
export function Ch8Penghulu({ difficulty, paused, onWin, onLose, start, onCheckpoint }: GameProps & { start: 'evidence' | 'form'; onCheckpoint: (s: 'form') => void }) {
  const [part, setPart] = useState<'evidence' | 'form' | 'down' | 'outro'>(start);
  if (part === 'evidence')
    return (
      <Evidence
        difficulty={difficulty}
        paused={paused}
        onLose={onLose}
        onDone={() => {
          onCheckpoint('form');
          setPart('form');
        }}
      />
    );
  if (part === 'form' || part === 'down') return <Form down={part === 'down'} onSubmit={() => setPart('down')} onDone={() => setPart('outro')} />;
  const panels: Panel[] = [
    ...c.outro.map((t): Panel => ({ kind: 'tap', scene: <Visit />, text: t })),
    { kind: 'tap', scene: <p class="punch">{c.punch}</p> },
  ];
  return (
    <div class="arena arena--boss">
      <Cutscene tone="day" panels={panels} tapHint={c.tap} onDone={onWin} />
    </div>
  );
}

function Evidence({ difficulty, paused, onLose, onDone }: Pick<GameProps, 'difficulty' | 'paused' | 'onLose'> & { onDone: () => void }) {
  const p = PARAMS[difficulty];
  const [left, setLeft] = useState(p.time);
  const [found, setFound] = useState(0);
  const [spots, setSpots] = useState<Spot[]>([]);
  const [over, setOver] = useState(false);
  const clock = useRef({ next: 0.6, bubble: p.bubbleEvery, key: 0 });

  useLoop((dt) => {
    const k = clock.current;
    const l = left - dt;
    if (l <= 0) {
      setLeft(0);
      setOver(true);
      sfx.buzz();
      setTimeout(onLose, 600);
      return;
    }
    setLeft(l);
    let sp = spots.map((s) => ({ ...s, t: s.t + dt })).filter((s) => s.t < p.life);
    k.next -= dt;
    if (k.next <= 0 && sp.length < 3) {
      k.next = 0.9;
      sp.push({ key: ++k.key, x: 10 + Math.random() * 64, y: 34 + Math.random() * 44, label: c.items[k.key % c.items.length], t: 0, bubble: null });
    }
    if (p.bubbleEvery) {
      k.bubble -= dt;
      if (k.bubble <= 0) {
        k.bubble = p.bubbleEvery;
        const open = sp.filter((s) => !s.bubble);
        if (open.length) {
          const target = open[Math.floor(Math.random() * open.length)];
          sp = sp.map((s) => (s === target ? { ...s, bubble: c.bubbles[k.key % c.bubbles.length] } : s));
        }
      }
    }
    setSpots(sp);
  }, !paused && !over);

  const tap = (key: number) => {
    if (paused || over) return;
    const s = spots.find((x) => x.key === key);
    if (!s) return;
    if (s.bubble) {
      sfx.pop();
      setSpots((xs) => xs.map((x) => (x.key === key ? { ...x, bubble: null } : x)));
      return;
    }
    sfx.ding();
    setSpots((xs) => xs.filter((x) => x.key !== key));
    const n = found + 1;
    setFound(n);
    if (n >= NEED) {
      setOver(true);
      setTimeout(onDone, 700);
    }
  };

  return (
    <div class="arena arena--boss">
      <p class="quiz__counter">
        {c.found(found)} · {c.time(Math.ceil(left))}
      </p>
      <Boss hp={1 - found * 0.08} />
      {spots.map((s) => (
        <button type="button" key={s.key} class={`proof${s.bubble ? ' is-covered' : ''}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} onPointerDown={() => tap(s.key)}>
          {s.bubble ? <span class="proof__bubble">{s.bubble}</span> : <span class="proof__item">{s.label}</span>}
        </button>
      ))}
    </div>
  );
}

function Form({ down, onSubmit, onDone }: { down: boolean; onSubmit: () => void; onDone: () => void }) {
  const [vals, setVals] = useState<Record<number, string>>({});
  const root = useRef<HTMLDivElement>(null);
  const fields = c.form.fields;
  const ready = fields.every((_, i) => vals[i]);
  const submit = () => {
    if (!ready || down) return;
    sfx.stamp();
    shake(root.current);
    onSubmit();
    setTimeout(() => sfx.success(), 600);
  };
  const order = useMemo(() => fields.map((_, i) => i), []);
  return (
    <div class="arena arena--boss" ref={root}>
      <Boss hp={down ? 0 : 0.6} hit={down} down={down} />
      {!down ? (
        <div class="lapor paper">
          <p class="lapor__title">{c.form.title}</p>
          {order.map((i) => (
            <div class="lapor__field" key={i}>
              <span class="lapor__label">{fields[i].label}</span>
              <span class="lapor__chips">
                {fields[i].options.map((o) => (
                  <button type="button" key={o} class={`p4chip${vals[i] === o ? ' is-on' : ''}`} onClick={() => setVals({ ...vals, [i]: o })}>
                    {o}
                  </button>
                ))}
              </span>
            </div>
          ))}
          <Button3D block disabled={!ready} onClick={submit}>
            {c.form.submit}
          </Button3D>
        </div>
      ) : (
        <button type="button" class="lapor__done" onClick={onDone}>
          <Stamp text={c.hit} tone="green" size="m" rotate={-6} />
          <span>{c.down}</span>
          <span class="cut__hint">{c.tap}</span>
        </button>
      )}
    </div>
  );
}

/** The visit: a tidier silhouette at the door, Pak Odoy in the house. */
function Visit() {
  return (
    <svg class="visit" viewBox="0 0 200 120" aria-hidden="true">
      <rect width="200" height="120" fill="#f3e6d0" />
      <rect x="20" y="20" width="50" height="100" fill="#8a6a4a" />
      <rect x="26" y="26" width="38" height="94" fill="#fff8ea" />
      <g fill="#2b2650">
        <circle cx="45" cy="56" r="8" />
        <path d="M30 120c0-30 6-50 15-50s15 20 15 50z" />
      </g>
      <g>
        <circle cx="140" cy="54" r="10" fill="#f3cfb0" />
        <path d="M130 50c2-8 18-8 20 0-4-3-16-3-20 0z" fill="#9a958e" />
        <path d="M122 120c0-28 8-44 18-44s18 16 18 44z" fill="#6b5238" />
      </g>
    </svg>
  );
}
