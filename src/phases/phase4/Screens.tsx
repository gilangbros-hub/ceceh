import { useEffect, useState } from 'preact/hooks';
import { Button3D } from '../../ui/Button3D';
import { careerCopy } from '../../components/career/copy';
import { copy } from './copy';
import { sfx } from '../../core/audio';

interface WelcomeCopy {
  kicker: string;
  title: string;
  sub: string;
  hudHint: string;
  cta: string;
}

/** After a JobStreet "HIRED": the card drops in, then one button. Same layout as Phase 2/3. */
export function Welcome({ c, onStart }: { c: WelcomeCopy; onStart: () => void }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 2000);
    return () => clearTimeout(t);
  }, []);
  return (
    <section class="stage stage--center">
      <div class="p2-intro">
        <p class="p2-intro__kicker">{c.kicker}</p>
        <h1 class="p2-intro__title">{c.title}</h1>
        <p class="p2-intro__sub">{c.sub}</p>
        <p class="scribble p2-intro__hint">{c.hudHint}</p>
      </div>
      <div class={`p2-intro__cta${ready ? ' is-on' : ''}`}>
        <Button3D block disabled={!ready} onClick={onStart}>
          {c.cta}
        </Button3D>
      </div>
    </section>
  );
}

/** Ch6, folded into Ch7's step: one bowl of bakso, Kenyang full, then the walk home. */
export function Bridge({ date, age, onFull, onDone }: { date: string; age: number; onFull: () => void; onDone: () => void }) {
  const [title, setTitle] = useState(true);
  const [ate, setAte] = useState(false);
  const c = copy.ch6;
  useEffect(() => {
    const t = setTimeout(() => setTitle(false), 1800);
    return () => clearTimeout(t);
  }, []);
  if (title)
    return (
      <section class="stage">
        <button type="button" class="chapter-title" onClick={() => setTitle(false)}>
          <span class="chapter-title__n">{careerCopy.chapter.title(6, c.name)}</span>
          <span class="chapter-title__meta">{careerCopy.chapter.meta(date, age)}</span>
        </button>
      </section>
    );
  return (
    <section class="stage stage--center">
      <div class="bridge">
        <p class="bridge__body">{c.body}</p>
        <button
          type="button"
          class={`bridge__bowl${ate ? ' is-empty' : ''}`}
          onClick={() => {
            if (ate) return;
            setAte(true);
            sfx.pop();
            onFull();
          }}
          aria-label={c.tap}
        >
          <svg viewBox="0 0 100 74" aria-hidden="true">
            <ellipse cx="50" cy="68" rx="40" ry="5" fill="rgba(27,42,74,0.12)" />
            <path d="M8 26h84c0 24-18 40-42 40S8 50 8 26z" fill="#f4f1e6" stroke="#1B2A4A" stroke-width="2" />
            <path d="M12 34c10 3 66 3 76 0" stroke="#2E7DCF" stroke-width="2" fill="none" />
            <ellipse cx="50" cy="27" rx="41" ry="6" fill={ate ? '#e8d6b8' : '#c98a4b'} stroke="#1B2A4A" stroke-width="2" />
            {!ate ? (
              <g>
                <path d="M24 26q6-4 12 0t12 0 12 0 12 0" stroke="#f0c55a" stroke-width="2" fill="none" />
                {[30, 44, 58, 70, 38, 62].map((x, i) => (
                  <circle key={i} cx={x} cy={i > 3 ? 20 : 24} r="6" fill="#9b7b5c" stroke="#7a5d42" />
                ))}
                <path d="M33 22l3-2M61 18l3-2" stroke="#2e9e6b" stroke-width="2" stroke-linecap="round" />
              </g>
            ) : (
              <ellipse cx="54" cy="28" rx="10" ry="2" fill="#c98a4b" />
            )}
            {/* her own spoon, resting in her own bowl */}
            <path d="M70 6l-14 22" stroke="#9aa6b8" stroke-width="3" stroke-linecap="round" />
            <ellipse cx="72" cy="4" rx="4" ry="3" fill="#c4cdd8" transform="rotate(-57 72 4)" />
          </svg>
          {!ate && <span class="bridge__tap">{c.tap}</span>}
        </button>
        {ate && <p class="bridge__done">{c.done}</p>}
      </div>
      {ate && (
        <div class="p2-intro__cta is-on">
          <Button3D block onClick={onDone}>
            {c.next}
          </Button3D>
        </div>
      )}
    </section>
  );
}

/** Ch11 opener: the resignation email to Kreditplus. */
export function Resign({ onDone }: { onDone: () => void }) {
  const [sent, setSent] = useState(false);
  const c = copy.ch11.resign;
  return (
    <section class="stage stage--center">
      <article class="paper mail">
        <p class="mail__to">{c.to}</p>
        <p class="mail__body">{c.body}</p>
        {sent && <p class="mail__sent">{c.sent}</p>}
      </article>
      <div class="p2-intro__cta is-on">
        {!sent ? (
          <Button3D
            block
            onClick={() => {
              setSent(true);
              sfx.whoosh();
            }}
          >
            {c.send}
          </Button3D>
        ) : (
          <Button3D block onClick={onDone}>
            {c.next}
          </Button3D>
        )}
      </div>
    </section>
  );
}
