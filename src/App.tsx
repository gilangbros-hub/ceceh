import { useEffect, useState } from 'preact/hooks';
import { phases } from './phases/registry';
import { loadSlot, saveSlot } from './core/storage';
import { unlock } from './core/audio';
import { armGuard } from './core/backGuard';
import { Toaster } from './ui/toast';

interface AppSlot {
  current: string;
}

export function App() {
  const [current, setCurrent] = useState(() => {
    const saved = loadSlot<AppSlot>('app')?.current;
    return phases.some((p) => p.id === saved) ? saved! : phases[0].id;
  });
  const [initial] = useState(current);
  const [resumed] = useState(() => loadSlot(current) !== undefined);

  // Any first touch unlocks audio (needed when resuming past the welcome button) and arms the back guard.
  useEffect(() => {
    const first = () => {
      unlock();
      armGuard();
    };
    window.addEventListener('pointerdown', first, { capture: true });
    return () => window.removeEventListener('pointerdown', first, { capture: true });
  }, []);

  const index = phases.findIndex((p) => p.id === current);
  const Phase = phases[index].Component;

  const advance = () => {
    const next = phases[index + 1];
    if (!next) return;
    saveSlot<AppSlot>('app', { current: next.id });
    setCurrent(next.id);
  };

  return (
    <>
      <Phase key={current} onComplete={advance} resumed={resumed && current === initial} />
      <Toaster />
    </>
  );
}
