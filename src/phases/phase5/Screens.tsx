import { useEffect, useRef, useState } from 'preact/hooks';
import { Button3D } from '../../ui/Button3D';
import { Stamp } from '../../ui/Stamp';
import { sfx } from '../../core/audio';
import { reducedMotion } from '../../core/motion';
import { careerCopy } from '../../components/career/copy';
import type { LedgerEntry } from '../../components/career/ledger';
import { copy } from './copy';
import { music } from './music';

/** P5-0: the Mitsui interview email that the Phase 4 Rapor pointed at. */
export function P50Email({ onDone }: { onDone: () => void }) {
  const c = copy.p50;
  useEffect(() => sfx.ding(), []);
  return (
    <section class="stage stage--center">
      <article class="paper p5mail">
        <p class="p5mail__app">{c.app}</p>
        <p class="p5mail__from">{c.from}</p>
        <h1 class="p5mail__subject">{c.subject}</h1>
        <p>{c.body}</p>
      </article>
      <p class="scribble">{c.cencih}</p>
      <Button3D block onClick={onDone}>
        {c.cta}
      </Button3D>
    </section>
  );
}

/** A → B: VHS glitch (≤ 550 ms), the HUD age spins 27 → 0, palette turns warm. Tap to go on once settled. */
export function Rewind({ from, onAge, onDone }: { from: number; onAge: (age: number) => void; onDone: () => void }) {
  const [phase, setPhase] = useState<'text' | 'glitch' | 'count' | 'settled'>('text');
  const done = useRef(false);

  useEffect(() => {
    music(null);
    const timers: ReturnType<typeof setTimeout>[] = [];
    const later = (ms: number, fn: () => void) => timers.push(setTimeout(fn, ms));
    if (reducedMotion()) {
      later(1800, () => {
        onAge(0);
        setPhase('settled');
      });
    } else {
      later(1800, () => {
        sfx.scratch();
        setPhase('glitch');
      });
      later(2350, () => setPhase('count'));
      let a = from;
      const spin = () => {
        a -= 1;
        onAge(a);
        if (a > 0) later(60, spin);
        else
          later(300, () => {
            sfx.ding();
            setPhase('settled');
          });
      };
      later(2400, spin);
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase !== 'settled') return;
    music('warm');
    const t = setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, [phase]);

  function go() {
    if (done.current) return;
    done.current = true;
    onDone();
  }

  return (
    <section class={`stage stage--center p5rewind is-${phase}`} onClick={() => phase === 'settled' && go()}>
      <p class="p5rewind__line">{copy.rewind.line1}</p>
      <p class="p5rewind__line p5rewind__line--2">{copy.rewind.line2}</p>
      {phase === 'glitch' && <div class="p5vhs" aria-hidden="true" />}
      {phase === 'settled' && <p class="cut__hint">{copy.rewind.skip}</p>}
    </section>
  );
}

/** End of B: a flash of the Phase 1 JobStreet search, the closing line, 2 s of black, then today. */
export function Circle({ onToday, onDone }: { onToday: () => void; onDone: () => void }) {
  const c = copy.circle;
  const [phase, setPhase] = useState<'search' | 'line' | 'black' | 'today'>('search');
  useEffect(() => {
    const t = [
      setTimeout(() => setPhase('line'), 2200),
      setTimeout(() => {
        music(null);
        setPhase('black');
      }, 5200),
      setTimeout(() => {
        onToday();
        setPhase('today');
      }, 7200),
      setTimeout(onDone, 8900),
    ];
    return () => t.forEach(clearTimeout);
  }, []);
  return (
    <section class="stage stage--center p5circle">
      {phase === 'search' && (
        <div class="p5circle__laptop">
          <div class="p5circle__js">
            <span class="p5circle__chrome" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span class="p5circle__brand">JobStreet</span>
            <span class="p5circle__field">
              <span class="p5circle__typed">{c.search}</span>
            </span>
            <span class="p5circle__rows" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
          <span class="p5circle__base" aria-hidden="true" />
        </div>
      )}
      {phase === 'line' && <p class="p5circle__line">{c.line}</p>}
      {phase === 'black' && <div class="p5black" aria-hidden="true" />}
    </section>
  );
}

/** C1: every sticker from Phase 1-5, one by one, then they melt into one "28" medal. */
export function BadgeWall({ badges, onDone }: { badges: LedgerEntry[]; onDone: () => void }) {
  const c = copy.c1;
  const [shown, setShown] = useState(0);
  const [merged, setMerged] = useState(false);
  const step = Math.max(90, Math.min(220, 6000 / Math.max(1, badges.length)));

  useEffect(() => {
    music('piano');
    if (reducedMotion()) {
      setShown(badges.length);
      setMerged(true);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i++;
      setShown(i);
      if (i % 3 === 0) sfx.tick();
      if (i >= badges.length) {
        clearInterval(id);
        setTimeout(() => setMerged(true), 1400);
      }
    }, step);
    return () => clearInterval(id);
  }, []);

  return (
    <section class="stage stage--center p5wall">
      <p class="p5wall__line">{c.line}</p>
      <div class={`p5wall__cloud${merged ? ' is-merged' : ''}`}>
        {badges.slice(0, shown).map((b, i) => (
          <span class={`p5wall__badge p5wall__badge--${i % 4}`} key={b.id} style={{ '--i': i } as never}>
            {b.badge}
            {b.assisted && <small> {careerCopy.chapter.assisted}</small>}
          </span>
        ))}
      </div>
      {merged && (
        <div class="p5wall__medal">
          <Stamp text={c.medal} tone="yellow" size="xl" rotate={0} />
          <p>{c.count(badges.length)}</p>
          <Button3D onClick={onDone}>{c.cta}</Button3D>
        </div>
      )}
    </section>
  );
}
