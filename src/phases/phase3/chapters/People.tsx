// Small drawn people for Phase 3. Told apart by hair and top colour; Sheilla keeps her portrait look
// (wavy auburn hair, pink round glasses, blue cardigan with yellow flowers).

export type Look = 'sheilla' | 'bunga' | 'sisi' | 'anggita';

const SKIN = '#f0c7a4';

export function Person({ look }: { look: Look }) {
  return (
    <svg viewBox="0 0 48 56" class="person" aria-hidden="true">
      {look === 'anggita' && <path d="M10 22c0-12 6-16 14-16s14 4 14 16v20H10z" fill="#4a3020" />}
      {look === 'sheilla' && <path d="M8 26c-2-14 6-20 16-20s18 6 16 20c-1 8-3 14-5 18H13c-2-4-4-10-5-18z" fill="#7a3e22" />}
      <path
        d="M6 56c1-10 8-16 18-16s17 6 18 16z"
        fill={{ sheilla: '#6f93d9', bunga: '#E8667F', sisi: '#2E9E6B', anggita: '#FFC53D' }[look]}
      />
      {look === 'sheilla' && (
        <>
          <circle cx="15" cy="50" r="1.8" fill="#e6c46a" />
          <circle cx="33" cy="51" r="1.8" fill="#e6c46a" />
          <path d="M20 41l4 8 4-8" fill="#1B2A4A" />
        </>
      )}
      <circle cx="24" cy="24" r="10" fill={SKIN} />
      {look === 'bunga' && <path d="M13 26c-1-10 4-15 11-15s12 5 11 15c-3-6-6-8-11-8s-8 2-11 8z" fill="#3a2a22" />}
      {look === 'sisi' && (
        <>
          <path d="M14 22c0-8 4-11 10-11s10 3 10 11c-4-4-16-4-20 0z" fill="#1f1a17" />
          <path d="M33 16c6 0 8 6 6 14-2-4-4-6-6-7z" fill="#1f1a17" />
        </>
      )}
      {look === 'anggita' && <path d="M14 22c0-8 4-11 10-11s10 3 10 11c-4-5-16-5-20 0z" fill="#4a3020" />}
      {look === 'sheilla' && (
        <>
          <path d="M14 22c0-8 4-12 10-12s10 4 10 12c-3-5-7-6-10-6s-7 1-10 6z" fill="#7a3e22" />
          <circle cx="20" cy="25" r="3.4" fill="rgba(232,138,168,0.25)" stroke="#e88aa8" stroke-width="1.4" />
          <circle cx="28" cy="25" r="3.4" fill="rgba(232,138,168,0.25)" stroke="#e88aa8" stroke-width="1.4" />
          <path d="M23.4 25h1.2" stroke="#e88aa8" stroke-width="1.2" />
        </>
      )}
      {look !== 'sheilla' && (
        <>
          <circle cx="20" cy="25" r="1.4" fill="#1B2A4A" />
          <circle cx="28" cy="25" r="1.4" fill="#1B2A4A" />
        </>
      )}
      <path d="M21 29.5c2 1.5 4 1.5 6 0" fill="none" stroke="#1B2A4A" stroke-width="1.2" stroke-linecap="round" />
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
