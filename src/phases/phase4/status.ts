import type { LedgerEntry } from '../../components/career/ledger';

// Relationship status and the wheelchair badge are derived from the ledger, never stored,
// so a refresh can't leave either one stuck (docs/phase-4/02-state-machine.md, "Status turunan").

export type Rel = 'dating' | 'proposed' | 'engaged' | 'married';

const has = (ledger: LedgerEntry[], id: string) => ledger.some((e) => e.id === id);

export function relationship(ledger: LedgerEntry[]): Rel {
  if (has(ledger, 'p4.ch9')) return 'married';
  if (has(ledger, 'p4.ch5')) return 'engaged';
  if (has(ledger, 'p4.ch2')) return 'proposed';
  return 'dating';
}

/** On from the end of Ch7 until Ch8 starts (p4.walk). */
export function inWheelchair(ledger: LedgerEntry[]): boolean {
  return has(ledger, 'p4.ch7') && !has(ledger, 'p4.walk');
}
