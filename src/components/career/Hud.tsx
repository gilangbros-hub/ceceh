import { useEffect, useRef, useState } from 'preact/hooks';
import { careerCopy } from './copy';
import { STATS, type Stat, type Stats } from './ledger';

interface Props {
  age: number;
  date: string;
  stats: Stats;
  /** Printed on the card's top strip, e.g. 'BCA Finance'. */
  company: string;
  role: string;
  /** One thin line while a mini-game runs. */
  compact?: boolean;
  badges?: number;
  subsidised?: Stat[];
  /** First appearance: drop in and fill the bars from zero. */
  intro?: boolean;
  /** Relationship status chip under the role (Phase 4 on). Re-stamps when it changes. */
  relationship?: string;
  /** Small wheelchair badge on the photo. */
  wheelchair?: boolean;
  /** Phase 5 flashback: no bars, no stickers (childhood has no Saldo). */
  hideBars?: boolean;
}

interface Float {
  key: number;
  stat: Stat;
  value: number;
}

let floatKey = 0;
/** Sheilla's portrait (sent by Gilang), cropped to 3:4. */
export const PHOTO = `${import.meta.env.BASE_URL}ceceh.jpg`;
const STICKER_TONES = ['yellow', 'violet', 'green', 'red'];

/**
 * The HUD is Sheilla's employee card: the twin of the Kartu Tanda Ceceh in Phase 1.
 * Same photo rule (red background, odd birth year), stickers slapped on the corner, bars printed below.
 */
export function Hud({ age, date, stats, company, role, compact, badges = 0, subsidised = [], intro, relationship, wheelchair, hideBars }: Props) {
  const prev = useRef(stats);
  const prevAge = useRef(age);
  const [floats, setFloats] = useState<Float[]>([]);
  const [ageBump, setAgeBump] = useState(false);

  useEffect(() => {
    const added: Float[] = [];
    for (const k of STATS) {
      const d = stats[k] - prev.current[k];
      if (d !== 0) added.push({ key: ++floatKey, stat: k, value: d });
    }
    prev.current = stats;
    if (!added.length) return;
    setFloats((f) => [...f, ...added]);
    const t = setTimeout(() => setFloats((f) => f.filter((x) => !added.includes(x))), 1600);
    return () => clearTimeout(t);
  }, [stats.full, stats.money, stats.mental]);

  useEffect(() => {
    if (age === prevAge.current) return;
    prevAge.current = age;
    setAgeBump(true);
    const t = setTimeout(() => setAgeBump(false), 900);
    return () => clearTimeout(t);
  }, [age]);

  return (
    <header class={`idcard${compact ? ' idcard--compact' : ''}${intro ? ' idcard--intro' : ''}`}>
      {!compact && (
        <p class="idcard__strip">
          <span>{company}</span>
          <span>Kartu Karyawan</span>
        </p>
      )}
      <div class="idcard__body">
        <span class="idcard__photo" aria-hidden="true">
          <img src={PHOTO} alt="" width={240} height={320} decoding="async" />
          {wheelchair && <Wheelchair />}
        </span>
        <div class="idcard__who">
          <span class={`idcard__name${ageBump ? ' is-bump' : ''}`}>{careerCopy.hud.name(age)}</span>
          {!compact && <span class="idcard__role">{role}</span>}
          {!compact && relationship && (
            <span class="idcard__rel" key={relationship}>
              <span class="sr-only">{careerCopy.hud.relLabel}: </span>
              {relationship}
            </span>
          )}
        </div>
        <span class="idcard__date">
          {date.includes(', ') ? (
            <>
              {date.split(', ')[0]},<br class="idcard__br" /> {date.split(', ').slice(1).join(', ')}
            </>
          ) : (
            date
          )}
        </span>
      </div>
      {!compact && !hideBars && (
        <div class="idcard__bars">
          {STATS.map((k) => (
            <div class="idcard__bar" key={k}>
              <span class="idcard__label">{careerCopy.hud.stat[k]}</span>
              <span class={`idcard__track idcard__track--${k}`}>
                <span class="idcard__fill" style={{ width: `${stats[k]}%` }} />
              </span>
              {floats
                .filter((f) => f.stat === k)
                .map((f) => (
                  <span key={f.key} class={`idcard__float${f.value < 0 ? ' is-neg' : ''}`}>
                    {f.value > 0 ? `+${f.value}` : f.value}
                  </span>
                ))}
            </div>
          ))}
        </div>
      )}
      {badges > 0 && !compact && !hideBars && (
        <span class="idcard__stickers" aria-label={`${badges} stiker`}>
          {Array.from({ length: badges }, (_, i) => (
            <span key={i} class={`idcard__sticker idcard__sticker--${STICKER_TONES[i % STICKER_TONES.length]}`} style={{ transform: `rotate(${(i % 2 ? 8 : -10) + i * 3}deg)` }} />
          ))}
        </span>
      )}
      {!compact && subsidised.length > 0 && <p class="idcard__floor scribble">{careerCopy.hud.floor[subsidised[0]]}</p>}
    </header>
  );
}

/** Wheelchair badge pinned to the photo corner while "Mode Kursi Roda" is on. */
function Wheelchair() {
  return (
    <svg class="idcard__wheel" viewBox="0 0 24 24" role="img" aria-label={careerCopy.hud.wheelchair}>
      <circle cx="12" cy="12" r="12" fill="#1B2A4A" />
      <g fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="10.5" cy="15" r="4" />
        <path d="M9 5.5v5h5l2.5 5h2" />
        <path d="M9 8h4" />
      </g>
      <circle cx="9" cy="4" r="1.4" fill="#fff" />
    </svg>
  );
}
