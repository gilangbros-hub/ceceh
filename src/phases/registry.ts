import type { PhaseModule } from './types';
import { phase1 } from './phase1';
import { phase2 } from './phase2';
import { phase3 } from './phase3';
import { phase4 } from './phase4';
import { phase5 } from './phase5';

// Order is the story order. Adding a phase = new folder + one line here.
export const phases: PhaseModule[] = [phase1, phase2, phase3, phase4, phase5];
