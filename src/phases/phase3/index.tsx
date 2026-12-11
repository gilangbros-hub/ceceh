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
import { timeline, START_AGE, START, END } from './timeline';
import { copy, rewards } from './copy';
import { jobstreet2022 } from './jobs';
import { Welcome } from './Welcome';
import { NineDays, NINE_DATES } from './NineDays';
import { Register } from './Register';
import { Ch1Kamus } from './chapters/Ch1Kamus';
import { Ch2Kelas } from './chapters/Ch2Kelas';
import { Ch3Jus } from './chapters/Ch3Jus';
import { Ch4Lembur } from './chapters/Ch4Lembur';
import { Ch5Chat } from './chapters/Ch5Chat';

const SLOT = 'p3';
const PREFIX = 'p3.';
const NINE = 'nineDays';

interface Saved {
  step: string;
  fails: Record<string, number>;
}

const steps: Step[] = planSteps(timeline, START_AGE);
const order = ['jobstreet', ...steps.map((s) => s.id), 'register'];
const chapterIds = timeline.map((e) => e.id).filter((id) => id !== NINE);

function hydrate(raw: Partial<Saved> | undefined): Saved {
  return {
    step: raw?.step && order.includes(raw.step) ? raw.step : 'jobstreet',
    fails: raw?.fails ?? {},
  };
}

/** Back on screens outside a mini-game: stay put. The chapter shell overrides this while mounted. */
function SilentBack() {
  useBackHandler(() => {});
  return null;
}

function Phase3({ onComplete, resumed }: PhaseProps) {
  const [saved, setSaved] = useState<Saved>(() => hydrate(loadSlot<Partial<Saved>>(SLOT)));
  const [career, setCareer] = useState<CareerSlot>(loadCareer);
  const [playing, setPlaying] = useState(false);
  const [hired, setHired] = useState(false);
  const [nineDate, setNineDate] = useState(NINE_DATES.call);
  // Ch4: hour to restart from after a loss. Memory only: a refresh starts the chapter over.
  const [lemburHour, setLemburHour] = useState(18);
  const savedRef = useRef(saved);
  const careerRef = useRef(career);

  const update = (patch: Partial<Saved>) => {
    const next = { ...savedRef.current, ...patch };
    savedRef.current = next;
    saveSlot(SLOT, next);
    setSaved(next);
  };

  const earn = (entry: LedgerEntry) => {
    const next = { ledger: record(careerRef.current.ledger, entry) };
    if (next.ledger === careerRef.current.ledger) return;
    careerRef.current = next;
    saveCareer(next);
    setCareer(next);
  };

  const advance = () => {
    const i = order.indexOf(savedRef.current.step);
    update({ step: order[i + 1] ?? 'register' });
    window.scrollTo(0, 0);
  };

  const step = steps.find((s) => s.id === saved.step);

  useEffect(() => {
    if (!resumed || saved.step === 'jobstreet' || saved.step === 'register' || saved.step === NINE) return;
    if (step?.kind === 'levelUp') toast(careerCopy.resume.levelUp);
    else if (step) toast(careerCopy.resume.chapter(chapterIds.indexOf(step.id) + 1));
  }, []);

  if (saved.step === 'jobstreet' && !hired) {
    return (
      <JobStreet
        config={jobstreet2022}
        rejected={[]}
        onReject={() => {}}
        onHired={() => {
          setHired(true);
          window.scrollTo(0, 0);
        }}
      />
    );
  }

  const entry: TimelineEntry =
    saved.step === 'register' ? END : saved.step === 'jobstreet' ? START : saved.step === NINE ? { id: NINE, date: nineDate, precision: 'day' } : step?.entry ?? timeline[0];
  const age = getAge(entry.date);
  const stats = computeStats(career.ledger);
  const badges = career.ledger.filter((e) => e.badge && e.id.startsWith(PREFIX));

  const hud = (
    <Hud
      company={copy.company}
      role={copy.role}
      age={age}
      date={dateLabel(entry)}
      stats={stats}
      compact={playing}
      badges={badges.length}
      subsidised={subsidised(career.ledger)}
      intro={saved.step === 'jobstreet'}
    />
  );

  if (saved.step === 'jobstreet') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Welcome onStart={advance} />
      </main>
    );
  }

  if (saved.step === 'register') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Register date={dateLabel(END)} ageIn={START_AGE} ageNow={getAge(END.date)} badges={badges} stats={stats} onOpen={onComplete} />
      </main>
    );
  }

  if (saved.step === NINE) {
    return (
      <main class="desk desk--game">
        {hud}
        <NineDays onDate={setNineDate} onDone={advance} />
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

  const id = step!.id as keyof typeof rewards;
  const n = chapterIds.indexOf(id) + 1;
  const ch = copy[id];
  const fails = saved.fails[id] ?? 0;
  const doneEntry = career.ledger.find((e) => e.id === PREFIX + id);
  const games = { ch1: Ch1Kamus, ch2: Ch2Kelas, ch3: Ch3Jus, ch5: Ch5Chat };

  return (
    <main class="desk desk--game">
      <SilentBack />
      {hud}
      <ChapterShell
        key={id}
        n={n}
        name={ch.name}
        date={dateLabel(entry)}
        age={age}
        howto={ch.howto}
        openingSeen
        onOpeningSeen={() => {}}
        pausable={id !== 'ch5'}
        loseText={id === 'ch4' ? copy.ch4.scatter(lemburHour) : 'lose' in ch ? ch.lose : ''}
        fails={fails}
        onFail={() => update({ fails: { ...savedRef.current.fails, [id]: (savedRef.current.fails[id] ?? 0) + 1 } })}
        result={ch.result}
        onResult={(assisted) => earn({ id: PREFIX + id, deltas: rewards[id], badge: ch.result.badge, assisted })}
        onNext={advance}
        onPlaying={setPlaying}
        done={doneEntry ? { assisted: !!doneEntry.assisted } : undefined}
        game={(g) => {
          if (id === 'ch4') return <Ch4Lembur {...g} startHour={lemburHour} onCheckpoint={setLemburHour} />;
          const Game = games[id];
          return <Game {...g} />;
        }}
      />
    </main>
  );
}

export const phase3: PhaseModule = { id: SLOT, Component: Phase3 };
