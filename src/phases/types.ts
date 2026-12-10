import type { FunctionComponent } from 'preact';

export interface PhaseProps {
  /** Call when the phase's closing hook is tapped. The app moves to the next phase. */
  onComplete: () => void;
  /** True when the page loaded with saved progress for this phase. */
  resumed: boolean;
}

export interface PhaseModule {
  id: string;
  Component: FunctionComponent<PhaseProps>;
}
