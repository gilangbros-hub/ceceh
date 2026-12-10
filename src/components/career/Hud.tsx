import { useEffect, useRef, useState } from 'preact/hooks';
import { careerCopy } from './copy';
import { STATS, type Stat, type Stats } from './ledger';

interface Props {
  age: number;
  date: string;
  stats: Stats;
  /** One thin line while a mini-game runs. */
  compact?: boolean;
  badges?: number;
  subsidised?: Stat[];
  /** First appearance: drop in and fill the bars from zero. */
  intro?: boolean;
}

interface Float {
  key: number;
  stat: Stat;
  value: number;
}

let floatKey = 0;

/** Character card + in-game date + three bars. Shown in every phase from 2 on. */
export function Hud({ age, date, stats, compact, badges = 0, subsidised = [], intro }: Props) {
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
    <header class={`hud${compact ? ' hud--compact' : ''}${intro ? ' hud--intro' : ''}`}>
      <div class="hud__row">
        <div class="hud__who">
          <span class="hud__avatar" aria-hidden="true">
            S{badges > 0 && <span class="hud__badges">{badges}</span>}
          </span>
          <span class={`hud__name${ageBump ? ' is-bump' : ''}`}>{careerCopy.hud.name(age)}</span>
        </div>
        <span class="hud__date">{date}</span>
      </div>
      {!compact && (
        <div class="hud__bars">
          {STATS.map((k) => (
            <div class="hud__bar" key={k}>
              <span class="hud__label">{careerCopy.hud.stat[k]}</span>
              <span class={`hud__track hud__track--${k}`}>
                <span class="hud__fill" style={{ width: `${stats[k]}%` }} />
              </span>
              {floats
                .filter((f) => f.stat === k)
                .map((f) => (
                  <span key={f.key} class={`hud__float${f.value < 0 ? ' is-neg' : ''}`}>
                    {f.value > 0 ? `+${f.value}` : f.value}
                  </span>
                ))}
            </div>
          ))}
        </div>
      )}
      {!compact && subsidised.length > 0 && <p class="hud__floor scribble">{careerCopy.hud.floor[subsidised[0]]}</p>}
    </header>
  );
}
