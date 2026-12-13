import { useEffect, useRef, useState } from 'preact/hooks';
import type { ComponentChildren } from 'preact';
import type { PhaseModule, PhaseProps } from '../types';
import { loadSlot, resetAll, saveSlot } from '../../core/storage';
import { useBackHandler } from '../../core/backGuard';
import { getAge } from '../../core/age';
import { toast } from '../../ui/toast';
import { Hud } from '../../components/career/Hud';
import { LevelUp } from '../../components/career/LevelUp';
import { ChapterShell } from '../../components/career/ChapterShell';
import { careerCopy, levelUpBonus } from '../../components/career/copy';
import { computeStats, loadCareer, record, saveCareer, subsidised, type CareerSlot, type LedgerEntry } from '../../components/career/ledger';
import { dateLabel, planSteps, type Step, type TimelineEntry } from '../../components/career/timeline';
import { timelineA, timelineB, START_AGE, SCHOOL, TODAY, CHAPTER_N } from './timeline';
import { copy, rewards, type ChapterId } from './copy';
import { parseLetter, chosenLines } from './letter';
import letterMd from './letter.md?raw';
import { music } from './music';
import { icons } from './icons';
import { HomeHub, type HubItem } from './HomeHub';
import { P50Email, Rewind, Circle, BadgeWall } from './Screens';
import { LetterReader, CandleEnding } from './Ending';
import { A1Mitsui } from './chapters/A1Mitsui';
import { A3Surprise } from './chapters/A3Surprise';
import { B1Twins } from './chapters/B1Twins';
import { B2Yearbook, type SchoolPage } from './chapters/B2Yearbook';
import { B3Unpar, type UnparPart } from './chapters/B3Unpar';
import { B5Gallery } from './chapters/B5Gallery';
import { GoMakan, Movie, Laundry, Travel } from './games/a2';
import { MazeRoute, lastLoss } from './games/MazeRoute';
import { Samyang, Jogging, Study, Bike } from './games/b4';

const SLOT = 'p5';
const PREFIX = 'p5.';

/** Safe points (docs/phase-5/02-state-machine.md, "Slot p5"). */
interface Progress {
  a1?: 'wa' | 'commute';
  a2Done?: string[];
  a3?: 'hide' | 'map';
  b2Page?: SchoolPage;
  b3?: UnparPart;
  b4Done?: string[];
  c2Line?: number;
}

export interface Saved {
  step: string;
  fails: Record<string, number>;
  progress: Progress;
}

const stepsA: Step[] = planSteps(timelineA, START_AGE);
export const order = [...stepsA.map((s) => s.id), 'rewind', 'b1', 'b2', 'b3', 'b4', 'b5', 'circle', 'c1', 'c2', 'c3'];
const B_STEPS = ['b1', 'b2', 'b3', 'b4', 'b5', 'circle'];
const LINES = chosenLines(parseLetter(letterMd));

export function hydrate(raw: Partial<Saved> | undefined): Saved {
  return {
    step: raw?.step && order.includes(raw.step) ? raw.step : order[0],
    fails: raw?.fails && typeof raw.fails === 'object' ? raw.fails : {},
    progress: raw?.progress && typeof raw.progress === 'object' ? raw.progress : {},
  };
}

const A2_ITEMS: HubItem[] = [
  { id: 'gofood', label: copy.a2.apps.gofood, icon: icons.gofood, howto: copy.gofood.howto, Game: GoMakan, lose: copy.gofood.lose, hint: copy.gofood.hint },
  { id: 'movie', label: copy.a2.apps.movie, icon: icons.movie, howto: copy.movie.howto, Game: Movie },
  { id: 'laundry', label: copy.a2.apps.laundry, icon: icons.laundry, howto: copy.laundry.howto, Game: Laundry, lose: copy.laundry.lose, hint: copy.laundry.hint },
  { id: 'maze', label: copy.a2.apps.maze, icon: icons.maze, howto: copy.maze.howto, Game: MazeRoute, lose: lastLoss, hint: copy.maze.hint },
  { id: 'travel', label: copy.a2.apps.travel, icon: icons.travel, howto: copy.travel.howto, Game: Travel },
];

const B4_ITEMS: HubItem[] = [
  { id: 'samyang', label: copy.b4.apps.samyang, icon: icons.samyang, howto: copy.samyang.howto, Game: Samyang, lose: copy.samyang.lose, hint: copy.samyang.hint },
  { id: 'jogging', label: copy.b4.apps.jogging, icon: icons.jogging, howto: copy.jogging.howto, Game: Jogging, lose: copy.jogging.lose, hint: copy.jogging.hint },
  { id: 'study', label: copy.b4.apps.study, icon: icons.study, howto: copy.study.howto, Game: Study },
  { id: 'bike', label: copy.b4.apps.bike, icon: icons.bike, howto: copy.bike.howto, Game: Bike },
];

function SilentBack() {
  useBackHandler(() => {});
  return null;
}

function Phase5({ resumed }: PhaseProps) {
  const [saved, setSaved] = useState<Saved>(() => hydrate(loadSlot<Partial<Saved>>(SLOT)));
  const [career, setCareer] = useState<CareerSlot>(loadCareer);
  const [playing, setPlaying] = useState(false);
  const [rwAge, setRwAge] = useState(getAge(timelineA[timelineA.length - 1].date));
  const [today, setToday] = useState(false);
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
    update({ step: order[i + 1] ?? 'c3' });
    window.scrollTo(0, 0);
  };

  const fail = (key: string) => update({ fails: { ...savedRef.current.fails, [key]: (savedRef.current.fails[key] ?? 0) + 1 } });
  const doneIn = (key: 'a2Done' | 'b4Done') => (id: string) => {
    const have = savedRef.current.progress[key] ?? [];
    if (!have.includes(id)) setProgress({ [key]: [...have, id] });
  };

  const stepA = stepsA.find((s) => s.id === saved.step);
  const id = saved.step;

  useEffect(() => {
    if (!resumed) return;
    if (stepA?.kind === 'levelUp') toast(careerCopy.resume.levelUp);
    else if (CHAPTER_N[id]) toast(careerCopy.resume.chapter(CHAPTER_N[id]));
  }, []);

  // Background music per act. Re-tried on every tap because iOS only plays after a gesture.
  useEffect(() => {
    const want = B_STEPS.includes(id) && id !== 'circle' ? 'warm' : id === 'c1' || id === 'c2' ? 'piano' : undefined;
    if (!want) return;
    music(want);
    if (id === 'c2') return;
    const f = () => music(want);
    window.addEventListener('pointerdown', f);
    return () => window.removeEventListener('pointerdown', f);
  }, [id]);

  const restart = () => {
    music(null);
    resetAll();
    location.replace(location.pathname);
  };

  // ---------- Babak C: no HUD ----------
  if (id === 'c1') {
    const badges: LedgerEntry[] = [{ id: 'p1', badge: copy.c1.phase1Badge }, ...career.ledger.filter((e) => e.badge)];
    return (
      <main class="desk desk--game p5--mellow">
        <SilentBack />
        <BadgeWall badges={badges} onDone={advance} />
      </main>
    );
  }
  if (id === 'c2') {
    return (
      <main class="desk desk--game p5--mellow p5--letter">
        <SilentBack />
        <LetterReader lines={LINES} start={saved.progress.c2Line ?? 1} onLine={(n) => setProgress({ c2Line: n })} onDone={advance} />
      </main>
    );
  }
  if (id === 'c3') {
    return (
      <main class="desk desk--game p5--mellow p5--night">
        <SilentBack />
        <CandleEnding onRestart={restart} />
      </main>
    );
  }

  // ---------- HUD for A and B ----------
  const p = saved.progress;
  const stats = computeStats(career.ledger);
  const badgeCount = career.ledger.filter((e) => e.badge && e.id.startsWith(PREFIX)).length;
  const atMitsui = id === 'a2' || id === 'a3' || id === 'rewind' || (id === 'a1' && p.a1 === 'commute');
  let office = atMitsui ? copy.mitsui : copy.bni;
  let entry: TimelineEntry = stepA?.entry ?? timelineB.find((e) => e.id === id) ?? timelineA[0];
  let flashback = B_STEPS.includes(id);
  let age = getAge(entry.date);
  let date = dateLabel(entry);

  if (id === 'rewind') {
    age = rwAge;
    flashback = rwAge < 27;
    date = rwAge >= 27 ? date : String(1999 + rwAge);
    if (flashback) office = copy.hudB.b1;
  } else if (id === 'b2') {
    const page = p.b2Page ?? 'sd';
    entry = SCHOOL[page];
    office = copy.hudB[page];
    age = getAge(entry.date);
    date = dateLabel(entry);
  } else if (id === 'circle' && today) {
    flashback = false;
    office = copy.mitsui;
    age = getAge(TODAY.date);
    date = dateLabel(TODAY);
  } else if (flashback) {
    office = copy.hudB[id as keyof typeof copy.hudB];
  }

  const theme = id === 'circle' && today ? ' p5--mellow' : flashback ? ' p5--vintage' : '';
  const hud = (
    <Hud
      company={office.company}
      role={office.role}
      age={age}
      date={date}
      stats={stats}
      compact={playing}
      badges={badgeCount}
      subsidised={flashback ? [] : subsidised(career.ledger)}
      relationship={flashback || (id === 'circle' && today) ? undefined : copy.married}
      hideBars={flashback || id === 'circle'}
    />
  );
  const frame = (body: ComponentChildren) => (
    <main class={`desk desk--game${theme}`}>
      <SilentBack />
      {hud}
      {body}
    </main>
  );

  if (id === 'p5_0') return frame(<P50Email onDone={advance} />);
  if (id === 'rewind') return frame(<Rewind from={rwAge} onAge={setRwAge} onDone={advance} />);
  if (id === 'circle') return frame(<Circle onToday={() => setToday(true)} onDone={advance} />);

  if (stepA?.kind === 'levelUp') {
    const bonus = levelUpBonus[stepA.age];
    return frame(
      <LevelUp
        age={stepA.age}
        bonus={bonus?.text ?? ''}
        cencih={bonus?.cencih}
        onReward={() => earn({ id: stepA.id, set: bonus?.set, deltas: bonus?.deltas })}
        onDone={advance}
      />,
    );
  }

  const ch = id as ChapterId;
  const c = copy[ch];
  const fails = saved.fails[ch] ?? 0;
  const doneEntry = career.ledger.find((e) => e.id === PREFIX + ch);
  const reward = (assisted: boolean) => earn({ id: PREFIX + ch, deltas: rewards[ch].deltas, badge: c.result.badge, assisted });
  const loses = ch === 'a3' || ch === 'b1';

  return frame(
    <ChapterShell
      key={ch}
      n={CHAPTER_N[ch]}
      name={c.name}
      date={date}
      age={age}
      howto={c.howto}
      hint={'hint' in c ? c.hint : undefined}
      openingSeen
      onOpeningSeen={() => {}}
      canLose={loses}
      pausable={loses}
      loseText={'lose' in c ? c.lose : ''}
      fails={fails}
      onFail={() => fail(ch)}
      result={c.result}
      onResult={reward}
      onNext={advance}
      onPlaying={setPlaying}
      done={doneEntry ? { assisted: !!doneEntry.assisted } : undefined}
      game={(g) => {
        switch (ch) {
          case 'a1':
            return <A1Mitsui {...g} start={p.a1 ?? 'wa'} onAccept={() => setProgress({ a1: 'commute' })} />;
          case 'a2':
            return (
              <HomeHub
                skin="phone"
                title={copy.a2.wallpaper}
                sub={`${copy.a2.intro} ${copy.a2.sub}`}
                items={A2_ITEMS}
                done={p.a2Done ?? []}
                fails={saved.fails}
                prefix="a2."
                onFail={fail}
                onDone={doneIn('a2Done')}
                onFinish={g.onWin}
              />
            );
          case 'a3':
            return <A3Surprise {...g} start={p.a3 ?? 'hide'} onCheckpoint={() => setProgress({ a3: 'map' })} />;
          case 'b1':
            return <B1Twins {...g} />;
          case 'b2':
            return <B2Yearbook {...g} start={p.b2Page ?? 'sd'} onPage={(page) => setProgress({ b2Page: page })} />;
          case 'b3':
            return <B3Unpar {...g} start={p.b3 ?? 'friends'} onCheckpoint={(part) => setProgress({ b3: part })} />;
          case 'b4':
            return (
              <HomeHub
                skin="room"
                title={copy.b4.name}
                sub={copy.b4.intro}
                items={B4_ITEMS}
                done={p.b4Done ?? []}
                fails={saved.fails}
                prefix="b4."
                onFail={fail}
                onDone={doneIn('b4Done')}
                onFinish={g.onWin}
              />
            );
          case 'b5':
            return <B5Gallery {...g} />;
        }
      }}
    />,
  );
}

export const phase5: PhaseModule = { id: SLOT, Component: Phase5 };
