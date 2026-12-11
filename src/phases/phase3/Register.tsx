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

const c = copy.register;
const ROWS_MS = 600 + c.rows.length * 450;

interface Props {
  date: string;
  ageIn: number;
  ageNow: number;
  badges: LedgerEntry[];
  stats: Stats;
  onOpen: () => void;
}

/** Sheilla, the risk officer, assesses one risk: Cencih. Then the Kreditplus email that opens Phase 4. */
export function Register({ date, ageIn, ageNow, badges, stats, onOpen }: Props) {
  const root = useRef<HTMLElement>(null);
  const [stamped, setStamped] = useState(false);
  const [notif, setNotif] = useState(false);

  useLayoutEffect(() => {
    if (reducedMotion() || !root.current) return;
    const q = gsap.utils.selector(root.current);
    const tl = gsap.timeline();
    tl.from(root.current, { yPercent: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }).from(q('.reg__row'), { opacity: 0, x: -12, stagger: 0.45, duration: 0.25 });
    return () => tl.kill();
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setStamped(true);
      celebrate();
    }, ROWS_MS);
    const t2 = setTimeout(() => {
      setNotif(true);
      sfx.ding();
    }, ROWS_MS + 3200);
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
          </div>
          <img class="rapor__photo" src={PHOTO} alt="" width={240} height={320} />
        </header>
        <p>{c.assessor}</p>
        <p>{c.date(date)}</p>
        <table class="reg__table">
          <tbody>
            {c.rows.map(([k, v]) => (
              <tr class="reg__row" key={k}>
                <th>{k}</th>
                <td>{v}</td>
              </tr>
            ))}
            <tr class="reg__row">
              <th>{c.decision}</th>
              <td class="reg__decision">{stamped && <Stamp text={c.stamp} tone="green" rotate={-8} size="l" />}</td>
            </tr>
          </tbody>
        </table>
        <p class="reg__foot">{c.footnote}</p>
        <p>{c.age(ageIn, ageNow)}</p>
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
          <p class="scribble">{copy.hook.cencih}</p>
          <Button3D block onClick={onOpen}>
            {copy.hook.cta}
          </Button3D>
        </div>
      )}
    </section>
  );
}
