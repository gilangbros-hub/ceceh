import type { PhaseModule } from '../types';
import { useBackHandler } from '../../core/backGuard';

// Placeholder until the real Phase 4 (Kreditplus, wedding) exists.
function Phase4Placeholder() {
  useBackHandler(() => {});
  return (
    <main class="desk desk--center">
      <section class="paper paper--center">
        <p class="scribble scribble--l">Offering letter-nya lagi diketik HRD. Balik lagi nanti ya, Ceh.</p>
      </section>
    </main>
  );
}

export const phase4: PhaseModule = { id: 'p4', Component: Phase4Placeholder };
