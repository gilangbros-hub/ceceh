import { useEffect, useRef, useState } from 'preact/hooks';
import type { PhaseModule, PhaseProps } from '../types';
import { loadSlot, saveSlot } from '../../core/storage';
import { useBackHandler } from '../../core/backGuard';
import { getAge } from '../../core/age';
import { toast } from '../../ui/toast';
import { JobStreet } from '../../components/jobstreet/JobStreet';
import { Hud } from '../../components/career/Hud';
import { LevelUp } from '../../components/career/LevelUp';
import { ChapterShell } from '../../components/career/ChapterShell';
import { careerCopy, levelUpBonus } from '../../components/career/copy';
import { computeStats, loadCareer, record, saveCareer, subsidised, type CareerSlot, type LedgerEntry } from '../../components/career/ledger';
import { dateLabel, planSteps, type Step, type TimelineEntry } from '../../components/career/timeline';
import { timeline, START_AGE, START, END, CHAPTER_N, HONEYMOON } from './timeline';
import { copy, rewards, type ChapterId } from './copy';
import { jobstreet2024, jobstreet2025 } from './jobs';
import { inWheelchair, relationship } from './status';
import { Welcome, Bridge, Resign } from './Screens';
import { Rapor } from './Rapor';
import { Ch1Bakso } from './chapters/Ch1Bakso';
import { Ch2Bogor } from './chapters/Ch2Bogor';
import { Ch3Pestapora } from './chapters/Ch3Pestapora';
import { Ch4Ortu } from './chapters/Ch4Ortu';
import { Ch5Lamaran } from './chapters/Ch5Lamaran';
import { Ch7Trotoar } from './chapters/Ch7Trotoar';
import { Ch8Penghulu } from './chapters/Ch8Penghulu';
import { Ch9Nikah } from './chapters/Ch9Nikah';
import { Ch10Honeymoon } from './chapters/Ch10Honeymoon';
import { Ch11BNI, type Weather } from './chapters/Ch11BNI';

const SLOT = 'p4';
const PREFIX = 'p4.';

/** Safe points inside the longer chapters (docs/phase-4/02-state-machine.md, "Slot p4"). */
interface Progress {
  ch5?: 'tray' | 'ceremony';
  ch7?: { ate?: boolean; fallen?: boolean };
  ch8?: 'evidence' | 'form';
  ch10?: string[];
  ch11?: { bni?: boolean; ceremony?: boolean; stage?: number; weather?: Weather };
}

interface Saved {
  step: string;
  fails: Record<string, number>;
  progress: Progress;
}

const steps: Step[] = planSteps(timeline, START_AGE);
const order = ['jobstreet', ...steps.map((s) => s.id), 'rapor'];

const rollWeather = (): Weather => {
  const forced = new URLSearchParams(location.search).get('weather');
  if (forced === 'hujan') return 'rain';
  if (forced === 'panas') return 'hot';
  return Math.random() < 0.5 ? 'rain' : 'hot';
};

function hydrate(raw: Partial<Saved> | undefined): Saved {
  return {
    step: raw?.step && order.includes(raw.step) ? raw.step : 'jobstreet',
    fails: raw?.fails ?? {},
    progress: raw?.progress ?? {},
  };
}

/** Back on screens outside a mini-game: stay put. The chapter shell overrides this while mounted. */
function SilentBack() {
  useBackHandler(() => {});
  return null;
}

function Phase4({ onComplete, resumed }: PhaseProps) {
  const [saved, setSaved] = useState<Saved>(() => hydrate(loadSlot<Partial<Saved>>(SLOT)));
  const [career, setCareer] = useState<CareerSlot>(loadCareer);
  const [playing, setPlaying] = useState(false);
  const [hired, setHired] = useState(false);
  // Ch11 opener, memory only: resign email → JobStreet → welcome. Refresh starts it over until bni is saved.
  const [bniStep, setBniStep] = useState<'resign' | 'jobs' | 'welcome'>('resign');
  const [honeyDate, setHoneyDate] = useState(HONEYMOON.sg);
  const savedRef = useRef(saved);
  const careerRef = useRef(career);

  const update = (patch: Partial<Saved>) => {
    const next = { ...savedRef.current, ...patch };
    savedRef.current = next;
    saveSlot(SLOT, next);
    setSaved(next);
  };
  const setProgress = (patch: Progress) => update({ progress: { ...savedRef.current.progress, ...patch } });

  const earn = (entry: LedgerEntry) => {
    const next = { ledger: record(careerRef.current.ledger, entry) };
    if (next.ledger === careerRef.current.ledger) return;
    careerRef.current = next;
    saveCareer(next);
    setCareer(next);
  };

  const advance = () => {
    const i = order.indexOf(savedRef.current.step);
    const done = savedRef.current.step as ChapterId;
    const progress = { ...savedRef.current.progress };
    // a won chapter's safe points are no longer needed
    if (done in progress && done !== 'ch11') delete progress[done as keyof Progress];
    update({ step: order[i + 1] ?? 'rapor', progress });
    window.scrollTo(0, 0);
  };

  const step = steps.find((s) => s.id === saved.step);

  useEffect(() => {
    if (!resumed || saved.step === 'jobstreet' || saved.step === 'rapor') return;
    if (step?.kind === 'levelUp') toast(careerCopy.resume.levelUp);
    else if (step) toast(careerCopy.resume.chapter(CHAPTER_N[step.id]));
  }, []);

  // Ch11 weather is rolled once per attempt and kept across a refresh.
  useEffect(() => {
    if (saved.step === 'ch11' && !saved.progress.ch11?.weather) setProgress({ ch11: { ...saved.progress.ch11, weather: rollWeather() } });
  }, [saved.step]);

  if (saved.step === 'jobstreet' && !hired) {
    return (
      <JobStreet
        config={jobstreet2024}
        rejected={[]}
        onReject={() => {}}
        onHired={() => {
          setHired(true);
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  const p11 = saved.progress.ch11 ?? {};
  if (saved.step === 'ch11' && !p11.bni && bniStep === 'jobs') {
    return (
      <JobStreet
        config={jobstreet2025}
        rejected={[]}
        onReject={() => {}}
        onHired={() => {
          setBniStep('welcome');
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  const atBni = saved.step === 'rapor' || (saved.step === 'ch11' && (p11.bni || bniStep === 'welcome'));
  const office = atBni ? copy.bni : copy.kreditplus;
  const entry: TimelineEntry =
    saved.step === 'rapor' ? END : saved.step === 'jobstreet' ? START : saved.step === 'ch10' ? { id: 'ch10', date: honeyDate, precision: 'day' } : step?.entry ?? timeline[0];
  const age = getAge(entry.date);
  const stats = computeStats(career.ledger);
  const badges = career.ledger.filter((e) => e.badge && e.id.startsWith(PREFIX));
  const wheel = inWheelchair(career.ledger) || (saved.step === 'ch7' && !!saved.progress.ch7?.fallen);

  const hud = (
    <Hud
      company={office.company}
      role={office.role}
      age={age}
      date={dateLabel(entry)}
      stats={stats}
      compact={playing}
      badges={badges.length}
      subsidised={subsidised(career.ledger)}
      intro={saved.step === 'jobstreet' || bniStep === 'welcome'}
      relationship={copy.rel[relationship(career.ledger)]}
      wheelchair={wheel}
    />
  );

  if (saved.step === 'jobstreet') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Welcome c={copy.welcome} onStart={advance} />
      </main>
    );
  }

  if (saved.step === 'rapor') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Rapor badges={badges} stats={stats} onOpen={onComplete} />
      </main>
    );
  }

  if (step?.kind === 'levelUp') {
    const bonus = levelUpBonus[step.age];
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <LevelUp
          age={step.age}
          bonus={bonus?.text ?? ''}
          cencih={bonus?.cencih}
          onReward={() => earn({ id: step.id, set: bonus?.set, deltas: bonus?.deltas })}
          onDone={advance}
        />
      </main>
    );
  }

  const id = step!.id as ChapterId;

  if (id === 'ch7' && !saved.progress.ch7?.ate) {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Bridge
          date={dateLabel(entry)}
          age={age}
          onFull={() => earn({ id: 'p4.ch6', set: { full: 100 } })}
          onDone={() => setProgress({ ch7: { ...saved.progress.ch7, ate: true } })}
        />
      </main>
    );
  }

  if (id === 'ch11' && !p11.bni) {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {bniStep === 'welcome' && hud}
        {bniStep === 'resign' ? (
          <Resign onDone={() => setBniStep('jobs')} />
        ) : (
          <Welcome
            c={copy.bniWelcome}
            onStart={() => {
              setProgress({ ch11: { ...savedRef.current.progress.ch11, bni: true } });
              setBniStep('resign');
            }}
          />
        )}
      </main>
    );
  }

  const ch = copy[id];
  const fails = saved.fails[id] ?? 0;
  const doneEntry = career.ledger.find((e) => e.id === PREFIX + id);
  const r = rewards[id] as { deltas?: LedgerEntry['deltas']; set?: LedgerEntry['set'] };
  const record4 = (assisted: boolean) => earn({ id: PREFIX + id, deltas: r.deltas, set: r.set, badge: ch.result.badge, assisted });

  let loseText = 'lose' in ch && typeof ch.lose === 'string' ? ch.lose : '';
  let hint = 'hint' in ch && typeof ch.hint === 'string' ? ch.hint : undefined;
  if (id === 'ch11') {
    loseText = p11.ceremony ? copy.ch11.lose((p11.stage ?? 0) + 1) : copy.ch11.c.lose;
    hint = p11.ceremony ? copy.ch11.hints[p11.stage ?? 0] : copy.ch11.c.hint;
  }

  return (
    <main class="desk desk--game">
      <SilentBack />
      {hud}
      <ChapterShell
        key={id}
        n={CHAPTER_N[id]}
        name={ch.name}
        date={dateLabel(id === 'ch10' ? timeline.find((e) => e.id === 'ch10')! : entry)}
        age={age}
        howto={ch.howto}
        hint={hint}
        openingSeen
        onOpeningSeen={() => {}}
        canLose={!['ch2', 'ch9', 'ch10'].includes(id)}
        pausable={!['ch2', 'ch9', 'ch10'].includes(id)}
        loseText={loseText}
        fails={fails}
        onFail={() => update({ fails: { ...savedRef.current.fails, [id]: (savedRef.current.fails[id] ?? 0) + 1 } })}
        result={ch.result}
        onResult={record4}
        onNext={advance}
        onPlaying={(on) => {
          setPlaying(on);
          // Ch8 starts on foot: the wheelchair badge comes off here.
          if (on && id === 'ch8' && !careerRef.current.ledger.some((e) => e.id === 'p4.walk')) {
            earn({ id: 'p4.walk' });
            toast(copy.walk);
          }
        }}
        done={doneEntry ? { assisted: !!doneEntry.assisted } : undefined}
        game={(g) => {
          switch (id) {
            case 'ch1':
              return <Ch1Bakso {...g} />;
            case 'ch2':
              return <Ch2Bogor {...g} />;
            case 'ch3':
              return <Ch3Pestapora {...g} onUnlock={() => record4(false)} />;
            case 'ch4':
              return <Ch4Ortu {...g} />;
            case 'ch5':
              return <Ch5Lamaran {...g} start={saved.progress.ch5 ?? 'tray'} onCheckpoint={(s) => setProgress({ ch5: s })} />;
            case 'ch7':
              return <Ch7Trotoar {...g} fallen={!!saved.progress.ch7?.fallen} onFallen={() => setProgress({ ch7: { ...savedRef.current.progress.ch7, fallen: true } })} />;
            case 'ch8':
              return <Ch8Penghulu {...g} start={saved.progress.ch8 ?? 'evidence'} onCheckpoint={(s) => setProgress({ ch8: s })} />;
            case 'ch9':
              return <Ch9Nikah {...g} />;
            case 'ch10':
              return <Ch10Honeymoon {...g} opened={saved.progress.ch10 ?? []} onOpen={(ids) => setProgress({ ch10: ids })} onDate={setHoneyDate} />;
            case 'ch11':
              return (
                <Ch11BNI
                  {...g}
                  progress={{ ceremony: !!p11.ceremony, stage: p11.stage ?? 0 }}
                  weather={p11.weather ?? 'hot'}
                  onCheckpoint={(pr) => setProgress({ ch11: { ...savedRef.current.progress.ch11, ...pr } })}
                  onStageLost={(stage) => setProgress({ ch11: { ...savedRef.current.progress.ch11, stage, weather: rollWeather() } })}
                />
              );
          }
        }}
      />
    </main>
  );
}

export const phase4: PhaseModule = { id: SLOT, Component: Phase4 };
