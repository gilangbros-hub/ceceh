import type { PhaseModule } from '../types';
import { useBackHandler } from '../../core/backGuard';

// Placeholder until the real Phase 3 (BAF) exists.
function Phase3Placeholder() {
  useBackHandler(() => {});
  return (
    <main class="desk desk--center">
      <section class="paper paper--center">
        <p class="scribble scribble--l">Lowongannya lagi ditulis HRD. Balik lagi nanti ya, Ceh.</p>
      </section>
    </main>
  );
}

export const phase3: PhaseModule = { id: 'p3', Component: Phase3Placeholder };
