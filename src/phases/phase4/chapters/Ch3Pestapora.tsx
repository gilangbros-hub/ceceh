import { useState } from 'preact/hooks';
import { copy } from '../copy';
import type { GameProps } from '../../../components/career/useLoop';
import { RhythmGame } from '../../../components/rhythm/RhythmGame';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { celebrate } from '../../../core/confetti';

const c = copy.ch3;

/** Festival stage drawn from scratch: truss, lights, crowd silhouettes, Sheilla's lightstick. */
function Stage({ pulse, combo }: { pulse: number; combo: number }) {
  const lights = Math.min(6, 2 + Math.floor(combo / 4));
  return (
    <div class="fest" aria-hidden="true">
      <svg class="fest__stage" viewBox="0 0 320 200" preserveAspectRatio="xMidYMin slice">
        <rect width="320" height="200" fill="#120d2a" />
        {Array.from({ length: lights }, (_, i) => {
          const x = 40 + i * 48;
          return <path key={i} d={`M${x} 18L${x - 34 + (i % 2) * 20} 150h${46}z`} fill={['#FFC53D', '#E88AA8', '#6f93d9'][i % 3]} opacity={0.12 + pulse * 0.12} />;
        })}
        <rect x="20" y="10" width="280" height="10" fill="#3a3358" />
        <rect x="20" y="10" width="8" height="150" fill="#3a3358" />
        <rect x="292" y="10" width="8" height="150" fill="#3a3358" />
        <rect x="70" y="26" width="180" height="22" rx="4" fill="#1d1640" stroke="#FFC53D" stroke-width="1.5" />
        <text x="160" y="42" text-anchor="middle" font-size="13" font-weight="800" fill="#FFC53D" letter-spacing="2">
          {c.stageSign}
        </text>
        <rect x="20" y="140" width="280" height="14" fill="#2a2348" />
        {/* the performer, a silhouette with a guitar */}
        <g fill="#0a0718">
          <circle cx="160" cy="98" r="9" />
          <path d="M148 140c0-18 4-30 12-30s12 12 12 30z" />
          <path d="M150 120l26 10-2 5-26-10z" />
        </g>
      </svg>
      <div class="fest__crowd">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} class={`fest__head${i === 4 ? ' is-me' : ''}`} style={{ animationDelay: `${i * -0.13}s` }}>
            {i === 4 && <span class={`fest__stick${pulse ? ' is-on' : ''}`} />}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Ch3: tap to the beat, then the "new song unlocked" card with links out. */
export function Ch3Pestapora({ difficulty, paused, onWin, onLose, onUnlock }: GameProps & { onUnlock: () => void }) {
  const [unlocked, setUnlocked] = useState(false);
  const [winText, setWinText] = useState(false);

  const end = (_acc: number, passed: boolean) => {
    if (!passed) {
      setTimeout(onLose, 600);
      return;
    }
    sfx.success();
    setWinText(true);
    setTimeout(() => {
      // Record the reward before any link can take her away from the page.
      onUnlock();
      setUnlocked(true);
      celebrate();
    }, 1800);
  };

  return (
    <div class="arena arena--fest">
      {!unlocked && (
        <RhythmGame
          difficulty={difficulty}
          paused={paused}
          startLabel={c.start}
          hitLabel={c.hit}
          missLabel={c.miss}
          combo={c.combo}
          accuracy={c.accuracy}
          onEnd={end}
          backdrop={(pulse, combo) => <Stage pulse={pulse} combo={combo} />}
        />
      )}
      {!unlocked && winText && (
        <div class="ch-win">
          <p>{c.win}</p>
        </div>
      )}
      {unlocked && (
        <div class="unlock">
          <p class="unlock__kicker">{c.unlock.kicker}</p>
          <div class="unlock__card">
            <span class="unlock__art" aria-hidden="true">
              <svg viewBox="0 0 64 64">
                <rect width="64" height="64" rx="8" fill="#4A3B9C" />
                <circle cx="32" cy="32" r="18" fill="#1B2A4A" />
                <circle cx="32" cy="32" r="5" fill="#FFC53D" />
                <path d="M32 14a18 18 0 0 1 18 18" fill="none" stroke="#E88AA8" stroke-width="2" />
              </svg>
            </span>
            <div>
              <p class="unlock__title">{c.unlock.title}</p>
              <p class="unlock__artist">{c.unlock.artist}</p>
            </div>
          </div>
          <p class="scribble">{c.unlock.note}</p>
          <div class="unlock__links">
            <a class="unlock__link unlock__link--spotify" href={c.unlock.spotifyUrl} target="_blank" rel="noopener noreferrer">
              {c.unlock.spotify}
            </a>
            <a class="unlock__link unlock__link--youtube" href={c.unlock.youtubeUrl} target="_blank" rel="noopener noreferrer">
              {c.unlock.youtube}
            </a>
          </div>
          <Button3D block onClick={onWin}>
            {c.unlock.next}
          </Button3D>
        </div>
      )}
    </div>
  );
}
