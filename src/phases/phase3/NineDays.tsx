import { useEffect, useRef, useState } from 'preact/hooks';
import { copy } from './copy';
import { useLoop } from '../../components/career/useLoop';
import { useBackHandler } from '../../core/backGuard';
import { formatDate } from '../../core/age';
import { sfx } from '../../core/audio';
import { Person } from './chapters/People';
import { Button3D } from '../../ui/Button3D';

const c = copy.nine;
const CALL_MS = 8000;
const TAPS = 25;

type Part = 'call' | 'melek' | 'melekEnd' | 'calendar';

const STRIP = Array.from({ length: 10 }, (_, i) => new Date(Date.UTC(2024, 4, 24 + i)).toISOString().slice(0, 10));

/** The HUD date for each part. */
export const NINE_DATES = { call: '2024-05-27', melek: '2024-05-28' };

interface Props {
  /** ISO date the HUD should show right now. */
  onDate: (iso: string) => void;
  onDone: () => void;
}

/** 24 May → 2 Jun: the all-night call, staying awake on floor 5, then the calendar. Cannot be lost. */
export function NineDays({ onDate, onDone }: Props) {
  const [part, setPart] = useState<Part>('call');
  const [callT, setCallT] = useState(0);
  const [day, setDay] = useState(0);
  const [taps, setTaps] = useState(0);
  const [peek, setPeek] = useState(false);
  const lid = useRef(0);
  const [, render] = useState(0);
  useBackHandler(() => {});

  useEffect(() => {
    onDate(part === 'call' ? NINE_DATES.call : part === 'calendar' ? c.days[day].date : NINE_DATES.melek);
  }, [part, day]);

  // 22.00 → 05.00 in eight seconds
  useEffect(() => {
    if (part !== 'call') return;
    const start = performance.now();
    const id = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / CALL_MS);
      setCallT(t);
      if (t >= 1) {
        clearInterval(id);
        setPart('melek');
      }
    }, 100);
    return () => clearInterval(id);
  }, [part]);

  useLoop((dt) => {
    lid.current = Math.min(1, lid.current + dt * 0.4);
    render((n) => n + 1);
  }, part === 'melek');

  const blink = () => {
    if (part !== 'melek') return;
    lid.current = Math.max(0, lid.current - 0.3);
    const n = taps + 1;
    setTaps(n);
    sfx.tick();
    if (n % 6 === 0) {
      setPeek(true);
      setTimeout(() => setPeek(false), 1300);
    }
    if (n >= TAPS) {
      sfx.ding();
      setTimeout(() => setPart('melekEnd'), 500);
    }
  };

  const nextDay = () => {
    if (day < c.days.length - 1) {
      setDay(day + 1);
      sfx.tick();
    }
  };

  const minutes = Math.round(callT * 7 * 60);
  const clock = `${String((22 + Math.floor(minutes / 60)) % 24).padStart(2, '0')}.${String(minutes % 60).padStart(2, '0')}`;
  const duration = `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}:00`;
  const last = day === c.days.length - 1;
  // 'Sheilla: "..."' → a green bubble on the right, 'Mas: "..."' → white on the left
  const raw = c.days[day].line;
  const cut = raw.indexOf(': ');
  const line = raw && { who: raw.slice(0, cut), text: raw.slice(cut + 2), me: raw.startsWith('Sheilla') };

  return (
    <section class="stage">
      {part === 'call' && (
        <button type="button" class="call" style={{ '--t': String(callT) }} onClick={() => setPart('melek')}>
          <span class="call__sky" aria-hidden="true" />
          <span class="call__time">{clock}</span>
          <span class="call__avatar" aria-hidden="true">G</span>
          <span class="call__name">{c.callName}</span>
          <span class="call__status">{c.callStatus}</span>
          <span class="call__duration">{duration}</span>
          {callT > 0.55 && <span class="scribble call__cencih">{c.callCencih}</span>}
          <span class="call__hint">{c.tapHint}</span>
        </button>
      )}

      {part === 'melek' && (
        <div class="arena arena--melek" onPointerDown={blink}>
          <p class="melek__time">{c.melekTime}</p>
          <svg viewBox="0 0 120 80" class="melek__eyes" aria-hidden="true">
            {[34, 86].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy="40" rx="22" ry="16" fill="#fff" stroke="#1B2A4A" stroke-width="2" />
                <circle cx={x} cy="42" r="8" fill="#7a3e22" />
                <rect x={x - 24} y="22" width="48" height={34 * Math.max(0, lid.current)} fill="#f0c7a4" />
                <circle cx={x} cy="40" r="20" fill="none" stroke="#e88aa8" stroke-width="3" />
              </g>
            ))}
            <path d="M54 40h12" stroke="#e88aa8" stroke-width="3" />
          </svg>
          <p class="melek__howto">{c.melekHowto}</p>
          <div class="melek__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${taps / TAPS})` }} />
          </div>
          {peek && (
            <div class="peek">
              <span class="peek__label">{c.peek}</span>
              <svg viewBox="0 0 80 56" class="peek__svg" aria-hidden="true">
                <Person look="cencih" box={[20, 0, 40, 45]} />
                <rect x="4" y="38" width="72" height="6" rx="1" fill="#8a6a4a" />
                {/* the laptop is upside down: screen below the hinge */}
                <rect x="28" y="44" width="24" height="11" rx="1" fill="#56637b" />
                <rect x="26" y="35" width="28" height="3" rx="1" fill="#9aa7bd" />
              </svg>
            </div>
          )}
        </div>
      )}

      {part === 'melekEnd' && (
        <button type="button" class="nine-card" onClick={() => setPart('calendar')}>
          <svg viewBox="0 0 80 56" class="nine-card__art" aria-hidden="true">
            <Person look="cencih" box={[20, 0, 40, 45]} />
            <rect x="4" y="38" width="72" height="6" rx="1" fill="#8a6a4a" />
            <rect x="8" y="44" width="4" height="12" fill="#8a6a4a" />
            <rect x="68" y="44" width="4" height="12" fill="#8a6a4a" />
          </svg>
          <span class="nine-card__text">{c.melekEnd}</span>
          <span class="call__hint">{c.tapHint}</span>
        </button>
      )}

      {part === 'calendar' && (
        <div class="cal" onClick={nextDay}>
          <p class="cal__title">{c.title}</p>
          {/* 24 May, first chat, to 2 Jun: days gone are crossed out, today is ringed */}
          <ol class="cal__strip" aria-hidden="true">
            {STRIP.map((iso) => (
              <li key={iso} class={iso < c.days[day].date ? 'is-past' : iso === c.days[day].date ? 'is-today' : ''}>
                <b>{Number(iso.slice(8))}</b>
                {iso.slice(5, 7) === '05' ? 'Mei' : 'Jun'}
              </li>
            ))}
          </ol>
          <div class="cal__page" key={day}>
            <span class="cal__date">{formatDate(c.days[day].date, 'day')}</span>
            {line && <span class={`cal__line${line.me ? ' is-me' : ''}`}>
              <small>{line.who}</small>
              {line.text}
            </span>}
          </div>
          {!last ? (
            <p class="call__hint">{c.calendarHint}</p>
          ) : (
            <Button3D block onClick={onDone}>
              {c.next}
            </Button3D>
          )}
        </div>
      )}
    </section>
  );
}
