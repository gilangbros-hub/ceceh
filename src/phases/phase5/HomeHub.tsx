import { useState } from 'preact/hooks';
import type { FunctionComponent, VNode } from 'preact';
import { difficultyFor, type GameProps } from '../../components/career/useLoop';
import { careerCopy } from '../../components/career/copy';
import { Button3D } from '../../ui/Button3D';
import { sfx } from '../../core/audio';
import { copy } from './copy';

// Free-order hub (A2 phone, B4 lockdown room). Each item is a small mini-game with its own fail count.
// docs/phase-5/02-state-machine.md, "Diagram: hub urutan bebas".

export interface HubItem {
  id: string;
  label: string;
  icon: VNode;
  howto: string;
  Game: FunctionComponent<GameProps>;
  /** Items that can be lost. Omit for no-lose items. */
  lose?: string | (() => string);
  hint?: string;
}

interface Props {
  skin: 'phone' | 'room';
  title: string;
  sub?: string;
  items: HubItem[];
  done: string[];
  fails: Record<string, number>;
  /** Fail key prefix, e.g. 'a2.' */
  prefix: string;
  onFail: (key: string) => void;
  onDone: (id: string) => void;
  onFinish: () => void;
}

type Mode = { at: 'grid' } | { at: 'howto' | 'play' | 'lost'; item: HubItem; run: number };

export function HomeHub({ skin, title, sub, items, done, fails, prefix, onFail, onDone, onFinish }: Props) {
  const [mode, setMode] = useState<Mode>({ at: 'grid' });
  const [askSkip, setAskSkip] = useState(false);
  const all = items.every((i) => done.includes(i.id));

  if (mode.at === 'grid') {
    return (
      <div class={`p5hub p5hub--${skin}`}>
        <div class="p5hub__head">
          <p class="p5hub__title">{title}</p>
          {sub && <p class="p5hub__sub">{sub}</p>}
        </div>
        <div class="p5hub__grid">
          {items.map((it) => {
            const ok = done.includes(it.id);
            return (
              <button
                type="button"
                key={it.id}
                class={`p5hub__app${ok ? ' is-done' : ''}`}
                onClick={() => {
                  sfx.pop();
                  setMode({ at: 'howto', item: it, run: 0 });
                }}
              >
                <span class="p5hub__icon" aria-hidden="true">
                  {it.icon}
                  {ok && <span class="p5hub__check" />}
                </span>
                <span class="p5hub__label">{it.label}</span>
              </button>
            );
          })}
        </div>
        <p class="p5hub__progress">{copy.hub.progress(items.filter((i) => done.includes(i.id)).length, items.length)}</p>
        <Button3D block disabled={!all} onClick={onFinish}>
          {all ? copy.hub.next : copy.hub.nextLocked}
        </Button3D>
      </div>
    );
  }

  const { item, run } = mode;
  const key = prefix + item.id;
  const f = fails[key] ?? 0;
  const back = (
    <button type="button" class="p5hub__back" onClick={() => setMode({ at: 'grid' })}>
      {copy.hub.back}
    </button>
  );

  if (mode.at === 'howto') {
    return (
      <div class={`p5hub p5hub--${skin}`}>
        {back}
        <button type="button" class="howto" onClick={() => setMode({ at: 'play', item, run })}>
          <span class="howto__hand" aria-hidden="true" />
          <span class="howto__text">{item.howto}</span>
        </button>
      </div>
    );
  }

  if (mode.at === 'lost') {
    return (
      <div class={`p5hub p5hub--${skin}`}>
        {back}
        <div class="lost">
          <p class="lost__text">{typeof item.lose === 'function' ? item.lose() : item.lose}</p>
          {item.hint && f >= 2 && (
            <p class="lost__hint">
              <b>{careerCopy.lose.hintLabel}</b> {item.hint}
            </p>
          )}
          {f === 2 && <p class="scribble">{careerCopy.lose.easier}</p>}
          <Button3D
            block
            onClick={() => {
              setAskSkip(false);
              setMode({ at: 'play', item, run: run + 1 });
            }}
          >
            {careerCopy.lose.retry}
          </Button3D>
          {f >= 3 && !askSkip && (
            <button type="button" class="lost__skip" onClick={() => setAskSkip(true)}>
              {careerCopy.lose.skip}
            </button>
          )}
          {askSkip && (
            <button
              type="button"
              class="lost__skip"
              onClick={() => {
                onDone(item.id);
                setAskSkip(false);
                setMode({ at: 'grid' });
              }}
            >
              {careerCopy.lose.skipYes}
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div class={`p5hub p5hub--${skin} p5hub--playing`}>
      {back}
      <div class="arena-wrap" key={run}>
        <item.Game
          difficulty={difficultyFor(f)}
          paused={false}
          onWin={() => {
            sfx.success();
            onDone(item.id);
            setMode({ at: 'grid' });
          }}
          onLose={() => {
            sfx.buzz();
            onFail(key);
            setMode({ at: 'lost', item, run });
          }}
        />
      </div>
    </div>
  );
}

/** "Done" card most hub games end on: one line, one scribble, one button. */
export function HubWin({ text, cencih, onWin }: { text: string; cencih?: string; onWin: () => void }) {
  return (
    <div class="p5win">
      <p class="p5win__text">{text}</p>
      {cencih && <p class="scribble">{cencih}</p>}
      <Button3D onClick={onWin}>{copy.hub.done}</Button3D>
    </div>
  );
}
