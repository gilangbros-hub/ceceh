import { useEffect, useState } from 'preact/hooks';
import type { GameProps } from '../../../components/career/useLoop';
import { Button3D } from '../../../ui/Button3D';
import { sfx } from '../../../core/audio';
import { Person } from '../../phase3/chapters/People';
import { copy } from '../copy';
import { FriendCards } from './Friends';

const c = copy.b2;
export type SchoolPage = 'sd' | 'smp' | 'sma';

/** B2 Yearbook: SD → SMP → SMA pages, the HUD age follows. SMA ends on the gang's cards. No losing. */
export function B2Yearbook({ onWin, start, onPage }: GameProps & { start: SchoolPage; onPage: (p: SchoolPage) => void }) {
  const [i, setI] = useState(c.pages.findIndex((p) => p.id === start));
  const [friends, setFriends] = useState(false);
  const page = c.pages[i];
  const last = i === c.pages.length - 1;

  useEffect(() => onPage(page.id as SchoolPage), [i]);

  return (
    <div class="arena p5book">
      <article class="p5book__page" key={page.id}>
        <p class="p5book__kicker">Taruna Bakti</p>
        <h2 class="p5book__title">{page.title}</h2>
        <div class={`p5book__photo p5book__photo--${page.id}`}>
          <Person look="sheilla" class="p5book__me" />
        </div>
        <p class="p5book__body">{page.body}</p>
        {last && <FriendCards friends={c.friends} onAll={() => setFriends(true)} />}
        {last && !friends && <p class="p5say">{c.friendsHint}</p>}
      </article>
      <div class="p5book__nav">
        {!last ? (
          <Button3D
            block
            onClick={() => {
              sfx.whoosh();
              setI(i + 1);
            }}
          >
            {c.turn}
          </Button3D>
        ) : (
          <Button3D block disabled={!friends} onClick={onWin}>
            {c.done}
          </Button3D>
        )}
      </div>
    </div>
  );
}
