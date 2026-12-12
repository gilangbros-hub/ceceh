import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import { copy } from './copy';
import { Button3D } from '../../ui/Button3D';
import { Stamp } from '../../ui/Stamp';
import { reducedMotion } from '../../core/motion';
import { sfx } from '../../core/audio';
import { celebrate } from '../../core/confetti';
import { careerCopy } from '../../components/career/copy';
import { STATS, type LedgerEntry, type Stats } from '../../components/career/ledger';
import { PHOTO } from '../../components/career/Hud';

const c = copy.rapor;

/** Phase 4 report card, then the Mitsui Leasing email that opens Phase 5. */
export function Rapor({ badges, stats, onOpen }: { badges: LedgerEntry[]; stats: Stats; onOpen: () => void }) {
  const root = useRef<HTMLElement>(null);
  const [stamped, setStamped] = useState(false);
  const [notif, setNotif] = useState(false);
  const rows = c.rows(badges.length);

  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const q = gsap.utils.selector(root.current);
    const tl = gsap.timeline();
    tl.from(root.current, { yPercent: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }).from(q('.reg__row'), { opacity: 0, x: -12, stagger: 0.35, duration: 0.25 });
    return () => tl.kill();
  }, []);

  useEffect(() => {
    const ms = 600 + rows.length * 350;
    const t1 = setTimeout(() => {
      setStamped(true);
      celebrate();
    }, ms);
    const t2 = setTimeout(() => {
      setNotif(true);
      sfx.ding();
    }, ms + 2800);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <section class="stage stage--scroll">
      {notif && (
        <div class="notif" role="status">
          <span class="notif__icon notif__icon--mail" aria-hidden="true">@</span>
          <div>
            <p class="notif__head">
              <b>{copy.hook.app}</b> · {copy.hook.time}
            </p>
            <p>{copy.hook.body}</p>
          </div>
        </div>
      )}
      <article class="paper rapor reg" ref={root}>
        <header class="rapor__head">
          <div>
            <p class="rapor__company">{c.company}</p>
            <h1 class="rapor__title">{c.title}</h1>
            <p>{c.period}</p>
          </div>
          <img class="rapor__photo" src={PHOTO} alt="" width={240} height={320} />
        </header>
        <table class="reg__table">
          <tbody>
            {rows.map(([k, v]) => (
              <tr class="reg__row" key={k}>
                <th>{k}</th>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div class="rapor4__stamp">{stamped && <Stamp text="A" tone="green" rotate={-8} size="l" />}</div>
        <p class="reg__foot">{c.note}</p>
        <h2 class="rapor__h">{c.badges}</h2>
        <div class="rapor__stickers">
          {badges.map((b) => (
            <span class="rapor__sticker" key={b.id}>
              {b.badge}
              {b.assisted && <small> {careerCopy.chapter.assisted}</small>}
            </span>
          ))}
        </div>
        <h2 class="rapor__h">{c.status}</h2>
        <div class="rapor__stats">
          {STATS.map((k) => (
            <p key={k}>
              <span>{careerCopy.hud.stat[k]}</span>
              <b>{stats[k]}</b>
            </p>
          ))}
        </div>
      </article>
      {notif && (
        <div class="rapor__cta">
          <p class="scribble">{c.cencih}</p>
          <Button3D block onClick={onOpen}>
            {copy.hook.cta}
          </Button3D>
        </div>
      )}
    </section>
  );
}
