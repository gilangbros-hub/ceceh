// Drawn people for Phase 3: flat bust portraits on one 64x72 grid, same face construction for everyone,
// told apart by hair, clothes and accessories. Sheilla follows her portrait (wavy auburn hair,
// pink round glasses, blue cardigan with yellow flowers over a black top). Pak Odoy and Bu Ance follow
// Gilang's photo: Pak Odoy black hair and a black-and-white batik shirt, Bu Ance a rust hijab and brown dress.

export type Look = 'sheilla' | 'sheilly' | 'bunga' | 'sisi' | 'anggita' | 'cencih' | 'odoy' | 'ance';
export type Mood = 'smile' | 'look' | 'sad';

const SKIN = '#f3cfb0';
const SKIN_SHADE = '#e2b08c';
const INK = '#2a1f1a';
export const HIJAB = '#8e4a3a';

const TOP: Record<Look, string> = {
  sheilla: '#6f93d9',
  sheilly: '#e8667f',
  bunga: '#E8667F',
  sisi: '#2E9E6B',
  anggita: '#F2B632',
  cencih: '#3d5f8f',
  odoy: '#1f2330',
  ance: '#7a3f30',
};

const HAIR: Record<Look, string> = {
  sheilla: '#7a3e22',
  sheilly: '#7a3e22',
  bunga: '#3a2a22',
  sisi: '#1f1a17',
  anggita: '#4a3020',
  cencih: '#241d1a',
  odoy: '#241f1c',
  ance: '#3a2a22',
};

/** Hair behind the head and shoulders. */
function HairBack({ look }: { look: Look }) {
  const c = HAIR[look];
  switch (look) {
    case 'sheilla':
    case 'sheilly':
      return (
        <>
          <path d="M15 31C13 15 23 9 32 9c10 0 19 6 17 22 0 10 5 16 3 26-3 6-7 8-10 8 2-6 1-9 0-10H22c-1 4-2 9-1 10-3 0-7-2-10-8-2-10 4-16 4-26z" fill={c} />
          {/* wave strands */}
          <path d="M16 44c3 4 1 8 3 12M48 44c-3 4-1 8-3 12M14 52c2 3 1 6 3 8M50 52c-2 3-1 6-3 8" fill="none" stroke="#5e2d18" stroke-width="1.4" stroke-linecap="round" />
        </>
      );
    case 'bunga':
      return <path d="M16 33C14 16 23 10 32 10s18 6 16 23c0 5-1 10-3 13H19c-2-3-3-8-3-13z" fill={c} />;
    case 'sisi':
      return (
        <>
          <path d="M43 13c10-2 15 6 14 16-1 8-4 13-6 16 0-8-2-15-6-19z" fill={c} />
          <rect x="41" y="12" width="6" height="5" rx="2.5" transform="rotate(-20 44 14)" fill="#FFC53D" />
        </>
      );
    case 'anggita':
      return <path d="M16 30C15 15 24 10 32 10s17 5 16 20l2 30H14z" fill={c} />;
    case 'ance':
      return <path d="M15 30c-3 12-1 24 3 30h28c4-6 6-18 3-30z" fill={HIJAB} />;
    default:
      return null;
  }
}

/** Hair on top of the head: fringe, parting, cap. */
function HairFront({ look }: { look: Look }) {
  const c = HAIR[look];
  switch (look) {
    case 'sheilla':
    case 'sheilly':
      return (
        <>
          <path d="M18 31c-1-12 6-18 15-18 9 0 15 6 14 18-3-7-8-10-13-10-2 3-6 5-9 5-3 1-5 3-7 5z" fill={c} />
          <path d="M33 14c-4 4-6 8-7 12" fill="none" stroke="#9c5434" stroke-width="1.4" stroke-linecap="round" />
        </>
      );
    case 'bunga':
      return (
        <>
          <path d="M18 31c-1-12 6-18 14-18s15 6 14 18c-1-3-2-5-3-6H21c-1 1-2 3-3 6z" fill={c} />
          <path d="M20 26c3-1 21-1 24 0" stroke="#55402f" stroke-width="1.2" />
        </>
      );
    case 'sisi':
      return (
        <>
          <path d="M18 29c-1-11 6-16 14-16s15 5 14 16c-4-6-9-8-14-8s-10 2-14 8z" fill={c} />
          <path d="M24 17c4-2 12-2 16 0" fill="none" stroke="#3a322c" stroke-width="1.2" stroke-linecap="round" />
        </>
      );
    case 'anggita':
      return (
        <>
          <path d="M18 32c0-12 6-18 14-18-2 6-7 12-14 18z" fill={c} />
          <path d="M46 32c0-12-6-18-14-18 2 6 7 12 14 18z" fill={c} />
        </>
      );
    case 'odoy':
      return <path d="M18 27c0-8 5-13 14-13s14 5 14 13c-2-4-4-6-6-6-1-2-3-3-8-3s-7 1-8 3c-2 0-4 2-6 6z" fill={c} />;
    case 'ance':
      return (
        <>
          <path
            fill-rule="evenodd"
            d="M32 11C21 11 14 19 14 31c0 9 3 16 8 21l10 6 10-6c5-5 8-12 8-21 0-12-7-20-18-20zM32 18.5c-7 0-11.2 5.6-11.2 12.6S25 44 32 44s11.2-5.9 11.2-12.9S39 18.5 32 18.5z"
            fill={HIJAB}
          />
          <path d="M20.8 31c1-7 5.2-12.5 11.2-12.5S42.2 24 43.2 31" fill="none" stroke="#a65a48" stroke-width="1.2" />
          <path d="M24 50l8 5 8-5" fill="none" stroke="#6e3428" stroke-width="1.2" stroke-linecap="round" />
        </>
      );
    case 'cencih':
      return (
        <>
          <path d="M18 28c-1-11 6-17 15-17 9 0 15 6 13 17-2-5-6-7-10-7-4 1-6 3-10 3-3 0-6 1-8 4z" fill={c} />
          <path d="M28 15c4-2 10-1 13 2" fill="none" stroke="#4a3d36" stroke-width="1.2" stroke-linecap="round" />
        </>
      );
  }
}

function Clothes({ look, wed }: { look: Look; wed?: boolean }) {
  const top = TOP[look];
  if (wed && look === 'sheilla')
    return (
      <>
        <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill="#fbf4e6" />
        <path d="M24 52l8 10 8-10" fill="none" stroke="#c9a24a" stroke-width="1.6" />
        <path d="M10 66c6-2 10-2 14 0M54 66c-6-2-10-2-14 0" fill="none" stroke="#c9a24a" stroke-width="1.2" />
        {[20, 32, 44].map((x) => (
          <circle key={x} cx={x} cy={x === 32 ? 66 : 69} r="1.3" fill="#c9a24a" />
        ))}
      </>
    );
  if (wed && look === 'cencih')
    return (
      <>
        <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill="#1f2a44" />
        <path d="M25 52l7 10 7-10z" fill="#fff" />
        <path d="M30 56h4l-1 4h-2z" fill="#c9a24a" />
        <path d="M25 52l3 20M39 52l-3 20" stroke="#121a2e" stroke-width="1.4" />
      </>
    );
  switch (look) {
    case 'odoy':
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          {/* batik: white wave stripes on the sides, a parang motif down the front */}
          <path d="M10 62c3-2 5 2 8 0M9 67c3-2 5 2 8 0M46 62c3-2 5 2 8 0M47 67c3-2 5 2 8 0" fill="none" stroke="#e9e6df" stroke-width="1.3" stroke-linecap="round" />
          {[58, 64, 70].map((y) => (
            <path key={y} d={`M24 ${y}l4-3 4 3-4 3zM32 ${y}l4-3 4 3-4 3z`} fill="#c9c3b8" stroke="#7a3f30" stroke-width="0.6" />
          ))}
          <path d="M26 52l6 6 6-6" fill="none" stroke="#e9e6df" stroke-width="1.4" />
        </>
      );
    case 'ance':
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          <path d="M25 53c2 4 12 4 14 0" fill="none" stroke="rgba(0,0,0,0.2)" stroke-width="1.4" />
          <circle cx="40" cy="60" r="2" fill="#c9a24a" />
        </>
      );
    case 'sheilla':
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          {/* black top showing through the open cardigan */}
          <path d="M25 53c2 6 12 6 14 0l3 19H22z" fill="#1B2A4A" />
          {[
            [13, 63],
            [49, 61],
            [17, 70],
            [47, 69],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`} fill="#e6c46a">
              <circle cx={x} cy={y - 1.6} r="1.3" />
              <circle cx={x + 1.6} cy={y} r="1.3" />
              <circle cx={x} cy={y + 1.6} r="1.3" />
              <circle cx={x - 1.6} cy={y} r="1.3" />
              <circle cx={x} cy={y} r="0.9" fill="#fff6dc" />
            </g>
          ))}
          <path d="M25 53l-2 19M39 53l2 19" stroke="#5a7bc0" stroke-width="1.2" />
        </>
      );
    case 'bunga':
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          <path d="M24 52l8 6 8-6 3 4-11 4-11-4z" fill="#fff" />
        </>
      );
    case 'cencih':
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          <path d="M25 52l7 9 7-9" fill="#e9eef5" />
          <path d="M32 61v11" stroke="#2c4870" stroke-width="1.2" />
        </>
      );
    default:
      return (
        <>
          <path d="M6 72c2-13 11-20 26-20s24 7 26 20z" fill={top} />
          <path d="M25 53c2 4 12 4 14 0" fill="none" stroke="rgba(0,0,0,0.18)" stroke-width="1.4" />
        </>
      );
  }
}

function Face({ look, mood }: { look: Look; mood: Mood }) {
  const dx = mood === 'look' ? 1.6 : 0;
  return (
    <>
      <circle cx="19.5" cy="32" r="3" fill={SKIN_SHADE} />
      <circle cx="44.5" cy="32" r="3" fill={SKIN_SHADE} />
      {look === 'anggita' && (
        <>
          <circle cx="19" cy="36" r="1.3" fill="#FFC53D" />
          <circle cx="45" cy="36" r="1.3" fill="#FFC53D" />
        </>
      )}
      <ellipse cx="32" cy="30" rx="13" ry="14.5" fill={SKIN} />
      {/* brows */}
      <path
        d={mood === 'sad' ? 'M23.5 26.5l5 -1.2M35.5 25.3l5 1.2' : 'M23.5 26c2-1 4-1 5 0M35.5 26c1-1 3-1 5 0'}
        fill="none"
        stroke={HAIR[look]}
        stroke-width="1.4"
        stroke-linecap="round"
      />
      {/* eyes */}
      <ellipse cx={26.5 + dx} cy="31.5" rx="1.8" ry="2.3" fill={INK} />
      <ellipse cx={37.5 + dx} cy="31.5" rx="1.8" ry="2.3" fill={INK} />
      <circle cx={27.1 + dx} cy="30.7" r="0.6" fill="#fff" />
      <circle cx={38.1 + dx} cy="30.7" r="0.6" fill="#fff" />
      <ellipse cx="23.5" cy="36.5" rx="2.6" ry="1.5" fill="#f08f8f" opacity="0.45" />
      <ellipse cx="40.5" cy="36.5" rx="2.6" ry="1.5" fill="#f08f8f" opacity="0.45" />
      <path d="M32 33c.8 1.4.6 2.4-.8 2.6" fill="none" stroke={SKIN_SHADE} stroke-width="1.2" stroke-linecap="round" />
      <path
        d={mood === 'sad' ? 'M29 40.5c2-1.6 4-1.6 6 0' : 'M28.5 38.5c2 2.4 5 2.4 7 0'}
        fill="none"
        stroke="#8a3b3b"
        stroke-width="1.4"
        stroke-linecap="round"
      />
      {look === 'odoy' && <path d="M27.5 37.2c2-1 3.5-.6 4.5.2 1-.8 2.5-1.2 4.5-.2-1.5 1.6-3 1.6-4.5.8-1.5.8-3 .8-4.5-.8z" fill="#2e2724" />}
      {mood === 'sad' && <path class="person__tear" d="M26 35c-1.4 2.4-1.4 4 0 4.6 1.4-.6 1.4-2.2 0-4.6z" fill="#6f93d9" />}
      {look === 'sheilla' && (
        <>
          <circle cx="26.5" cy="31.5" r="4.8" fill="rgba(232,138,168,0.22)" stroke="#e88aa8" stroke-width="1.5" />
          <circle cx="37.5" cy="31.5" r="4.8" fill="rgba(232,138,168,0.22)" stroke="#e88aa8" stroke-width="1.5" />
          <path d="M31.3 31.2c.5-.5 1-.5 1.4 0M21.7 31l-2-1M42.3 31l2-1" fill="none" stroke="#e88aa8" stroke-width="1.3" stroke-linecap="round" />
        </>
      )}
    </>
  );
}

/** A head-and-shoulders portrait. `mood` changes the face only. */
export function Person({
  look,
  mood = 'smile',
  class: cls = 'person',
  wed,
  box,
}: {
  look: Look;
  mood?: Mood;
  class?: string;
  /** Wedding outfit (Sheilla: cream kebaya, flower; Cencih: dark suit). */
  wed?: boolean;
  /** x, y, width, height when nested inside another svg */
  box?: [number, number, number, number];
}) {
  const at = box ? { x: box[0], y: box[1], width: box[2], height: box[3] } : {};
  return (
    <svg viewBox="0 0 64 72" class={box ? undefined : cls} aria-hidden="true" {...at}>
      <HairBack look={look} />
      <Clothes look={look} wed={wed} />
      <path d="M27 42h10v11c-3 2-7 2-10 0z" fill={SKIN_SHADE} />
      <Face look={look} mood={mood} />
      <HairFront look={look} />
      {wed && look === 'sheilla' && (
        <g fill="#fff" stroke="#e6c46a" stroke-width="0.6">
          <circle cx="45" cy="19" r="2.2" />
          <circle cx="47.5" cy="21.5" r="2.2" />
          <circle cx="44" cy="22.5" r="2.2" />
        </g>
      )}
    </svg>
  );
}

/** Abang Jus's cart: striped awning, fruit on display, a blender. */
export function JuiceCart({ name }: { name: string }) {
  const fruit = ['#FFC53D', '#F0812F', '#6E9B3A', '#E8667F', '#F4F1E6', '#9BD07A'];
  return (
    <svg viewBox="0 0 240 92" class="cart" role="img" aria-label={name}>
      {/* awning */}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M${20 + i * 25} 4h25v14a12.5 6 0 0 1-25 0z`} fill={i % 2 ? '#fff' : '#D62839'} />
      ))}
      <path d="M20 4h200" stroke="#9e1c2a" stroke-width="2" />
      {/* vendor behind the counter */}
      <circle cx="176" cy="38" r="9" fill="#e8b98f" />
      <path d="M167 34c2-8 16-8 18 0" fill="#1B2A4A" />
      <path d="M164 56c2-8 6-10 12-10s10 2 12 10z" fill="#fff" />
      {/* blender */}
      <path d="M200 30h14l-2 22h-10z" fill="rgba(255,255,255,0.7)" stroke="#56637b" stroke-width="1.5" />
      <path d="M201 40h12l-1 12h-10z" fill="#F0812F" />
      <rect x="198" y="52" width="18" height="6" rx="2" fill="#56637b" />
      {/* counter with fruit display */}
      <rect x="24" y="56" width="192" height="28" rx="4" fill="#fffaf0" stroke="#c4b496" stroke-width="1.5" />
      <rect x="32" y="46" width="112" height="14" rx="3" fill="rgba(255,255,255,0.6)" stroke="#9aa7bd" stroke-width="1.2" />
      {fruit.map((c, i) => (
        <circle key={i} cx={42 + i * 18} cy="53" r="6" fill={c} stroke="rgba(27,42,74,0.25)" />
      ))}
      <text x="120" y="76" text-anchor="middle" font-size="12" font-weight="600" fill="#D62839">
        {name}
      </text>
      <circle cx="52" cy="88" r="4" fill="#1B2A4A" />
      <circle cx="188" cy="88" r="4" fill="#1B2A4A" />
    </svg>
  );
}
