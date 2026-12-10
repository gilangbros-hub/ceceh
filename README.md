# Buat Ceceh

Mobile web game for Sheilla's 28th birthday (5 January 2027). Built for iPhone Safari.

## Run

```bash
npm install
npm run dev        # http://localhost:5173, also on your LAN for a phone test
npm test           # unit tests: getAge, timeline/level-ups, ledger, Phase 1 logic
npm run build      # typecheck + production build into dist/
```

Set `SITE_URL` when building for real, or WhatsApp won't show the preview image:

```bash
SITE_URL=https://your-domain.example npm run build
```

Add `?reset=1` to the URL to wipe saved progress on a device.

## Layout

```
src/
  App.tsx                     phase router: which phase is active, moves to the next on completion
  core/                       age (getAge, the only place age is computed), storage (localStorage per phase),
                              audio (Web Audio synth + iOS unlock), backGuard (back / swipe-back), motion, confetti
  ui/                         3D button, bottom sheet, stamp, full-screen alarm, toast
  components/jobstreet/       reusable JobStreet: list, detail, apply, rejected/hired result
  components/career/          shared from Phase 2 on: HUD, level-up interlude, chapter shell
                              (title, howto, pause, lose/retry/skip, result), ledger (bars + stickers),
                              timeline (dates → age labels and level-ups)
  phases/
    registry.ts               story order of phases
    phase1/                   copy.ts (all strings), logic.ts (pure, tested), jobs.ts, screens/
    phase2/                   Era BCA Finance: timeline.ts, copy.ts, chapters/ (one mini-game each), Rapor
    phase3/                   placeholder until the real Phase 3 exists
docs/phase-N/                 beat sheet, state machine, copy deck
scripts/smoke.cjs             Phase 1 walkthrough with iPhone emulation (Chromium, not real Safari)
scripts/smoke-p2.cjs          Phase 2 walkthrough: plays, loses on purpose, skips, refreshes mid-way
```

## Adding a phase

1. Create `src/phases/phaseN/index.tsx` exporting a `PhaseModule` (`{ id, Component }`).
2. Add it to `src/phases/registry.ts` in story order.
3. The component gets `onComplete()` (call it from the phase's closing hook) and `resumed`.
4. Save progress with `saveSlot(id, data)` / `loadSlot(id)`. Each phase owns its own slot.

Phase 3 reuses `components/jobstreet` with its own `JobStreetConfig` (date, jobs, target, copy).

A career phase (3 onwards) also reuses `components/career`: give it a `timeline` of dated chapters and
`planSteps(timeline, ageAtEndOfPreviousPhase)` inserts the level-ups. Add the reward for a new age to
`levelUpBonus` in `components/career/copy.ts`. Bars and stickers live in the shared `career` slot.
