import type { PhaseModule } from '../types';
import { useBackHandler } from '../../core/backGuard';

// Placeholder until the real Phase 2 exists. Keeps the story voice instead of a blank page.
function Phase2Placeholder() {
  useBackHandler(() => {});
  return (
    <main class="desk">
      <section class="paper paper--center">
        <div class="access-card" aria-hidden="true">
          <div class="access-card__photo" />
          <div class="access-card__lines">
            <span />
            <span />
          </div>
          <div class="access-card__printing" />
        </div>
        <p class="scribble scribble--l">Kartu akses kamu lagi dicetak HRD. Balik lagi nanti ya, Ceh.</p>
      </section>
    </main>
  );
}

export const phase2: PhaseModule = { id: 'p2', Component: Phase2Placeholder };
