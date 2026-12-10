import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import gsap from 'gsap';
import type { Job, JobStreetConfig } from './types';
import { useBackHandler } from '../../core/backGuard';
import { toast } from '../../ui/toast';
import { Button3D } from '../../ui/Button3D';
import { Stamp } from '../../ui/Stamp';
import { reducedMotion, wait } from '../../core/motion';
import { sfx } from '../../core/audio';
import { celebrate } from '../../core/confetti';

type View =
  | { kind: 'list' }
  | { kind: 'detail'; id: string }
  | { kind: 'applying'; id: string }
  | { kind: 'rejected'; id: string; again: boolean }
  | { kind: 'hired' };

interface Props {
  config: JobStreetConfig;
  rejected: string[];
  onReject: (id: string) => void;
  onHired: () => void;
}

export function JobStreet({ config, rejected, onReject, onHired }: Props) {
  const [view, setView] = useState<View>({ kind: 'list' });
  const [idleBadge, setIdleBadge] = useState(false);
  const scrollY = useRef(0);
  const busy = useRef(false);
  const c = config.copy;

  const showBadge = idleBadge || rejected.length >= 2;

  useBackHandler(() => {
    if (view.kind === 'detail' || view.kind === 'rejected') setView({ kind: 'list' });
    else if (view.kind === 'list') toast(c.backToast);
  });

  useEffect(() => {
    if (view.kind !== 'list' || showBadge) return;
    const t = setTimeout(() => setIdleBadge(true), config.badgeAfterMs);
    return () => clearTimeout(t);
  }, [view.kind, showBadge]);

  useLayoutEffect(() => {
    if (view.kind === 'list') window.scrollTo(0, scrollY.current);
    else window.scrollTo(0, 0);
  }, [view.kind]);

  const open = (id: string) => {
    scrollY.current = window.scrollY;
    setView({ kind: 'detail', id });
  };

  const apply = async (job: Job) => {
    if (busy.current) return;
    busy.current = true;
    const already = rejected.includes(job.id);
    setView({ kind: 'applying', id: job.id });
    const isTarget = job.id === config.targetId;
    await wait(isTarget ? 2400 : 1500);
    busy.current = false;
    if (isTarget) {
      setView({ kind: 'hired' });
    } else {
      onReject(job.id);
      setView({ kind: 'rejected', id: job.id, again: already });
    }
  };

  const job = (id: string) => config.jobs.find((j) => j.id === id)!;
  const hired = view.kind === 'hired' || (view.kind === 'applying' && view.id === config.targetId);

  return (
    <main class="js">
      <header class="js__bar">
        <span class="js__brand">JobStreet</span>
        <span class="js__date">{hired ? config.hiredDateLabel : config.dateLabel}</span>
      </header>
      {view.kind === 'list' && (
        <List config={config} rejected={rejected} showBadge={showBadge} onOpen={open} />
      )}
      {view.kind === 'detail' && (
        <Detail job={job(view.id)} copy={c} onBack={() => setView({ kind: 'list' })} onApply={() => apply(job(view.id))} />
      )}
      {view.kind === 'applying' && <Applying steps={c.applying} target={view.id === config.targetId} />}
      {view.kind === 'rejected' && (
        <Rejected job={job(view.id)} again={view.again} copy={c} onBack={() => setView({ kind: 'list' })} />
      )}
      {view.kind === 'hired' && <Hired copy={c} onDone={onHired} />}
    </main>
  );
}

function Logo({ job }: { job: Job }) {
  return (
    <span class="js__logo" style={{ background: job.markColor }} aria-hidden="true">
      {job.mark}
    </span>
  );
}

function List({ config, rejected, showBadge, onOpen }: { config: JobStreetConfig; rejected: string[]; showBadge: boolean; onOpen: (id: string) => void }) {
  const c = config.copy;
  const list = useRef<HTMLUListElement>(null);
  useLayoutEffect(() => {
    if (reducedMotion() || !list.current) return;
    gsap.from(list.current.children, { y: 24, opacity: 0, stagger: 0.07, duration: 0.35, ease: 'power2.out', clearProps: 'all' });
  }, []);
  const allRejected = config.jobs.filter((j) => j.id !== config.targetId).every((j) => rejected.includes(j.id));
  return (
    <div class="js__page">
      <div class="js__search" role="search">
        <span class="js__searchLabel">{c.searchLabel}</span>
        <span class="js__query">{config.query}</span>
      </div>
      <p class="js__count">{c.count(config.jobs.length)}</p>
      {allRejected && <p class="scribble js__nudge">{c.allRejected}</p>}
      <ul class="js__list" ref={list}>
        {config.jobs.map((j) => {
          const isTarget = j.id === config.targetId;
          const isRejected = rejected.includes(j.id);
          return (
            <li key={j.id}>
              <button type="button" class={`js__card${isTarget && showBadge ? ' js__card--hint' : ''}`} onClick={() => onOpen(j.id)}>
                <Logo job={j} />
                <span class="js__cardBody">
                  {isTarget && showBadge && <span class="js__badge">{c.badge}</span>}
                  <span class="js__title">{j.title}</span>
                  <span class="js__company">{j.company}</span>
                  <span class="js__meta">{j.location}</span>
                  <span class="js__meta">{c.salary}</span>
                  <span class="js__posted">{isRejected ? c.rejectStatus : c.posted}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Detail({ job, copy: c, onBack, onApply }: { job: Job; copy: JobStreetConfig['copy']; onBack: () => void; onApply: () => void }) {
  return (
    <div class="js__page js__page--detail">
      <button type="button" class="js__back" onClick={onBack}>
        {c.back}
      </button>
      <div class="js__head">
        <Logo job={job} />
        <div>
          <h1 class="js__h1">{job.title}</h1>
          <p class="js__company">{job.company}</p>
          <p class="js__meta">{job.location}</p>
        </div>
      </div>
      {job.sections.map((s) => (
        <section class="js__section" key={s.heading}>
          <h2 class="js__h2">{s.heading}</h2>
          {s.text && <p>{s.text}</p>}
          {s.items && (
            <ul class="js__bullets">
              {s.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <div class="js__applyBar">
        <Button3D block onClick={onApply}>
          {c.apply}
        </Button3D>
      </div>
    </div>
  );
}

function Applying({ steps, target }: { steps: string[]; target: boolean }) {
  const [i, setI] = useState(0);
  const bar = useRef<HTMLDivElement>(null);
  const total = target ? 2400 : 1500;
  const shown = target ? steps : steps.slice(0, 2);
  useEffect(() => {
    const per = total / shown.length;
    const timers = shown.map((_, n) => setTimeout(() => setI(n), n * per));
    gsap.fromTo(bar.current, { scaleX: 0 }, { scaleX: 1, duration: total / 1000, ease: 'power1.inOut' });
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <div class="js__page js__applying" aria-live="polite">
      <p class="js__applyingText">{shown[i]}</p>
      <div class="js__progress">
        <div class="js__progressBar" ref={bar} />
      </div>
    </div>
  );
}

function Rejected({ job, again, copy: c, onBack }: { job: Job; again: boolean; copy: JobStreetConfig['copy']; onBack: () => void }) {
  return (
    <div class="js__page">
      <article class="letter">
        <div class="letter__stamp">
          <Stamp text={c.rejectStatus} tone="grey" rotate={-6} size="m" />
        </div>
        <p class="letter__from">{job.company}</p>
        <p>{c.greeting}</p>
        <p>{again ? c.rejectAgain : job.rejection}</p>
        <p class="letter__sign">{c.rejectSign(job.company)}</p>
      </article>
      <Button3D variant="secondary" block onClick={onBack}>
        {c.rejectCta}
      </Button3D>
    </div>
  );
}

function Hired({ copy: c, onDone }: { copy: JobStreetConfig['copy']; onDone: () => void }) {
  useEffect(() => {
    sfx.success();
    const t1 = setTimeout(() => {
      celebrate();
      sfx.applause();
    }, 350);
    const t2 = setTimeout(onDone, 4200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);
  return (
    <div class="js__page js__hired">
      <Stamp text={c.hiredStamp} tone="green" rotate={-10} size="xl" />
      <h1 class="js__hiredTitle">{c.hiredTitle}</h1>
      <p class="js__company">{c.hiredSub}</p>
    </div>
  );
}
