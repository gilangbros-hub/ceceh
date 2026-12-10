import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch1;
const DURATION = 30;
const JUMBO_AT = 25;
const PARAMS = [
  { every: 1.05, rise: 4.2, limit: 5, jumboTaps: 3 },
  { every: 1.5, rise: 5.8, limit: 5, jumboTaps: 1 },
  { every: 1.7, rise: 6.5, limit: 8, jumboTaps: 1 },
];
const TOP = 4;
const BOTTOM = 78;

interface Bubble {
  id: number;
  x: number;
  y: number;
  text: string;
  from: 'pak' | 'bu';
  repeat: boolean;
  stuck: boolean;
}

interface Reply {
  id: number;
  x: number;
  y: number;
  text: string;
}

/** Opening: the drive to Lebak Bulus. 6 s, tap to skip. */
export function Ch1Opening({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDone, 6000);
    return () => clearTimeout(t);
  }, []);
  return (
    <button type="button" class="opening" onClick={onDone}>
      <div class="drive" aria-hidden="true">
        <div class="drive__sign">{c.sign}</div>
        <div class="drive__car">
          <span class="drive__head drive__head--pak" />
          <span class="drive__head drive__head--bu" />
          <span class="drive__head drive__head--sheilla" />
          <span class="drive__wheel drive__wheel--a" />
          <span class="drive__wheel drive__wheel--b" />
        </div>
        <div class="drive__road" />
      </div>
      <p class="opening__line">{c.opening[0]}</p>
      <p class="opening__line opening__line--2">{c.opening[1]}</p>
      <span class="opening__skip">tap buat skip</span>
    </button>
  );
}

/** The view from the back seat: windshield, road to Lebak Bulus, dashboard, two front seats. */
function Cabin() {
  return (
    <div class="cabin" aria-hidden="true">
      <div class="cabin__glass">
        <span class="cabin__road" />
        <span class="cabin__sign">{c.sign}</span>
        <span class="cabin__mirror" />
      </div>
      <div class="cabin__dash">
        <span class="cabin__wheel" />
      </div>
      <div class="cabin__seats">
        <span class="seat">
          <span class="seat__head seat__head--bu" />
          <span class="seat__back">Bu Ance</span>
        </span>
        <span class="seat">
          <span class="seat__head seat__head--pak" />
          <span class="seat__back">Pak Odoy</span>
        </span>
      </div>
    </div>
  );
}

/** Ch1: tap the advice bubbles ("Iya, Pak") before they pile up at the top. */
export function Ch1Wejangan({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const s = useRef({ t: 0, nextSpawn: 0.4, id: 0, bubbles: [] as Bubble[], seen: {} as Record<string, number>, jumbo: false, jumboLeft: p.jumboTaps, done: false, order: 0 });
  const [, render] = useState(0);
  const [replies, setReplies] = useState<Reply[]>([]);
  const [ending, setEnding] = useState(false);

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.t += dt;
    if (st.t < JUMBO_AT && st.t >= st.nextSpawn) {
      const text = c.bubbles[st.order % c.bubbles.length];
      const from: Bubble['from'] = Math.random() < 0.5 ? 'pak' : 'bu';
      st.order += 1 + (Math.random() < 0.35 ? 1 : 0);
      st.seen[text] = (st.seen[text] ?? 0) + 1;
      // Indonesian cars: driver on the right. Pak Odoy drives, Bu Ance sits left.
      const x = from === 'pak' ? 34 + Math.random() * 8 : 2 + Math.random() * 20;
      st.bubbles.push({ id: ++st.id, x, y: BOTTOM, text, from, repeat: st.seen[text] >= 3, stuck: false });
      st.nextSpawn = st.t + p.every * (0.8 + Math.random() * 0.4);
    }
    if (st.t >= JUMBO_AT && !st.jumbo) st.jumbo = true;
    const speed = (BOTTOM - TOP) / p.rise;
    for (const b of st.bubbles) {
      if (b.stuck) continue;
      b.y -= speed * dt;
      if (b.y <= TOP) {
        b.y = TOP;
        b.stuck = true;
        sfx.tick();
      }
    }
    if (st.bubbles.filter((b) => b.stuck).length >= p.limit) {
      st.done = true;
      onLose();
      return;
    }
    render((n) => n + 1);
  }, !paused && !ending);

  const pop = (b: Bubble) => {
    const st = s.current;
    if (st.done) return;
    st.bubbles = st.bubbles.filter((x) => x !== b);
    sfx.pop();
    const r = { id: b.id, x: b.x, y: b.y, text: c.reply[b.from] };
    setReplies((rs) => [...rs, r]);
    setTimeout(() => setReplies((rs) => rs.filter((x) => x !== r)), 900);
    render((n) => n + 1);
  };

  const tapJumbo = () => {
    const st = s.current;
    if (st.done || !st.jumbo) return;
    st.jumboLeft -= 1;
    sfx.pop();
    if (st.jumboLeft > 0) return render((n) => n + 1);
    st.done = true;
    st.bubbles = [];
    setEnding(true);
    sfx.ding();
    setTimeout(onWin, 2200);
  };

  const st = s.current;
  const stuck = st.bubbles.filter((b) => b.stuck).length;
  const progress = ending ? 1 : Math.min(1, st.t / DURATION);

  return (
    <div class="arena arena--car">
      <Cabin />
      <div class="ch1__meter">
        <span class="ch1__label">{c.progress}</span>
        <span class="ch1__track">
          <span class="ch1__fill" style={{ width: `${progress * 100}%` }} />
        </span>
        <span class={`ch1__stack${stuck >= p.limit - 1 ? ' is-danger' : ''}`}>
          {stuck}/{p.limit}
        </span>
      </div>
      {st.bubbles.map((b) => (
        <button
          type="button"
          key={b.id}
          class={`bubble bubble--${b.from}${b.stuck ? ' is-stuck' : ''}`}
          style={{ left: `${b.x}%`, top: `${b.y}%` }}
          onPointerDown={() => pop(b)}
        >
          {b.text}
          {b.repeat && <span class="bubble__repeat">{c.repeat}</span>}
        </button>
      ))}
      {replies.map((r) => (
        <span key={r.id} class="reply" style={{ left: `${r.x}%`, top: `${r.y}%` }}>
          {r.text}
        </span>
      ))}
      {st.jumbo && !ending && (
        <button type="button" class="bubble bubble--jumbo" onPointerDown={tapJumbo}>
          {c.jumbo}
          <span class="bubble__hint">
            {c.jumboHint} {st.jumboLeft > 1 ? `×${st.jumboLeft}` : ''}
          </span>
        </button>
      )}
      {ending && (
        <div class="ch1__end">
          <p class="ch1__reply">{c.jumboReply}</p>
          <p class="scribble">{c.win}</p>
        </div>
      )}
    </div>
  );
}
