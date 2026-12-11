import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from '../copy';
import { useLoop, type GameProps } from '../../../components/career/useLoop';
import { sfx } from '../../../core/audio';

const c = copy.ch2;
const PARAMS = [
  { write: [2.2, 4], warn: 0.6, face: 1.6, lives: 3, fill: 11 },
  { write: [3, 5], warn: 1.0, face: 1.4, lives: 3, fill: 10 },
  { write: [3, 5], warn: 1.0, face: 1.4, lives: 5, fill: 9 },
];

type Teacher = 'writing' | 'warn' | 'facing' | 'caught';

const rand = ([a, b]: number[]) => a + Math.random() * (b - a);

/** Ch2: red light, green light. Hold to look at Cencih, let go before the teacher turns. */
export function Ch2Kelas({ difficulty, paused, onWin, onLose }: GameProps) {
  const p = PARAMS[difficulty];
  const s = useRef({ teacher: 'writing' as Teacher, t: rand(p.write), meter: 0, caught: 0, looking: false, done: false });
  const [, render] = useState(0);
  const [won, setWon] = useState(false);

  // A finger still down when the pause overlay opened must not count after the 3-2-1.
  useEffect(() => {
    if (paused) s.current.looking = false;
  }, [paused]);

  useLoop((dt) => {
    const st = s.current;
    if (st.done) return;
    st.t -= dt;
    if (st.looking && (st.teacher === 'writing' || st.teacher === 'warn')) {
      st.meter = Math.min(1, st.meter + dt / p.fill);
      if (st.meter >= 1) {
        st.done = true;
        st.looking = false;
        setWon(true);
        sfx.success();
        setTimeout(onWin, 3000);
      }
    }
    if (st.teacher === 'facing' && st.looking) {
      st.teacher = 'caught';
      st.t = 1.6;
      st.caught += 1;
      st.looking = false;
      sfx.buzz();
      if (st.caught >= p.lives) {
        st.done = true;
        setTimeout(onLose, 1200);
      }
    }
    if (st.t <= 0) {
      if (st.teacher === 'writing') {
        st.teacher = 'warn';
        st.t = p.warn;
        sfx.tick();
      } else if (st.teacher === 'warn') {
        st.teacher = 'facing';
        st.t = p.face;
      } else {
        st.teacher = 'writing';
        st.t = rand(p.write);
      }
    }
    render((n) => n + 1);
  }, !paused && !won);

  const hold = (on: boolean) => {
    const st = s.current;
    if (st.done || paused) return;
    st.looking = on;
    render((n) => n + 1);
  };

  const st = s.current;
  const board = c.board[Math.min(2, Math.floor(st.meter * 3))];
  const turned = st.teacher === 'facing' || st.teacher === 'caught';

  return (
    <div
      class={`arena arena--class${st.looking ? ' is-looking' : ''}`}
      onPointerDown={() => hold(true)}
      onPointerUp={() => hold(false)}
      onPointerCancel={() => hold(false)}
      onPointerLeave={() => hold(false)}
    >
      <div class="board">
        <span class="board__text">{board}</span>
      </div>
      <div class={`teacher is-${st.teacher}`} aria-hidden="true">
        <svg viewBox="0 0 48 64" class="teacher__svg">
          <path d="M6 64c2-14 8-22 18-22s16 8 18 22z" fill="#4A3B9C" />
          <circle cx="24" cy="24" r="12" fill={turned ? '#e8b98f' : '#3a2a22'} />
          {turned && <circle cx="19" cy="25" r="1.8" fill="#1B2A4A" />}
          {turned && <circle cx="29" cy="25" r="1.8" fill="#1B2A4A" />}
          <path d="M12 20c2-10 22-10 24 0" fill="#3a2a22" />
        </svg>
      </div>
      {st.teacher === 'warn' && <p class="class__say">{c.warn}</p>}
      {st.teacher === 'caught' && (
        <>
          <p class="class__say is-bad">{c.caught}</p>
          <p class="class__reply">{c.caughtReply}</p>
        </>
      )}

      <div class="desks" aria-hidden="true">
        <span class="desk-row" />
        <span class="desk-row desk-row--b" />
      </div>

      <div class="seat seat--me">
        <svg viewBox="0 0 48 56" class="seat__svg" aria-hidden="true">
          <path d="M8 56c2-12 8-18 16-18s14 6 16 18z" fill="#6f93d9" />
          <circle cx="16" cy="48" r="2" fill="#e6c46a" />
          <circle cx="33" cy="50" r="2" fill="#e6c46a" />
          <path d="M10 30c-2-16 6-24 14-24s16 8 14 24c-2 8-4 12-6 14H16c-2-2-4-6-6-14z" fill="#7a3e22" />
          <circle cx="24" cy="24" r="9" fill="#f0c7a4" />
          <circle cx={st.looking ? 26 : 20} cy="24" r="3.4" fill="none" stroke="#e88aa8" stroke-width="1.6" />
          <circle cx={st.looking ? 33 : 28} cy="24" r="3.4" fill="none" stroke="#e88aa8" stroke-width="1.6" />
        </svg>
      </div>
      <div class={`seat seat--him${st.looking ? ' is-seen' : ''}`}>
        <svg viewBox="0 0 48 56" class="seat__svg" aria-hidden="true">
          <path d="M8 56c2-12 8-18 16-18s14 6 16 18z" fill="#1B2A4A" />
          <circle cx="24" cy="24" r="10" fill="#2b2522" />
        </svg>
        <span class="seat__tag">{c.nametag}</span>
      </div>

      <div class="meter" aria-label={`${c.meter} ${Math.round(st.meter * 100)}%`}>
        <span class="meter__label">{c.meter}</span>
        <span class="meter__bar">
          <span style={{ transform: `scaleX(${st.meter})` }} />
        </span>
        <span class="lives">
          {Array.from({ length: p.lives }, (_, i) => (
            <span key={i} class={i < p.lives - st.caught ? 'is-on' : ''} />
          ))}
        </span>
      </div>
      {!st.looking && !won && <p class="class__hint">{c.hold}</p>}

      {won && (
        <div class="ch-win">
          <p>{c.win}</p>
          <p>{c.winTwist}</p>
          <p class="scribble">{c.winCencih}</p>
        </div>
      )}
    </div>
  );
}
