import type { PhaseModule } from '../types';
import { useBackHandler } from '../../core/backGuard';

// Placeholder until the real Phase 5 (Mitsui Leasing, 28th birthday) exists.
function Phase5Placeholder() {
  useBackHandler(() => {});
  return (
    <main class="desk desk--center">
      <section class="paper paper--center">
        <p class="scribble scribble--l">Jadwal interview Mitsui-nya lagi diatur HRD. Balik lagi nanti ya, Ceh.</p>
      </section>
    </main>
  );
}

export const phase5: PhaseModule = { id: 'p5', Component: Phase5Placeholder };
