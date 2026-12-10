import { useEffect, useRef, useState } from 'preact/hooks';
import type { PhaseModule, PhaseProps } from '../types';
import { loadSlot, saveSlot } from '../../core/storage';
import { useBackHandler } from '../../core/backGuard';
import { getAge } from '../../core/age';
import { toast } from '../../ui/toast';
import { Hud } from '../../components/career/Hud';
import { LevelUp } from '../../components/career/LevelUp';
import { ChapterShell } from '../../components/career/ChapterShell';
import { careerCopy, levelUpBonus } from '../../components/career/copy';
import { computeStats, loadCareer, record, saveCareer, subsidised, type CareerSlot, type LedgerEntry } from '../../components/career/ledger';
import { dateLabel, planSteps, type Step, type TimelineEntry } from '../../components/career/timeline';
import { timeline, START_AGE, END } from './timeline';
import { copy, rewards } from './copy';
import { Intro } from './Intro';
import { Rapor } from './Rapor';
import { Ch1Opening, Ch1Wejangan } from './chapters/Ch1Wejangan';
import { Ch2Gisong } from './chapters/Ch2Gisong';
import { Ch3MieAyam } from './chapters/Ch3MieAyam';
import { Ch4Kost } from './chapters/Ch4Kost';
import { Ch5Badminton } from './chapters/Ch5Badminton';

const SLOT = 'p2';
const ROLE = 'Risk Management Officer';
const PREFIX = 'p2.';

interface Saved {
  step: string;
  fails: Record<string, number>;
  openingSeen: Record<string, boolean>;
  kostPin: number;
}

const steps: Step[] = planSteps(timeline, START_AGE);
const order = ['intro', ...steps.map((s) => s.id), 'rapor'];
const chapterIds = timeline.map((e) => e.id);

function hydrate(raw: Partial<Saved> | undefined): Saved {
  return {
    step: raw?.step && order.includes(raw.step) ? raw.step : 'intro',
    fails: raw?.fails ?? {},
    openingSeen: raw?.openingSeen ?? {},
    kostPin: typeof raw?.kostPin === 'number' ? raw.kostPin : 0,
  };
}

/** Back on screens outside a mini-game: stay put. The chapter shell overrides this while mounted. */
function SilentBack() {
  useBackHandler(() => {});
  return null;
}

function Phase2({ onComplete, resumed }: PhaseProps) {
  const [saved, setSaved] = useState<Saved>(() => hydrate(loadSlot<Partial<Saved>>(SLOT)));
  const [career, setCareer] = useState<CareerSlot>(loadCareer);
  const [playing, setPlaying] = useState(false);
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
    update({ step: order[i + 1] ?? 'rapor' });
    window.scrollTo(0, 0);
  };

  const step = steps.find((s) => s.id === saved.step);

  useEffect(() => {
    if (!resumed || saved.step === 'intro') return;
    if (step?.kind === 'levelUp') toast(careerCopy.resume.levelUp);
    else if (step) toast(careerCopy.resume.chapter(chapterIds.indexOf(step.id) + 1));
  }, []);

  const entry: TimelineEntry = saved.step === 'rapor' ? END : step?.entry ?? timeline[0];
  const age = getAge(entry.date);
  const stats = computeStats(career.ledger);
  const badges = career.ledger.filter((e) => e.badge && e.id.startsWith(PREFIX));

  const hud = <Hud company={copy.rapor.company} role={ROLE} age={age} date={dateLabel(entry)} stats={stats} compact={playing} badges={badges.length} subsidised={subsidised(career.ledger)} intro={saved.step === 'intro'} />;

  if (saved.step === 'intro') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Intro onStart={advance} />
      </main>
    );
  }

  if (saved.step === 'rapor') {
    return (
      <main class="desk desk--game">
        <SilentBack />
        {hud}
        <Rapor ageIn={START_AGE} ageOut={getAge(END.date)} badges={badges} stats={stats} onOpen={onComplete} />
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
  const games = {
    ch1: Ch1Wejangan,
    ch2: Ch2Gisong,
    ch3: Ch3MieAyam,
    ch5: Ch5Badminton,
  };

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
        Opening={id === 'ch1' ? Ch1Opening : undefined}
        openingSeen={!!saved.openingSeen[id]}
        onOpeningSeen={() => update({ openingSeen: { ...savedRef.current.openingSeen, [id]: true } })}
        canLose={id !== 'ch4'}
        loseText={'lose' in ch ? ch.lose : ''}
        fails={fails}
        onFail={() => update({ fails: { ...savedRef.current.fails, [id]: (savedRef.current.fails[id] ?? 0) + 1 } })}
        result={ch.result}
        onResult={(assisted) => earn({ id: PREFIX + id, deltas: rewards[id], badge: ch.result.badge, assisted })}
        onNext={advance}
        onPlaying={setPlaying}
        done={doneEntry ? { assisted: !!doneEntry.assisted } : undefined}
        game={(g) => {
          if (id === 'ch4') return <Ch4Kost pin={savedRef.current.kostPin} onPin={(kostPin) => update({ kostPin })} onWin={g.onWin} />;
          const Game = games[id];
          return <Game {...g} />;
        }}
      />
    </main>
  );
}

export const phase2: PhaseModule = { id: SLOT, Component: Phase2 };
