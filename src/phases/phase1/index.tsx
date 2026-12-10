import { useEffect, useRef, useState } from 'preact/hooks';
import type { PhaseModule, PhaseProps } from '../types';
import { loadSlot, saveSlot } from '../../core/storage';
import { useBackHandler } from '../../core/backGuard';
import { toast } from '../../ui/toast';
import { copy } from './copy';
import { hydrate, resumeScreen, type Saved, type Screen } from './logic';
import { jobstreet2021 } from './jobs';
import { JobStreet } from '../../components/jobstreet/JobStreet';
import { Welcome } from './screens/Welcome';
import { Identity } from './screens/Identity';
import { Form } from './screens/Form';
import { Story } from './screens/Story';
import { Offer } from './screens/Offer';

const SLOT = 'p1';
let backToastIndex = 0;

/** Back during the troll part: stay put, rotate a joke. */
function TrollBack() {
  useBackHandler(() => {
    toast(copy.global.backToast[backToastIndex % copy.global.backToast.length]);
    backToastIndex += 1;
  });
  return null;
}

/** Back while animating or on the offer: stay put, say nothing. */
function SilentBack() {
  useBackHandler(() => {});
  return null;
}

function Phase1({ onComplete, resumed }: PhaseProps) {
  const [saved, setSaved] = useState<Saved>(() => hydrate(loadSlot<Partial<Saved>>(SLOT)));
  const [screen, setScreen] = useState<Screen>(() => resumeScreen(saved));
  const savedRef = useRef(saved);

  useEffect(() => {
    if (resumed && saved.milestone !== 'start') toast(copy.global.resume);
  }, []);

  const update = (patch: Partial<Saved>) => {
    const next = { ...savedRef.current, ...patch };
    savedRef.current = next;
    saveSlot(SLOT, next);
    setSaved(next);
  };

  const go = (s: Screen, milestone?: Saved['milestone']) => {
    if (milestone) update({ milestone });
    setScreen(s);
    window.scrollTo(0, 0);
  };

  switch (screen) {
    case 'welcome':
    case 'identity':
      return (
        <>
          {screen === 'identity' && <TrollBack />}
          <Welcome dimmed={screen === 'identity'} onThanks={() => go('identity')} />
          {screen === 'identity' && <Identity saved={saved} update={update} onPass={() => go('form', 'form')} />}
        </>
      );
    case 'form':
      return (
        <>
          <TrollBack />
          <Form saved={saved} update={update} onDone={() => go('story', 'story')} />
        </>
      );
    case 'story':
      return (
        <>
          <SilentBack />
          <Story onDone={() => go('jobstreet', 'jobstreet')} />
        </>
      );
    case 'jobstreet':
      return (
        <JobStreet
          config={jobstreet2021}
          rejected={saved.rejected}
          onReject={(id) => !savedRef.current.rejected.includes(id) && update({ rejected: [...savedRef.current.rejected, id] })}
          onHired={() => go('offer', 'offer')}
        />
      );
    case 'offer':
      return (
        <>
          <SilentBack />
          <Offer onEnter={onComplete} />
        </>
      );
  }
}

export const phase1: PhaseModule = { id: SLOT, Component: Phase1 };
