// Reusable JobStreet module. Phase 1 (2021, BCA Finance) and Phase 3 (BAF) pass different configs.

export interface JobSection {
  heading: string;
  items?: string[];
  text?: string;
}

export interface Job {
  id: string;
  company: string;
  title: string;
  location: string;
  /** Short brand mark shown in the logo tile. */
  mark: string;
  markColor: string;
  sections: JobSection[];
  /** Rejection letter body. Omit for the target company. */
  rejection?: string;
}

export interface JobStreetCopy {
  searchLabel: string;
  count: (n: number) => string;
  salary: string;
  posted: string;
  badge: string;
  allRejected: string;
  backToast: string;
  apply: string;
  back: string;
  applying: string[];
  rejectStatus: string;
  rejectAgain: string;
  rejectCta: string;
  rejectSign: (company: string) => string;
  greeting: string;
  hiredStamp: string;
  hiredTitle: string;
  hiredSub: string;
}

export interface JobStreetConfig {
  dateLabel: string;
  /** Header date after the target company says yes (time skip to the offer). */
  hiredDateLabel: string;
  query: string;
  jobs: Job[];
  targetId: string;
  copy: JobStreetCopy;
  /** Show the "Cocok buat kamu" badge after this many idle ms on the list. */
  badgeAfterMs: number;
}
