import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from './copy';
import { Button3D } from '../../ui/Button3D';
import { reducedMotion } from '../../core/motion';
import { sfx } from '../../core/audio';
import { careerCopy } from '../../components/career/copy';
import { STATS, type LedgerEntry, type Stats } from '../../components/career/ledger';
import { PHOTO } from '../../components/career/Hud';

interface Props {
  ageIn: number;
  ageOut: number;
  badges: LedgerEntry[];
  stats: Stats;
  onOpen: () => void;
}

/** Report card for the BCA Finance years, then the JobStreet notification that opens Phase 3. */
export function Rapor({ ageIn, ageOut, badges, stats, onOpen }: Props) {
  const root = useRef<HTMLElement>(null);
  const [notif, setNotif] = useState(false);

  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const q = gsap.utils.selector(root.current);
    const tl = gsap.timeline();
    tl.from(root.current, { yPercent: 30, opacity: 0, duration: 0.6, ease: 'power3.out' }).from(q('.rapor__sticker'), {
      scale: 2,
      opacity: 0,
      stagger: 0.35,
      duration: 0.3,
      ease: 'back.out(2.2)',
      onStart: () => sfx.stamp(),
    });
    return () => tl.kill();
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      setNotif(true);
      sfx.ding();
    }, 2600 + badges.length * 350);
    return () => clearTimeout(t);
  }, []);

  return (
    <section class="stage stage--scroll">
      {notif && (
        <div class="notif" role="status">
          <span class="notif__icon" aria-hidden="true">JS</span>
          <div>
            <p class="notif__head">
              <b>{copy.hook.app}</b> · {copy.hook.time}
            </p>
            <p>{copy.hook.body}</p>
          </div>
        </div>
      )}
      <article class="paper rapor" ref={root}>
        <header class="rapor__head">
          <div>
            <p class="rapor__company">{copy.rapor.company}</p>
            <h1 class="rapor__title">{copy.rapor.title}</h1>
          </div>
          <img class="rapor__photo" src={PHOTO} alt="" width={240} height={320} />
        </header>
        <p>{copy.rapor.name}</p>
        <p>{copy.rapor.role}</p>
        <p>{copy.rapor.tenure}</p>
        <p>{copy.rapor.age(ageIn, ageOut)}</p>
        <h2 class="rapor__h">{copy.rapor.badges}</h2>
        <div class="rapor__stickers">
          {badges.map((b) => (
            <span class="rapor__sticker" key={b.id}>
              {b.badge}
              {b.assisted && <small> {careerCopy.chapter.assisted}</small>}
            </span>
          ))}
        </div>
        <h2 class="rapor__h">{copy.rapor.status}</h2>
        <div class="rapor__stats">
          {STATS.map((k) => (
            <p key={k}>
              <span>{careerCopy.hud.stat[k]}</span>
              <b>{stats[k]}</b>
            </p>
          ))}
        </div>
        <h2 class="rapor__h">{copy.rapor.noteLabel}</h2>
        <p>{copy.rapor.note}</p>
        <p class="scribble rapor__cencih">{copy.rapor.noteCencih}</p>
        <p class="rapor__grade">{copy.rapor.grade}</p>
      </article>
      {notif && (
        <div class="rapor__cta">
          <p class="scribble">{copy.hook.cencih}</p>
          <Button3D block onClick={onOpen}>
            {copy.hook.cta}
          </Button3D>
        </div>
      )}
    </section>
  );
}
