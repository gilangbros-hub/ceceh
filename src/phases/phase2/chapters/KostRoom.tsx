// One small room illustration per kost ad, so each card reads differently at a glance.
// 0 Pondok Pinang (tol outside, AC) · 1 Rempoa (plants, fan) · 2 Blok A (skyline, tiny bed)
// 3 Haji Nawi (dapur bersama) · 4 Sapta Taruna (the right one: neat, warm lamp)

const WALL = ['#e9e4da', '#e3ecdf', '#e6e6ec', '#efe3d6', '#f3e9d8'];

export function KostRoom({ i }: { i: number }) {
  return (
    <svg class="kost-room" viewBox="0 0 200 84" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="200" height="84" fill={WALL[i]} />
      <rect y="66" width="200" height="18" fill={i === 4 ? '#c9a57a' : '#cdbfae'} />
      {/* window */}
      <rect x="14" y="12" width="52" height="38" rx="2" fill={i === 2 ? '#9fb7d6' : '#bcd9ea'} stroke="#fff" stroke-width="4" />
      {i === 0 && <path d="M18 40h44M18 34h44" stroke="#7d8796" stroke-width="3" />}
      {i === 1 && <path d="M22 50c2-10 6-14 10-14M34 50c0-8 4-12 8-12M46 50c1-6 4-9 8-9" stroke="#3f8f63" stroke-width="3" fill="none" />}
      {i === 2 && <path d="M18 50V34h8v-8h8v24M38 50V28h10v22M50 50V38h12v12" fill="#6d84a6" />}
      {i === 4 && <circle cx="52" cy="22" r="6" fill="#ffe7a3" />}
      {/* bed: tiny in Blok A, neat in Sapta Taruna */}
      <rect x={i === 2 ? 128 : 96} y="50" width={i === 2 ? 60 : 92} height="18" rx="4" fill={i === 4 ? '#8f7fd6' : '#b7a6e6'} />
      <rect x={i === 2 ? 132 : 102} y="44" width="22" height="10" rx="3" fill="#fff" />
      {i === 0 && <rect x="120" y="10" width="56" height="14" rx="3" fill="#fff" stroke="#c4d2dc" stroke-width="2" />}
      {i === 1 && (
        <g stroke="#56637b" stroke-width="2">
          <circle cx="160" cy="22" r="10" fill="none" />
          <path d="M160 32v18" />
        </g>
      )}
      {i === 3 && (
        <g>
          <rect x="96" y="30" width="40" height="20" rx="2" fill="#9aa5b4" />
          <circle cx="106" cy="30" r="4" fill="#56637b" />
          <circle cx="124" cy="30" r="4" fill="#56637b" />
        </g>
      )}
      {i === 4 && (
        <g>
          <path d="M84 66V30" stroke="#56637b" stroke-width="2" />
          <path d="M76 30h16l-4-10h-8z" fill="#FFC53D" />
          <rect x="176" y="40" width="12" height="26" rx="2" fill="#3f8f63" />
        </g>
      )}
    </svg>
  );
}

export function Angkot() {
  return (
    <svg viewBox="0 0 56 30" class="vehicle__svg" aria-hidden="true">
      <rect x="2" y="4" width="50" height="20" rx="5" fill="#3fae4f" stroke="#1B2A4A" stroke-width="2" />
      <rect x="6" y="8" width="10" height="7" rx="1" fill="#cfe8f0" />
      <rect x="19" y="8" width="10" height="7" rx="1" fill="#cfe8f0" />
      <rect x="32" y="8" width="10" height="7" rx="1" fill="#cfe8f0" />
      <rect x="2" y="17" width="50" height="3" fill="#FFC53D" />
      <circle cx="14" cy="25" r="4" fill="#1B2A4A" />
      <circle cx="42" cy="25" r="4" fill="#1B2A4A" />
    </svg>
  );
}

export function Car() {
  return (
    <svg viewBox="0 0 56 30" class="vehicle__svg" aria-hidden="true">
      <path d="M6 23V12q0-6 5-6h20q3 0 5 2l7 7 6 1q3 1 3 4v3z" fill="#fff" stroke="#1B2A4A" stroke-width="2" stroke-linejoin="round" />
      <path d="M12 9h10v6H11zM25 9h8l6 6H25z" fill="#cfe8f0" />
      <circle cx="16" cy="23" r="4" fill="#1B2A4A" />
      <circle cx="42" cy="23" r="4" fill="#1B2A4A" />
    </svg>
  );
}
