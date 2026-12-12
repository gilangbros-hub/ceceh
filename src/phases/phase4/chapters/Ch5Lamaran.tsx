import { useMemo, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { Cutscene, type Panel } from '../../../components/cutscene/Cutscene';
import { Person } from '../../phase3/chapters/People';
import { Stamp } from '../../../ui/Stamp';
import { sfx } from '../../../core/audio';

const c = copy.ch5;
const PARAMS = [
  { time: 40, marked: false },
  { time: 60, marked: false },
  { time: 60, marked: true },
];
const LIMIT = 3;

interface Item {
  name: string;
  good: boolean;
  where: 'rack' | 'tray' | 'bin';
}

const shuffle = <T,>(a: T[]) => a.map((v) => [Math.random(), v] as const).sort((x, y) => x[0] - y[0]).map(([, v]) => v);

/** Ch5: sort the seserahan (drag, or tap then tap a zone), then the lamaran itself. */
export function Ch5Lamaran({ difficulty, paused, onWin, onLose, start, onCheckpoint }: GameProps & { start: 'tray' | 'ceremony'; onCheckpoint: (s: 'ceremony') => void }) {
  const [part, setPart] = useState(start);
  if (part === 'ceremony') return <Ceremony onDone={onWin} />;
  return (
    <Tray
      difficulty={difficulty}
      paused={paused}
      onLose={onLose}
      onDone={() => {
        onCheckpoint('ceremony');
        setPart('ceremony');
      }}
    />
  );
}

function Tray({ difficulty, paused, onLose, onDone }: Pick<GameProps, 'difficulty' | 'paused' | 'onLose'> & { onDone: () => void }) {
  const p = PARAMS[difficulty];
  const [items, setItems] = useState<Item[]>(() => shuffle([...c.good.map((name) => ({ name, good: true })), ...c.junk.map((name) => ({ name, good: false }))]).map((i) => ({ ...i, where: 'rack' as const })));
  const [left, setLeft] = useState(p.time);
  const [bad, setBad] = useState(0);
  const [say, setSay] = useState<{ text: string; good: boolean } | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [drag, setDrag] = useState<{ name: string; x: number; y: number } | null>(null);
  const [over, setOver] = useState(false);
  const downAt = useRef<{ x: number; y: number; name: string } | null>(null);

  useLoop((dt) => {
    const l = left - dt;
    if (l <= 0) {
      setLeft(0);
      setOver(true);
      sfx.buzz();
      setTimeout(onLose, 600);
      return;
    }
    setLeft(l);
  }, !paused && !over);

  const flash = (text: string, good: boolean) => {
    setSay({ text, good });
    setTimeout(() => setSay(null), 900);
  };

  const place = (name: string, zone: 'tray' | 'bin') => {
    if (over || paused) return;
    const it = items.find((i) => i.name === name);
    if (!it || it.where !== 'rack') return;
    setSelected(null);
    if (zone === 'tray' && !it.good) {
      sfx.buzz();
      flash(c.bad, false);
      const b = bad + 1;
      setBad(b);
      setItems((xs) => xs.map((x) => (x.name === name ? { ...x, where: 'tray' } : x)));
      if (b >= LIMIT) {
        setOver(true);
        setTimeout(onLose, 700);
      }
      return;
    }
    if (zone === 'bin' && it.good) {
      // a good item in the bin just bounces back
      sfx.buzz();
      return;
    }
    sfx.pop();
    if (zone === 'tray') flash(c.ok, true);
    const next = items.map((x) => (x.name === name ? { ...x, where: zone } : x));
    setItems(next);
    if (next.filter((x) => x.good).every((x) => x.where === 'tray') && next.filter((x) => !x.good).every((x) => x.where !== 'rack')) {
      setOver(true);
      sfx.success();
      flash(c.trayDone, true);
      setTimeout(onDone, 1400);
    }
  };

  const zoneAt = (x: number, y: number): 'tray' | 'bin' | null => {
    const el = document.elementFromPoint(x, y)?.closest('[data-zone]') as HTMLElement | null;
    return (el?.dataset.zone as 'tray' | 'bin') ?? null;
  };

  const onDown = (e: PointerEvent, name: string) => {
    if (over || paused) return;
    downAt.current = { x: e.clientX, y: e.clientY, name };
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    const d = downAt.current;
    if (!d) return;
    if (drag || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 8) setDrag({ name: d.name, x: e.clientX, y: e.clientY });
  };
  const onUp = (e: PointerEvent) => {
    const d = downAt.current;
    downAt.current = null;
    if (!d) return;
    if (drag) {
      const z = zoneAt(e.clientX, e.clientY);
      setDrag(null);
      if (z) place(d.name, z);
      return;
    }
    setSelected((s) => (s === d.name ? null : d.name));
  };

  const rack = items.filter((i) => i.where === 'rack');
  const onTray = items.filter((i) => i.where === 'tray');

  return (
    <div class="arena arena--tray">
      <p class="quiz__counter">
        {c.timer(Math.ceil(left))}
        <span class="lives" aria-hidden="true">
          {Array.from({ length: LIMIT }, (_, i) => (
            <span key={i} class={i < LIMIT - bad ? 'is-on' : ''} />
          ))}
        </span>
      </p>
      <p class="tray__sub scribble">{c.sub}</p>
      <div class="rack">
        {rack.map((i) => (
          <button
            type="button"
            key={i.name}
            class={`gift${selected === i.name ? ' is-picked' : ''}${drag?.name === i.name ? ' is-drag' : ''}${p.marked && !i.good ? ' is-marked' : ''}`}
            onPointerDown={(e) => onDown(e, i.name)}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={() => {
              downAt.current = null;
              setDrag(null);
            }}
          >
            {i.name}
          </button>
        ))}
      </div>
      <div class="zones">
        <button type="button" data-zone="tray" class={`zone zone--tray${selected ? ' is-ready' : ''}`} onClick={() => selected && place(selected, 'tray')}>
          <span class="zone__label">{c.tray}</span>
          <span class="zone__items">
            {onTray.map((i) => (
              <span key={i.name} class={`zone__item${i.good ? '' : ' is-bad'}`}>
                {i.name}
              </span>
            ))}
          </span>
        </button>
        <button type="button" data-zone="bin" class={`zone zone--bin${selected ? ' is-ready' : ''}`} onClick={() => selected && place(selected, 'bin')}>
          <span class="zone__label">{c.bin}</span>
        </button>
      </div>
      {drag && (
        <span class="gift gift--ghost" style={{ transform: `translate(${drag.x}px, ${drag.y}px) translate(-50%, -50%)` }} aria-hidden="true">
          {drag.name}
        </span>
      )}
      {say && <p class={`quiz__say${say.good ? '' : ' is-bad'}`}>{say.text}</p>}
    </div>
  );
}

function Ceremony({ onDone }: { onDone: () => void }) {
  const [ring, setRing] = useState(false);
  const families = (
    <div class="lamaran">
      <div class="lamaran__side">
        <Person look="odoy" class="cut__person" />
        <Person look="ance" class="cut__person" />
        <Person look="sheilla" class="cut__person" />
      </div>
      <div class="lamaran__side">
        <Person look="cencih" class="cut__person" />
      </div>
    </div>
  );
  const panels: Panel[] = useMemo(
    () => [
      ...c.panels.map((t): Panel => ({ kind: 'tap', scene: families, text: t })),
      {
        kind: 'hold',
        label: c.hold,
        seconds: 2.2,
        onFull: () => {
          setRing(true);
          sfx.ding();
        },
        scene: (pr) => <RingHand p={pr} />,
      },
      { kind: 'tap', scene: <RingHand p={1} />, text: c.ring },
    ],
    [],
  );
  const last: Panel = {
    kind: 'tap',
    scene: (
      <>
        {families}
        <div class="cut__stamp">{ring && <Stamp text={c.stamp} tone="violet" size="l" rotate={-6} />}</div>
      </>
    ),
  };
  return <Cutscene tone="warm" panels={[...panels, last]} tapHint={c.tap} onDone={onDone} />;
}

function RingHand({ p }: { p: number }) {
  return (
    <div class="ringhand">
      <svg viewBox="0 0 160 100" aria-hidden="true">
        <path d="M10 70c30-6 60-8 90-4l30 6c8 2 8 10 0 11l-40 5c-30 2-60 0-80-4z" fill="#f3cfb0" stroke="#e2b08c" stroke-width="2" />
        <path d="M96 60c10-2 22-1 30 2" stroke="#e2b08c" stroke-width="2" fill="none" />
        <g style={{ transform: `translateX(${(1 - p) * 60}px)` }}>
          <circle cx="112" cy="66" r="8" fill="none" stroke="#e6c46a" stroke-width="4" />
          <path d="M108 56l4-5 4 5-4 3z" fill="#dff3ff" stroke="#9fd0ea" />
        </g>
        {p >= 1 && <circle class="ringbox__shine" cx="118" cy="56" r="3" fill="#fff" />}
      </svg>
    </div>
  );
}
