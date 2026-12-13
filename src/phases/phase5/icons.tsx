// Hand-drawn hub icons (no brand logos, no emoji). 48×48 viewBox, palette colours.
import type { ComponentChildren } from 'preact';

const I = ({ children, bg }: { children: ComponentChildren; bg: string }) => (
  <svg viewBox="0 0 48 48" width="48" height="48">
    <rect width="48" height="48" rx="12" fill={bg} />
    {children}
  </svg>
);

export const icons = {
  gofood: (
    <I bg="#2E9E6B">
      <path d="M12 26h24a12 12 0 0 1-24 0z" fill="#fff" />
      <path d="M16 22c2-6 6-6 8-2 2-4 6-4 8 2" fill="none" stroke="#FFC53D" stroke-width="3" stroke-linecap="round" />
    </I>
  ),
  movie: (
    <I bg="#1B2A4A">
      <rect x="10" y="14" width="28" height="18" rx="2" fill="#4A3B9C" />
      <path d="M21 19v8l7-4z" fill="#FFC53D" />
      <path d="M18 36h12" stroke="#fff" stroke-width="3" stroke-linecap="round" />
    </I>
  ),
  laundry: (
    <I bg="#4A3B9C">
      <rect x="12" y="10" width="24" height="28" rx="3" fill="#fff" />
      <circle cx="24" cy="26" r="8" fill="#9fd3e6" stroke="#1B2A4A" stroke-width="2" />
      <circle cx="17" cy="14" r="1.6" fill="#D62839" />
    </I>
  ),
  maze: (
    <I bg="#FFC53D">
      <path d="M12 36V24h12V12h12" fill="none" stroke="#1B2A4A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
      <circle cx="12" cy="36" r="3.5" fill="#D62839" />
    </I>
  ),
  travel: (
    <I bg="#D62839">
      <path d="M24 10a9 9 0 0 1 9 9c0 7-9 18-9 18s-9-11-9-18a9 9 0 0 1 9-9z" fill="#fff" />
      <circle cx="24" cy="19" r="3.5" fill="#D62839" />
    </I>
  ),
  samyang: (
    <I bg="#D62839">
      <path d="M10 24h28a14 14 0 0 1-28 0z" fill="#1B2A4A" />
      <path d="M16 22c0-4 4-4 4-8M24 22c0-4 4-4 4-8" fill="none" stroke="#FFC53D" stroke-width="2.4" stroke-linecap="round" />
    </I>
  ),
  jogging: (
    <I bg="#2E9E6B">
      <circle cx="27" cy="12" r="4" fill="#fff" />
      <path d="M26 18l-4 9 6 4-3 8M22 27l-7 2M27 20l6 5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
    </I>
  ),
  study: (
    <I bg="#4A3B9C">
      <path d="M10 34h28" stroke="#fff" stroke-width="3" stroke-linecap="round" />
      <path d="M30 34V18l-6-6" fill="none" stroke="#FFC53D" stroke-width="3" stroke-linecap="round" />
      <path d="M18 12l8-2 2 6z" fill="#FFC53D" />
      <rect x="12" y="26" width="12" height="8" fill="#fff" />
    </I>
  ),
  bike: (
    <I bg="#FFC53D">
      <circle cx="14" cy="30" r="7" fill="none" stroke="#1B2A4A" stroke-width="3" />
      <circle cx="34" cy="30" r="7" fill="none" stroke="#1B2A4A" stroke-width="3" />
      <path d="M14 30l7-12h9l4 12M21 18l5 12" fill="none" stroke="#1B2A4A" stroke-width="3" stroke-linejoin="round" />
    </I>
  ),
};
