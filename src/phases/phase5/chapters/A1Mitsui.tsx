import { useEffect, useRef, useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';
import { copy } from '../copy';

const c = copy.a1;

/** A1: the recruiter's WhatsApp (Tolak runs away), then a one-stage commute: three steps from MRT to lobby. */
export function A1Mitsui({ onWin, start, onAccept }: GameProps & { start: 'wa' | 'commute'; onAccept: () => void }) {
  const [part, setPart] = useState(start);
  return part === 'wa' ? (
    <Chat
      onAccept={() => {
        onAccept();
        setPart('commute');
      }}
    />
  ) : (
    <Commute onWin={onWin} />
  );
}

function Chat({ onAccept }: { onAccept: () => void }) {
  const [shown, setShown] = useState(0);
  const [flee, setFlee] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [taken, setTaken] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const total = c.chat.length + 1; // + salary card

  useEffect(() => {
    if (shown >= total) return;
    const t = setTimeout(() => {
      sfx.pop();
      setShown(shown + 1);
    }, shown === 0 ? 500 : 900);
    return () => clearTimeout(t);
  }, [shown]);

  const run = () => {
    if (flee >= 3) return;
    sfx.whoosh();
    setFlee(flee + 1);
    setPos({ x: (Math.random() - 0.5) * 160, y: -20 - Math.random() * 120 });
  };

  const take = () => {
    if (taken) return;
    setTaken(true);
    sfx.success();
    celebrate();
    setTimeout(onAccept, 1600);
  };

  return (
    <div class="arena p5wa" ref={box}>
      <header class="p5wa__top">
        <span class="p5wa__avatar" aria-hidden="true">M</span>
        <div>
          <b>{c.contact}</b>
          <small>{c.contactSub}</small>
        </div>
      </header>
      <div class="p5wa__log">
        {c.chat.slice(0, shown).map((m) => (
          <p class="p5wa__msg" key={m}>
            {m}
          </p>
        ))}
        {shown > c.chat.length && (
          <div class="p5wa__salary">
            <p>{c.salaryLabel}</p>
            <p class="p5wa__blur" aria-label="disensor">
              {c.salaryBlur}
            </p>
            <div class="p5wa__chart" aria-label={c.chartLabel}>
              <svg viewBox="0 0 100 50" aria-hidden="true">
                <path class="p5wa__line" pathLength="100" d="M4 46L30 38L52 30L72 14L96 -20" fill="none" stroke="#2E9E6B" stroke-width="4" stroke-linecap="round" />
              </svg>
              <span class="p5wa__roof">{c.chartRoof}</span>
            </div>
            <div class="p5coins" aria-hidden="true">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} style={{ left: `${i * 10 + 3}%`, animationDelay: `${(i % 5) * 0.25}s` }} />
              ))}
            </div>
          </div>
        )}
        {taken && <p class="p5wa__msg p5wa__msg--me">{c.accepted}</p>}
      </div>
      {shown >= total && !taken && (
        <div class="p5wa__answers">
          <p class="p5say">{flee > 0 ? c.rejectFlee[Math.min(flee, 3) - 1] : c.sub}</p>
          <div class="p5wa__btns">
            {flee < 3 && (
              <button type="button" class="p5wa__reject" style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${1 - flee * 0.2})` }} onPointerDown={run}>
                {c.reject}
              </button>
            )}
            <Button3D class="p5shine" onClick={take}>
              {c.accept}
            </Button3D>
          </div>
        </div>
      )}
      {taken && <p class="scribble p5wa__cencih">{c.cencih}</p>}
    </div>
  );
}

function Commute({ onWin }: { onWin: () => void }) {
  const k = c.commute;
  const [n, setN] = useState(0);
  const done = n >= 3;
  return (
    <div class="arena p5walk">
      <div class="p5walk__street" aria-hidden="true">
        <span class="p5walk__mrt">{k.station}</span>
        <span class="p5walk__zebra" />
        <span class="p5walk__office">{k.office}</span>
        <span class="p5walk__me" style={{ transform: `translateX(${n * 26}cqw)` }} />
      </div>
      <p class="p5walk__step">{n > 0 ? k.steps[n - 1] : k.howto}</p>
      {!done ? (
        <Button3D
          block
          onClick={() => {
            sfx.tick();
            const next = n + 1;
            setN(next);
            if (next >= 3) sfx.ding();
          }}
        >
          {k.walk} →
        </Button3D>
      ) : (
        <div class="p5win">
          <p class="p5win__text">{k.done}</p>
          <p class="scribble">{k.cencih}</p>
          <Button3D onClick={onWin}>{copy.a3.next}</Button3D>
        </div>
      )}
    </div>
  );
}
